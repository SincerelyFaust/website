import { z } from "zod";

import { statsConfig } from "@/config/stats";

import { fetchJson } from "@/lib/api/client";

import { createStatsCache } from "./cache.server.ts";
import { addCount, makeHistory } from "./history.ts";
import { type NpmPackageStats, type NpmStats, countSchema, npmStatsSchema } from "./types.ts";

const searchSchema = z.object({
  total: countSchema,
  objects: z.array(z.object({ package: z.object({ name: z.string().min(1) }) })),
});
const metadataSchema = z.object({ time: z.object({ created: z.iso.datetime() }) });
const pointSchema = z.object({
  downloads: countSchema,
  start: z.iso.date(),
  end: z.iso.date(),
  package: z.string().optional(),
});
const downloadsOrigin = "https://api.npmjs.org/downloads/point/";
const earliestDate = "2015-01-10";

async function discoverPackages(): Promise<readonly string[]> {
  const names = new Set<string>(statsConfig.npmPackages);
  const size = 100;
  for (let from = 0; ; from += size) {
    const url = new URL("https://registry.npmjs.org/-/v1/search");
    url.search = new URLSearchParams({
      text: `maintainer:${statsConfig.npmUsername}`,
      size: String(size),
      from: String(from),
    }).toString();
    const result = await fetchJson(url, searchSchema);
    for (const entry of result.objects) names.add(entry.package.name);
    if (from + result.objects.length >= result.total) break;
    if (result.objects.length !== size) throw new Error("Incomplete npm package search");
  }
  return [...names].sort();
}

async function getPackageStats(name: string, through: string): Promise<NpmPackageStats> {
  const encodedName = encodeURIComponent(name);
  const metadata = await fetchJson(`https://registry.npmjs.org/${encodedName}`, metadataSchema);
  const created = metadata.time.created.slice(0, 10);
  const since = created < earliestDate ? earliestDate : created;
  const counts = new Map<number, number>();
  const firstYear = Number(since.slice(0, 4));
  const lastYear = Number(through.slice(0, 4));
  for (let year = firstYear; year <= lastYear; year++) {
    const start = year === firstYear ? since : `${year}-01-01`;
    const end = year === lastYear ? through : `${year}-12-31`;
    if (start > end) continue;
    // Each request covers at most one calendar year, avoiding npm's 18-month limit.
    const point = await fetchJson(`${downloadsOrigin}${start}:${end}/${encodedName}`, pointSchema);
    if (point.package !== name || point.start !== start || point.end !== end)
      throw new Error("Incomplete npm download range");
    counts.set(year, point.downloads);
  }
  return { name, since, downloads: makeHistory(counts) };
}

async function fetchNpmStats(): Promise<NpmStats> {
  const names = await discoverPackages();
  const latest = await fetchJson(`${downloadsOrigin}last-day`, pointSchema);
  const through = latest.end;
  const packages: NpmPackageStats[] = [];
  // Limit parallel upstream requests; package histories themselves are sequential.
  for (let offset = 0; offset < names.length; offset += 4) {
    packages.push(
      ...(await Promise.all(
        names.slice(offset, offset + 4).map((name) => getPackageStats(name, through)),
      )),
    );
  }
  const counts = new Map<number, number>();
  for (const item of packages) {
    for (const { year, count } of item.downloads.years) addCount(counts, year, count);
  }
  return npmStatsSchema.parse({
    packages,
    downloads: makeHistory(counts),
    through,
    updatedAt: new Date().toISOString(),
    stale: false,
  });
}

export const getNpmStats = createStatsCache(fetchNpmStats);

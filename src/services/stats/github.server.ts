import { Octokit } from "@octokit/rest";
import { z } from "zod";

import { statsConfig } from "@/config/stats";

import { createStatsCache } from "./cache.server.ts";
import { addCount, makeHistory } from "./history.ts";
import { type CountHistory, type GitHubStats, countSchema, githubStatsSchema } from "./types.ts";

const repositorySchema = z.object({
  id: countSchema,
  private: z.boolean(),
  fork: z.boolean(),
  created_at: z.iso.datetime(),
  stargazers_count: countSchema,
  forks_count: countSchema,
});
const profileSchema = z.object({ followers: countSchema, created_at: z.iso.datetime() });
const contributionYearsSchema = z.object({
  user: z.object({
    contributionsCollection: z.object({ contributionYears: z.array(z.int().min(2008).max(9999)) }),
  }),
});
const contributionsSchema = z.object({
  user: z.record(
    z.string(),
    z.object({ contributionCalendar: z.object({ totalContributions: countSchema }) }),
  ),
});

function makeOctokit(auth?: string): Octokit {
  return new Octokit({
    auth,
    userAgent: "marinhedes-website",
    request: {
      fetch: (input, init) =>
        fetch(input, { ...init, cache: "no-store", signal: AbortSignal.timeout(8000) }),
    },
  });
}

async function getContributions(token: string): Promise<CountHistory> {
  const octokit = makeOctokit(token);
  const variables = { login: statsConfig.githubUsername };
  const response = contributionYearsSchema.parse(
    await octokit.graphql(
      `
    query ContributionYears($login: String!) {
      user(login: $login) { contributionsCollection { contributionYears } }
    }
  `,
      variables,
    ),
  );
  const currentYear = new Date().getUTCFullYear();
  const firstYear = Math.min(
    currentYear,
    ...response.user.contributionsCollection.contributionYears,
  );
  const years: readonly number[] = Array.from(
    { length: currentYear - firstYear + 1 },
    (_, index) => currentYear - index,
  );
  const counts = new Map<number, number>();
  // Calendar-year ranges, rather than the rolling 90-day public events API.
  for (let offset = 0; offset < years.length; offset += 5) {
    const batch = years.slice(offset, offset + 5);
    const fields = batch
      .map((year) => {
        const end = year === currentYear ? new Date().toISOString() : `${year}-12-31T23:59:59Z`;
        return `y${year}: contributionsCollection(from: "${year}-01-01T00:00:00Z", to: "${end}") { contributionCalendar { totalContributions } }`;
      })
      .join("\n");
    const result = contributionsSchema.parse(
      await octokit.graphql(
        `query Contributions($login: String!) { user(login: $login) { ${fields} } }`,
        variables,
      ),
    );
    for (const year of batch) {
      const count = result.user[`y${year}`]?.contributionCalendar.totalContributions;
      if (count === undefined) throw new Error("Missing GitHub contribution year");
      counts.set(year, count);
    }
  }
  return makeHistory(counts);
}

async function fetchGitHubStats(): Promise<GitHubStats> {
  // Public repository information is always available without credentials.
  const octokit = makeOctokit();
  const username = statsConfig.githubUsername;
  const options = { username, headers: { "X-GitHub-Api-Version": "2022-11-28" } };
  const profile = profileSchema.parse((await octokit.rest.users.getByUsername(options)).data);
  const counts = new Map<number, number>();
  const currentYear = new Date().getUTCFullYear();
  for (let year = new Date(profile.created_at).getUTCFullYear(); year <= currentYear; year++)
    counts.set(year, 0);
  const seen = new Set<number>();
  let stars = 0;
  let forks = 0;
  for await (const response of octokit.paginate.iterator(octokit.rest.repos.listForUser, {
    ...options,
    type: "owner",
    per_page: 100,
  })) {
    for (const repo of z.array(repositorySchema).parse(response.data)) {
      if (repo.private || repo.fork || seen.has(repo.id)) continue;
      seen.add(repo.id);
      addCount(counts, new Date(repo.created_at).getUTCFullYear(), 1);
      stars += repo.stargazers_count;
      forks += repo.forks_count;
    }
  }
  const token = process.env.GITHUB_STATS_TOKEN?.trim();
  let contributions: CountHistory | null = null;
  let contributionStatus: GitHubStats["contributionStatus"] = "not-configured";
  if (token) {
    try {
      contributions = await getContributions(token);
      contributionStatus = "available";
    } catch {
      contributionStatus = "unavailable";
    }
  }
  return githubStatsSchema.parse({
    repositories: makeHistory(counts),
    stars,
    forks,
    followers: profile.followers,
    contributions,
    contributionStatus,
    updatedAt: new Date().toISOString(),
    stale: false,
  });
}

export const getGitHubStats = createStatsCache(fetchGitHubStats);

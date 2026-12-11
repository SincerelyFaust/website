"use client";

import { useState } from "react";

import { Menu } from "@base-ui/react/menu";
import { CaretDownIcon } from "@phosphor-icons/react/dist/csr/CaretDown";
import { CheckIcon } from "@phosphor-icons/react/dist/csr/Check";
import { GithubLogoIcon } from "@phosphor-icons/react/dist/csr/GithubLogo";
import { PackageIcon } from "@phosphor-icons/react/dist/csr/Package";
import { useQuery } from "@tanstack/react-query";

import { ActionAnchor, ActionButton } from "@/components/ui/action-link";
import { Button } from "@/components/ui/button";

import { fetchGitHubStats, fetchNpmStats } from "@/services/stats/client";
import type { StatsQueryKey } from "@/services/stats/constants";
import type { CountHistory, GitHubStats, NpmPackageStats, NpmStats } from "@/services/stats/types";

import CardLabel from "./card-label";
import SectionCard from "./section-card";

const githubQueryKey: StatsQueryKey = ["stats", "github"];
const npmQueryKey: StatsQueryKey = ["stats", "npm"];
const numberFormat = new Intl.NumberFormat("en-US");

function formatNumber(count: number): string {
  return numberFormat.format(count);
}

type Metric = Readonly<{ label: string; value: number }>;
type MetricGridProps = Readonly<{ metrics: readonly Metric[] }>;

function MetricGrid({ metrics }: MetricGridProps) {
  return (
    <dl aria-live="polite" aria-atomic="true" className="grid grid-cols-2 gap-4 sm:gap-6">
      {metrics.map(({ label, value }) => (
        <div key={label} className="min-w-0">
          <dt className="text-xs text-muted-foreground">{label}</dt>
          <dd className="mt-1 text-xl font-semibold tracking-tight wrap-break-word tabular-nums sm:text-2xl">
            {formatNumber(value)}
          </dd>
        </div>
      ))}
    </dl>
  );
}

type StatsPeriod = "total" | number;
type StatsProvider = "github" | "npm";
type PeriodProps = Readonly<{ period: StatsPeriod }>;

type PeriodSelectorProps = Readonly<{
  label: string;
  years: readonly number[];
  value: StatsPeriod;
  onChange: (period: StatsPeriod) => void;
}>;

function getYears(history?: CountHistory): readonly number[] {
  return history?.years.map(({ year }) => year).sort((a, b) => b - a) ?? [];
}

function getPeriodCount(history: CountHistory, period: StatsPeriod): number | undefined {
  return period === "total"
    ? history.total
    : history.years.find(({ year }) => year === period)?.count;
}

function getHistoryMetric(
  label: string,
  history: CountHistory,
  period: StatsPeriod,
): readonly Metric[] {
  const value = getPeriodCount(history, period);
  return value === undefined ? [] : [{ label, value }];
}

function getSelectedPeriod(period: StatsPeriod, years: readonly number[]): StatsPeriod {
  return period === "total" || years.includes(period) ? period : "total";
}

function PeriodSelector({ label, years, value, onChange }: PeriodSelectorProps) {
  const periods: readonly StatsPeriod[] = ["total", ...years];

  return (
    <Menu.Root modal={false}>
      <Menu.Trigger
        render={
          <Button
            type="button"
            variant="outline"
            className="min-h-9 gap-2 px-3 font-mono tabular-nums"
            aria-label={`${label}: ${value === "total" ? "Total" : value}`}
          />
        }
      >
        {value === "total" ? "Total" : value}
        <CaretDownIcon className="size-3.5 text-muted-foreground" aria-hidden="true" />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner align="end" sideOffset={8} className="z-60">
          <Menu.Popup className="max-h-[min(20rem,var(--available-height))] min-w-32 overflow-y-auto rounded-xl border border-border bg-card p-1 text-sm text-card-foreground shadow-lg outline-none">
            <Menu.RadioGroup
              value={String(value)}
              onValueChange={(next: string) => {
                const period = periods.find((item) => String(item) === next);
                if (period !== undefined) onChange(period);
              }}
            >
              {periods.map((period) => (
                <Menu.RadioItem
                  key={period}
                  value={String(period)}
                  closeOnClick
                  className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 font-mono text-xs tabular-nums outline-none select-none data-highlighted:bg-muted"
                >
                  {period === "total" ? "Total" : period}
                  <Menu.RadioItemIndicator className="ml-auto">
                    <CheckIcon className="size-4 shrink-0" aria-hidden="true" />
                  </Menu.RadioItemIndicator>
                </Menu.RadioItem>
              ))}
            </Menu.RadioGroup>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}

type StatsStatusProps = Readonly<{ pending: boolean; retry: () => void }>;

function StatsStatus({ pending, retry }: StatsStatusProps) {
  return pending ? (
    <div role="status" className="space-y-3">
      <span className="sr-only">Loading statistics</span>
      <div aria-hidden="true" className="h-9 w-1/2 rounded bg-skeleton motion-safe:animate-pulse" />
      <div
        aria-hidden="true"
        className="h-3 w-full rounded bg-skeleton motion-safe:animate-pulse"
      />
      <div aria-hidden="true" className="h-3 w-2/3 rounded bg-skeleton motion-safe:animate-pulse" />
    </div>
  ) : (
    <div role="status" className="text-sm text-muted-foreground">
      <p>Statistics are temporarily unavailable.</p>
      <ActionButton onClick={retry}>Try again</ActionButton>
    </div>
  );
}

function GitHubContent({ stats, period }: Readonly<{ stats: GitHubStats }> & PeriodProps) {
  const { activity } = stats;
  const metrics: readonly Metric[] = [
    ...(activity ? getHistoryMetric("Contributions", activity.contributions, period) : []),
    ...(period === "total"
      ? [
          { label: "Stars", value: stats.stars },
          { label: "Followers", value: stats.followers },
        ]
      : []),
    ...(activity
      ? [
          ...getHistoryMetric("Commits", activity.commits, period),
          ...getHistoryMetric("Pull requests", activity.pullRequests, period),
          ...getHistoryMetric("Reviews", activity.reviews, period),
          ...getHistoryMetric("Issues opened", activity.issues, period),
        ]
      : []),
  ];

  return <MetricGrid metrics={metrics} />;
}

function NpmContent({ stats, period }: Readonly<{ stats: NpmStats }> & PeriodProps) {
  const packages: readonly NpmPackageStats[] = stats.packages
    .filter((item) => getPeriodCount(item.downloads, period) !== undefined)
    .toSorted(
      (a, b) =>
        (getPeriodCount(b.downloads, period) ?? 0) - (getPeriodCount(a.downloads, period) ?? 0),
    );
  const metrics: readonly Metric[] = [
    ...getHistoryMetric("Downloads", stats.downloads, period),
    ...(period === "total"
      ? [
          ...(stats.weeklyDownloads === null
            ? []
            : [{ label: "Last 7 days", value: stats.weeklyDownloads }]),
          ...(stats.monthlyDownloads === null
            ? []
            : [{ label: "Last 30 days", value: stats.monthlyDownloads }]),
        ]
      : []),
  ];

  return (
    <>
      <MetricGrid metrics={metrics} />
      {packages.length > 0 && (
        <div className="mt-5 border-t border-surface-border pt-5">
          <CardLabel>DOWNLOADS BY PACKAGE</CardLabel>
          <ul className="space-y-2">
            {packages.map((item) => (
              <li key={item.name} className="flex items-center justify-between gap-3">
                <ActionAnchor
                  href={`https://www.npmjs.com/package/${item.name.split("/").map(encodeURIComponent).join("/")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-w-0 text-xs break-all"
                >
                  {item.name}
                </ActionAnchor>
                <span className="shrink-0 font-mono text-xs tabular-nums">
                  {formatNumber(getPeriodCount(item.downloads, period) ?? 0)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}

export default function ActivityStats() {
  const [provider, setProvider] = useState<StatsProvider>("github");
  const [githubPeriod, setGithubPeriod] = useState<StatsPeriod>("total");
  const [npmPeriod, setNpmPeriod] = useState<StatsPeriod>("total");
  const github = useQuery({
    queryKey: githubQueryKey,
    queryFn: ({ signal }) => fetchGitHubStats(signal),
    enabled: provider === "github",
  });
  const npm = useQuery({
    queryKey: npmQueryKey,
    queryFn: ({ signal }) => fetchNpmStats(signal),
    enabled: provider === "npm",
  });

  const years =
    provider === "github"
      ? getYears(github.data?.activity?.contributions)
      : getYears(npm.data?.downloads);
  const period = getSelectedPeriod(provider === "github" ? githubPeriod : npmPeriod, years);

  return (
    <SectionCard title="Statistics" meta={{ primary: "ACTIVITY", secondary: "OPEN SOURCE" }}>
      <div className="mt-5 mb-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-b border-surface-border pb-5">
        <div role="group" aria-label="Statistics source" className="flex items-center gap-1.5">
          <Button
            type="button"
            variant={provider === "github" ? "default" : "outline"}
            aria-pressed={provider === "github"}
            className="min-h-9 gap-1.5 px-3"
            onClick={() => setProvider("github")}
          >
            <GithubLogoIcon className="size-4" aria-hidden="true" />
            GitHub
          </Button>
          <Button
            type="button"
            variant={provider === "npm" ? "default" : "outline"}
            aria-pressed={provider === "npm"}
            className="min-h-9 gap-1.5 px-3"
            onClick={() => setProvider("npm")}
          >
            <PackageIcon className="size-4" aria-hidden="true" />
            npm
          </Button>
        </div>
        {years.length > 0 && (
          <PeriodSelector
            label={provider === "github" ? "GitHub statistics period" : "npm statistics period"}
            years={years}
            value={period}
            onChange={provider === "github" ? setGithubPeriod : setNpmPeriod}
          />
        )}
      </div>
      {provider === "github" ? (
        github.data ? (
          <GitHubContent stats={github.data} period={period} />
        ) : (
          <StatsStatus
            pending={github.isPending}
            retry={() => {
              void github.refetch();
            }}
          />
        )
      ) : npm.data ? (
        <NpmContent stats={npm.data} period={period} />
      ) : (
        <StatsStatus
          pending={npm.isPending}
          retry={() => {
            void npm.refetch();
          }}
        />
      )}
    </SectionCard>
  );
}

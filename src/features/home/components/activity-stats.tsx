"use client";

import { CaretDownIcon } from "@phosphor-icons/react/dist/csr/CaretDown";
import { useQuery } from "@tanstack/react-query";

import { ActionAnchor, ActionButton } from "@/components/ui/action-link";

import { fetchGitHubStats, fetchNpmStats } from "@/services/stats/client";
import type { StatsQueryKey } from "@/services/stats/constants";
import type { AnnualCount, CountHistory, GitHubStats, NpmStats } from "@/services/stats/types";

import CardLabel from "./card-label";
import SectionCard from "./section-card";

const githubQueryKey: StatsQueryKey = ["stats", "github"];
const npmQueryKey: StatsQueryKey = ["stats", "npm"];
const numberFormat = new Intl.NumberFormat("en-US");
const dateFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "UTC" });

function formatNumber(count: number): string {
  return numberFormat.format(count);
}

type Metric = Readonly<{ label: string; value: number }>;
type MetricGridProps = Readonly<{ metrics: readonly Metric[] }>;

function MetricGrid({ metrics }: MetricGridProps) {
  return (
    <dl className="mt-5 grid grid-cols-2 gap-4 border-y border-surface-border py-5 sm:gap-6">
      {metrics.map(({ label, value }) => (
        <div key={label} className="min-w-0">
          <dt className="text-xs text-muted-foreground">{label}</dt>
          <dd className="mt-1 text-xl font-semibold tracking-tight break-words tabular-nums sm:text-2xl">
            {formatNumber(value)}
          </dd>
        </div>
      ))}
    </dl>
  );
}

type YearRowsProps = Readonly<{ years: readonly AnnualCount[]; maximum: number }>;

function YearRows({ years, maximum }: YearRowsProps) {
  return (
    <ul className="space-y-2.5">
      {years.map(({ year, count }) => (
        <li
          key={year}
          className="grid grid-cols-[2.75rem_minmax(0,1fr)_auto] items-center gap-3 font-mono text-xs tabular-nums"
        >
          <span className="text-muted-foreground">{year}</span>
          <span aria-hidden="true" className="h-1.5 overflow-hidden rounded-full bg-surface-inset">
            <span
              className="block h-full rounded-full bg-primary/75"
              style={{ width: `${(count / maximum) * 100}%` }}
            />
          </span>
          <span className="text-right">{formatNumber(count)}</span>
        </li>
      ))}
    </ul>
  );
}

type YearHistoryProps = Readonly<{ label: string; history: CountHistory }>;

function YearHistory({ label, history }: YearHistoryProps) {
  const maximum = Math.max(1, ...history.years.map(({ count }) => count));
  const recent = history.years.slice(0, 4);
  const older = history.years.slice(4);
  return (
    <div className="mt-5">
      <CardLabel>{label}</CardLabel>
      {recent.length === 0 ? (
        <p className="text-xs text-muted-foreground">No recorded activity yet.</p>
      ) : (
        <YearRows years={recent} maximum={maximum} />
      )}
      {older.length > 0 && (
        <details className="group mt-3">
          <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 text-xs text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 [&::-webkit-details-marker]:hidden">
            Earlier years{" "}
            <CaretDownIcon aria-hidden="true" className="size-3 group-open:rotate-180" />
          </summary>
          <YearRows years={older} maximum={maximum} />
        </details>
      )}
    </div>
  );
}

type UpdatedProps = Readonly<{ updatedAt: string; stale: boolean }>;

function Updated({ updatedAt, stale }: UpdatedProps) {
  return (
    <p className="mt-5 border-t border-surface-border pt-3 font-mono text-[10px] text-muted-foreground">
      {stale ? "Cached data · " : "Updated "}
      <time dateTime={updatedAt}>{dateFormat.format(new Date(updatedAt))}</time>
    </p>
  );
}

type StatsStatusProps = Readonly<{ pending: boolean; retry: () => void }>;

function StatsStatus({ pending, retry }: StatsStatusProps) {
  return pending ? (
    <div role="status" className="mt-5 space-y-3">
      <span className="sr-only">Loading statistics</span>
      <div aria-hidden="true" className="h-9 w-1/2 rounded bg-skeleton motion-safe:animate-pulse" />
      <div
        aria-hidden="true"
        className="h-3 w-full rounded bg-skeleton motion-safe:animate-pulse"
      />
      <div aria-hidden="true" className="h-3 w-2/3 rounded bg-skeleton motion-safe:animate-pulse" />
    </div>
  ) : (
    <div role="status" className="mt-5 text-sm text-muted-foreground">
      <p>Statistics are temporarily unavailable.</p>
      <ActionButton onClick={retry}>Try again</ActionButton>
    </div>
  );
}

function GitHubContent({ stats }: Readonly<{ stats: GitHubStats }>) {
  const metrics: readonly Metric[] = [
    { label: "Public original repositories", value: stats.repositories.total },
    { label: "Stars across repositories", value: stats.stars },
    { label: "Forks across repositories", value: stats.forks },
    { label: "Followers", value: stats.followers },
    ...(stats.contributions
      ? [{ label: "Total profile contributions", value: stats.contributions.total }]
      : []),
  ];
  return (
    <>
      <MetricGrid metrics={metrics} />
      {stats.contributions ? (
        <YearHistory label="PROFILE CONTRIBUTIONS BY YEAR" history={stats.contributions} />
      ) : (
        <>
          <YearHistory
            label="EXISTING PUBLIC REPOSITORIES BY CREATION YEAR"
            history={stats.repositories}
          />
          {stats.contributionStatus === "unavailable" && (
            <p className="mt-3 text-xs text-muted-foreground">
              Contribution history is temporarily unavailable.
            </p>
          )}
        </>
      )}
      {stats.contributions && (
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          Counts follow GitHub’s contribution calendar, including anonymized contributions if
          visible on the public profile.
        </p>
      )}
      <Updated updatedAt={stats.updatedAt} stale={stats.stale} />
    </>
  );
}

function NpmContent({ stats }: Readonly<{ stats: NpmStats }>) {
  const metrics: readonly Metric[] = [
    { label: "All-time recorded downloads", value: stats.downloads.total },
    { label: "Tracked packages", value: stats.packages.length },
  ];
  return (
    <>
      <MetricGrid metrics={metrics} />
      <YearHistory label="DOWNLOADS BY YEAR" history={stats.downloads} />
      <div className="mt-5 border-t border-surface-border pt-4">
        <CardLabel>PACKAGES · TOTAL DOWNLOADS</CardLabel>
        <ul className="space-y-2">
          {stats.packages.map((item) => (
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
                {formatNumber(item.downloads.total)}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          Registry downloads through{" "}
          <time dateTime={stats.through}>{dateFormat.format(new Date(stats.through))}</time>, for
          tracked packages since publication or 2015 (whichever is later). Downloads are not unique
          users.
        </p>
      </div>
      <Updated updatedAt={stats.updatedAt} stale={stats.stale} />
    </>
  );
}

export default function ActivityStats() {
  const github = useQuery({
    queryKey: githubQueryKey,
    queryFn: ({ signal }) => fetchGitHubStats(signal),
  });
  const npm = useQuery({ queryKey: npmQueryKey, queryFn: ({ signal }) => fetchNpmStats(signal) });
  return (
    <div className="space-y-4">
      <SectionCard
        title="GitHub"
        description="Public repositories and contribution activity."
        meta={{ primary: "GITHUB", secondary: "DEVELOPMENT" }}
      >
        {github.data ? (
          <GitHubContent stats={github.data} />
        ) : (
          <StatsStatus
            pending={github.isPending}
            retry={() => {
              void github.refetch();
            }}
          />
        )}
      </SectionCard>
      <SectionCard
        title="npm"
        description="Download activity for the packages I maintain."
        meta={{ primary: "NPM", secondary: "PACKAGES" }}
      >
        {npm.data ? (
          <NpmContent stats={npm.data} />
        ) : (
          <StatsStatus
            pending={npm.isPending}
            retry={() => {
              void npm.refetch();
            }}
          />
        )}
      </SectionCard>
    </div>
  );
}

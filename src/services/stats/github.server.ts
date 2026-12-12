import { Octokit } from "@octokit/rest";
import { z } from "zod";

import { statsConfig } from "@/config/stats";

import { statsCache } from "./constants.ts";
import { describeGitHubFailure, githubRateLimit, githubRetryDelay } from "./github-retry.server.ts";
import { makeHistory } from "./history.ts";
import {
  type ContributionActivity,
  type GitHubStats,
  countSchema,
  githubStatsSchema,
} from "./types.ts";

const repositorySchema = z.object({
  id: countSchema,
  private: z.boolean(),
  fork: z.boolean(),
  stargazers_count: countSchema,
});
type Repository = z.infer<typeof repositorySchema>;
const profileSchema = z.object({ followers: countSchema });
const contributionYearsSchema = z.object({
  user: z.object({
    contributionsCollection: z.object({ contributionYears: z.array(z.int().min(2008).max(9999)) }),
  }),
});
const contributionCollectionSchema = z.object({
  contributionCalendar: z.object({ totalContributions: countSchema }),
  totalCommitContributions: countSchema,
  totalPullRequestContributions: countSchema,
  totalPullRequestReviewContributions: countSchema,
  totalIssueContributions: countSchema,
});
const contributionsSchema = z.object({
  user: z.record(z.string(), contributionCollectionSchema),
});

const apiHeaders = { "X-GitHub-Api-Version": "2022-11-28" };

function makeOctokit(auth: string | undefined, onResponse: (headers: Headers) => void): Octokit {
  return new Octokit({
    auth,
    userAgent: "marinhedes-website",
    request: {
      fetch: async (input: RequestInfo | URL, init?: RequestInit) => {
        const response = await fetch(input, {
          ...init,
          cache: "no-store",
          signal: AbortSignal.timeout(8000),
        });
        onResponse(response.headers);
        return response;
      },
    },
  });
}

async function getContributions(octokit: Octokit): Promise<ContributionActivity> {
  const variables = { login: statsConfig.githubUsername };
  const response = contributionYearsSchema.parse(
    await octokit.graphql(
      `query ContributionYears($login: String!) {
        user(login: $login) { contributionsCollection { contributionYears } }
      }`,
      variables,
    ),
  );
  const now = new Date();
  const currentYear = now.getUTCFullYear();
  const firstYear = Math.min(
    currentYear,
    ...response.user.contributionsCollection.contributionYears,
  );
  const years: readonly number[] = Array.from(
    { length: currentYear - firstYear + 1 },
    (_, index) => currentYear - index,
  );
  const counts: Record<keyof ContributionActivity, Map<number, number>> = {
    contributions: new Map(),
    commits: new Map(),
    pullRequests: new Map(),
    reviews: new Map(),
    issues: new Map(),
  };
  // Use calendar-year ranges and request all contribution metrics in the same query.
  for (let offset = 0; offset < years.length; offset += 5) {
    const batch = years.slice(offset, offset + 5);
    const fields = batch
      .map((year) => {
        const end = year === currentYear ? now.toISOString() : `${year}-12-31T23:59:59Z`;
        return `y${year}: contributionsCollection(from: "${year}-01-01T00:00:00Z", to: "${end}") {
          contributionCalendar { totalContributions }
          totalCommitContributions
          totalPullRequestContributions
          totalPullRequestReviewContributions
          totalIssueContributions
        }`;
      })
      .join("\n");
    const result = contributionsSchema.parse(
      await octokit.graphql(
        `query Contributions($login: String!) { user(login: $login) { ${fields} } }`,
        variables,
      ),
    );
    for (const year of batch) {
      const entry = result.user[`y${year}`];
      if (!entry) throw new Error("Missing GitHub contribution year");
      counts.contributions.set(year, entry.contributionCalendar.totalContributions);
      counts.commits.set(year, entry.totalCommitContributions);
      counts.pullRequests.set(year, entry.totalPullRequestContributions);
      counts.reviews.set(year, entry.totalPullRequestReviewContributions);
      counts.issues.set(year, entry.totalIssueContributions);
    }
  }
  return {
    contributions: makeHistory(counts.contributions),
    commits: makeHistory(counts.commits),
    pullRequests: makeHistory(counts.pullRequests),
    reviews: makeHistory(counts.reviews),
    issues: makeHistory(counts.issues),
  };
}

async function getPublicStats(octokit: Octokit): Promise<Pick<GitHubStats, "stars" | "followers">> {
  const username = statsConfig.githubUsername;
  const options = { username, headers: apiHeaders };
  const profile = profileSchema.parse((await octokit.rest.users.getByUsername(options)).data);
  const seen = new Set<number>();
  const repositories: Repository[] = [];
  for await (const response of octokit.paginate.iterator(octokit.rest.repos.listForUser, {
    ...options,
    type: "owner",
    per_page: 100,
  })) {
    for (const repo of z.array(repositorySchema).parse(response.data)) {
      if (repo.private || repo.fork || seen.has(repo.id)) continue;
      seen.add(repo.id);
      repositories.push(repo);
    }
  }
  return {
    stars: repositories.reduce((sum, repo) => sum + repo.stargazers_count, 0),
    followers: profile.followers,
  };
}

let cachedStats: GitHubStats | undefined;
let refreshAfter = 0;
let consecutiveFailures = 0;

export function githubStatsRetryAfterSeconds(): number {
  return Math.max(statsCache.retrySeconds, Math.ceil((refreshAfter - Date.now()) / 1000));
}

// Only resolved snapshots are shared between Worker requests, never in-flight I/O.
export async function getGitHubStats(): Promise<GitHubStats> {
  if (Date.now() < refreshAfter) {
    if (!cachedStats) throw new Error("GitHub statistics temporarily unavailable");
    return cachedStats;
  }

  const previousStats = cachedStats;
  const previousRefreshAfter = refreshAfter;
  const token = process.env.GITHUB_STATS_TOKEN?.trim() || undefined;
  let phase: "rest" | "graphql" = "rest";
  let restRateLimit: ReturnType<typeof githubRateLimit> | undefined;
  let graphqlRateLimit: ReturnType<typeof githubRateLimit> | undefined;
  let publicStats: Awaited<ReturnType<typeof getPublicStats>> | undefined;
  try {
    const octokit = makeOctokit(token, (headers) => {
      if (phase === "rest") restRateLimit = githubRateLimit(headers);
      else graphqlRateLimit = githubRateLimit(headers);
    });
    publicStats = await getPublicStats(octokit);
    phase = "graphql";
    const activity = token ? await getContributions(octokit) : null;
    const snapshot = githubStatsSchema.parse({
      ...publicStats,
      activity,
      updatedAt: new Date().toISOString(),
      stale: false,
    });
    cachedStats = snapshot;
    consecutiveFailures = 0;
    refreshAfter = Date.now() + statsCache.freshSeconds * 1000;
    // eslint-disable-next-line no-console -- server-side operational diagnostics
    console.info("GitHub stats refresh succeeded", {
      tokenConfigured: Boolean(token),
      rest: restRateLimit,
      graphql: graphqlRateLimit,
    });
    return snapshot;
  } catch (error) {
    if (cachedStats && cachedStats !== previousStats && !cachedStats.stale) return cachedStats;
    const failure = describeGitHubFailure(error);
    if (refreshAfter === previousRefreshAfter) consecutiveFailures += 1;
    refreshAfter = Math.max(
      refreshAfter,
      Date.now() + githubRetryDelay(failure, consecutiveFailures),
    );
    // eslint-disable-next-line no-console -- server-side operational diagnostics
    console.warn("GitHub stats refresh failed", {
      tokenConfigured: Boolean(token),
      phase,
      rest: restRateLimit,
      graphql: graphqlRateLimit,
      ...failure,
      retrySeconds: githubStatsRetryAfterSeconds(),
    });
    if (publicStats) {
      // Preserve previously fetched contribution history when only GraphQL fails.
      cachedStats = githubStatsSchema.parse({
        ...publicStats,
        activity: cachedStats?.activity ?? null,
        updatedAt: cachedStats?.activity ? cachedStats.updatedAt : new Date().toISOString(),
        stale: true,
      });
    } else if (cachedStats) {
      cachedStats = { ...cachedStats, stale: true };
    }
    if (cachedStats) return cachedStats;
    throw error;
  }
}

import { Octokit } from "@octokit/rest";
import { z } from "zod";

import { statsConfig } from "@/config/stats";

import { createStatsCache } from "./cache.server.ts";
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

function makeOctokit(auth?: string): Octokit {
  return new Octokit({
    auth,
    userAgent: "marinhedes-website",
    request: {
      fetch: (input, init) =>
        fetch(input, {
          ...init,
          cache: "no-store",
          signal: AbortSignal.timeout(8000),
        }),
    },
  });
}

async function getContributions(token: string): Promise<ContributionActivity> {
  const octokit = makeOctokit(token);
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

async function fetchGitHubStats(): Promise<GitHubStats> {
  // Public totals remain available without credentials or when optional history fails.
  const octokit = makeOctokit();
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
  const token = process.env.GITHUB_STATS_TOKEN?.trim();
  const activity = token ? await getContributions(token).catch(() => null) : null;
  return githubStatsSchema.parse({
    stars: repositories.reduce((sum, repo) => sum + repo.stargazers_count, 0),
    followers: profile.followers,
    activity,
    updatedAt: new Date().toISOString(),
    stale: false,
  });
}

export const getGitHubStats = createStatsCache(fetchGitHubStats);

import { z } from "zod";

export const countSchema = z.int().nonnegative();
const yearSchema = z.int().min(2008).max(9999);
const timestampSchema = z.iso.datetime();
const annualCountSchema = z.object({ year: yearSchema, count: countSchema }).readonly();
const annualCountsSchema = z.array(annualCountSchema).readonly();
const historySchema = z
  .object({ total: countSchema, years: annualCountsSchema })
  .refine(
    ({ total, years }) =>
      total === years.reduce((sum, year) => sum + year.count, 0) &&
      new Set(years.map(({ year }) => year)).size === years.length,
  )
  .readonly();

const contributionActivitySchema = z
  .object({
    contributions: historySchema,
    commits: historySchema,
    pullRequests: historySchema,
    reviews: historySchema,
    issues: historySchema,
  })
  .readonly();

export const githubStatsSchema = z
  .object({
    stars: countSchema,
    followers: countSchema,
    activity: contributionActivitySchema.nullable(),
    updatedAt: timestampSchema,
    stale: z.boolean(),
  })
  .readonly();

const npmPackageStatsSchema = z
  .object({
    name: z.string().min(1),
    downloads: historySchema,
    since: z.iso.date(),
  })
  .readonly();

export const npmStatsSchema = z
  .object({
    downloads: historySchema,
    packages: z.array(npmPackageStatsSchema).readonly(),
    weeklyDownloads: countSchema.nullable(),
    monthlyDownloads: countSchema.nullable(),
    through: z.iso.date(),
    updatedAt: timestampSchema,
    stale: z.boolean(),
  })
  .readonly();

export type AnnualCount = z.infer<typeof annualCountSchema>;
export type CountHistory = z.infer<typeof historySchema>;
export type ContributionActivity = z.infer<typeof contributionActivitySchema>;
export type GitHubStats = z.infer<typeof githubStatsSchema>;
export type NpmStats = z.infer<typeof npmStatsSchema>;
export type NpmPackageStats = z.infer<typeof npmPackageStatsSchema>;

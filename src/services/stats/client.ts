import { fetchJson } from "@/lib/api/client";

import { type GitHubStats, type NpmStats, githubStatsSchema, npmStatsSchema } from "./types.ts";

export function fetchGitHubStats(signal?: AbortSignal): Promise<GitHubStats> {
  return fetchJson("/api/stats/github", githubStatsSchema, signal, 30_000);
}

export function fetchNpmStats(signal?: AbortSignal): Promise<NpmStats> {
  return fetchJson("/api/stats/npm", npmStatsSchema, signal, 30_000);
}

import { statsResponse } from "@/services/stats/cache.server";
import { getGitHubStats } from "@/services/stats/github.server";

export const dynamic = "force-dynamic";

export function GET(): Promise<Response> {
  return statsResponse(getGitHubStats);
}

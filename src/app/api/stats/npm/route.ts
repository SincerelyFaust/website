import { statsResponse } from "@/services/stats/cache.server";
import { getNpmStats } from "@/services/stats/npm.server";

export const dynamic = "force-dynamic";

export function GET(): Promise<Response> {
  return statsResponse(getNpmStats);
}

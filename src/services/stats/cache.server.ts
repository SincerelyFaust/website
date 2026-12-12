import { statsCache } from "./constants.ts";

type Snapshot = Readonly<{ updatedAt: string; stale: boolean }>;

// Like Aftertone, share resolved snapshots only, not in-flight Worker I/O.
export function createStatsCache<T extends Snapshot>(load: () => Promise<T>): () => Promise<T> {
  let cached: T | undefined;
  let refreshAfter = 0;

  return async (): Promise<T> => {
    if (Date.now() < refreshAfter) {
      if (!cached) throw new Error("Stats temporarily unavailable");
      return {
        ...cached,
        stale: Date.now() - Date.parse(cached.updatedAt) >= statsCache.freshSeconds * 1000,
      };
    }

    try {
      const snapshot = await load();
      cached = snapshot;
      refreshAfter = Date.now() + statsCache.freshSeconds * 1000;
      return snapshot;
    } catch (error) {
      refreshAfter = Date.now() + statsCache.retrySeconds * 1000;
      if (cached) return { ...cached, stale: true };
      throw error;
    }
  };
}

export async function statsResponse<T extends Snapshot>(
  getStats: () => Promise<T>,
  retryAfterSeconds?: () => number,
): Promise<Response> {
  try {
    const stats = await getStats();
    return Response.json(stats, {
      headers: {
        ...(stats.stale && retryAfterSeconds ? { "Retry-After": String(retryAfterSeconds()) } : {}),
        "Cache-Control": stats.stale
          ? `public, max-age=${statsCache.browserSeconds}, s-maxage=${statsCache.retrySeconds}`
          : `public, max-age=${statsCache.browserSeconds}, s-maxage=${statsCache.freshSeconds}, stale-while-revalidate=${statsCache.browserSeconds}`,
      },
    });
  } catch {
    return Response.json(
      { error: "Statistics are temporarily unavailable" },
      {
        status: 503,
        headers: {
          "Cache-Control": "no-store",
          "Retry-After": String(retryAfterSeconds?.() ?? statsCache.retrySeconds),
        },
      },
    );
  }
}

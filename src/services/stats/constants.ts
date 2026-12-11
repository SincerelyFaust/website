type StatsCache = Readonly<{ freshSeconds: number; retrySeconds: number; browserSeconds: number }>;

export const statsCache: StatsCache = {
  freshSeconds: 900,
  retrySeconds: 60,
  browserSeconds: 60,
};

export type StatsQueryKey = readonly ["stats", "github" | "npm"];

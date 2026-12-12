type StatsCache = Readonly<{
  freshSeconds: number;
  retrySeconds: number;
  maxRetrySeconds: number;
  browserSeconds: number;
}>;

export const statsCache: StatsCache = {
  freshSeconds: 900,
  retrySeconds: 60,
  maxRetrySeconds: 900,
  browserSeconds: 60,
};

export type StatsQueryKey = readonly ["stats", "github" | "npm"];

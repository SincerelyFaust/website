import type { AnnualCount, CountHistory } from "./types.ts";

export function makeHistory(counts: ReadonlyMap<number, number>): CountHistory {
  const years: readonly AnnualCount[] = [...counts]
    .sort(([a], [b]) => b - a)
    .map(([year, count]) => ({ year, count }));
  return { years, total: years.reduce((sum, { count }) => sum + count, 0) };
}

export function addCount(counts: Map<number, number>, year: number, count: number): void {
  counts.set(year, (counts.get(year) ?? 0) + count);
}

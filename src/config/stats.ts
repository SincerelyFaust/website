type StatsConfig = Readonly<{
  githubUsername: string;
  npmUsername: string;
  npmPackages: readonly string[];
}>;

export const statsConfig: StatsConfig = {
  githubUsername: "SincerelyFaust",
  npmUsername: "sincerelyfaust",
  // Include known packages even if the registry search index is delayed.
  npmPackages: ["react-fit-list"],
};

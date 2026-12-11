import type { NextConfig } from "next";

import { profilePaths } from "./src/config/routes.ts";

const nextConfig: NextConfig = {
  redirects: async () => [
    {
      source: profilePaths.twitter,
      destination: "https://twitter.com/sincerelyfaust",
      permanent: true,
    },
    {
      source: profilePaths.github,
      destination: "https://github.com/sincerelyfaust",
      permanent: true,
    },
    {
      source: profilePaths.linkedin,
      destination: "https://linkedin.com/in/marinhedes",
      permanent: true,
    },
    {
      source: profilePaths.instagram,
      destination: "https://instagram.com/marinhedes",
      permanent: true,
    },
    {
      source: profilePaths.npm,
      destination: "https://www.npmjs.com/~sincerelyfaust",
      permanent: true,
    },
  ],
};

export default nextConfig;

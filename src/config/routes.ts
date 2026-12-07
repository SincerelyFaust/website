type SocialRoute = Readonly<{
  label: string;
  href: string;
}>;

export const socialRoutes: readonly SocialRoute[] = [
  { label: "GitHub", href: "/github" },
  { label: "LinkedIn", href: "/linkedin" },
  { label: "Twitter", href: "/twitter" },
  { label: "Instagram", href: "/instagram" },
];

export const githubProfile = "https://github.com/SincerelyFaust";

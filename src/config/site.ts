export type ThemePreference = "light" | "dark" | "system";

type SiteConfig = Readonly<{
  name: string;
  shortName: string;
  title: string;
  url: `https://${string}`;
  description: string;
  language: string;
  locale: string;
  themeColor: string;
  backgroundColor: string;
  appleWebApp: boolean;
  manifestName: string;
  manifestDisplay: "browser" | "standalone" | "minimal-ui" | "fullscreen";
  vectorIcon: `/${string}` | null;
  theme: Readonly<{ defaultTheme: ThemePreference; storageKey: string }>;
  socialImage: Readonly<{
    url: `/${string}`;
    width: number;
    height: number;
    alt: string;
  }>;
  role: string;
}>;

export const site = {
  name: "Marin Heđeš",
  shortName: "Marin Heđeš",
  title: "Marin Heđeš",
  url: "https://marinhedes.com",
  description: "Front-end and mobile developer building thoughtful, reliable digital experiences.",
  language: "en",
  locale: "en_US",
  themeColor: "#fafafa",
  backgroundColor: "#fafafa",
  appleWebApp: true,
  manifestName: "Marin Heđeš — Portfolio",
  manifestDisplay: "standalone",
  vectorIcon: null,
  theme: { defaultTheme: "system", storageKey: "theme" },
  socialImage: {
    url: "/images/og-image.png",
    width: 1200,
    height: 630,
    alt: "Marin Heđeš — Front-End & Mobile Developer",
  },
  role: "Front-End & Mobile Developer",
} as const satisfies SiteConfig;

type Profile = Readonly<{
  location: string;
  timezone: string;
  email: string;
  birthdate: Readonly<{ year: number; month: number; day: number }>;
}>;

export const profile: Profile = {
  location: "Slavonski Brod, Croatia",
  timezone: "Europe/Zagreb",
  email: "hedesmarin@gmail.com",
  birthdate: { year: 2001, month: 2, day: 23 },
};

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
} as const;

type Profile = Readonly<{
  image: Readonly<{ url: string; alt: string; width: number; height: number }>;
  location: string;
  timezone: string;
  email: string;
  birthdate: Readonly<{ year: number; month: number; day: number }>;
}>;

export const profile: Profile = {
  image: {
    url: "/images/profile/profile-picture.webp",
    alt: "Portrait of Marin Heđeš",
    width: 1280,
    height: 1389,
  },
  location: "Slavonski Brod, Croatia",
  timezone: "Europe/Zagreb",
  email: "hedesmarin@gmail.com",
  birthdate: { year: 2001, month: 2, day: 23 },
};

export const site = {
  name: "Marin Heđeš",
  url: "https://marinhedes.com",
  description: "Front-end and mobile developer building thoughtful, reliable digital experiences.",
  role: "Front-End & Mobile Developer",
  language: "en",
  locale: "en_US",
  socialImage: {
    url: "/images/profile/profile-picture.webp",
    alt: "Portrait of Marin Heđeš",
    width: 2316,
    height: 2514,
  },
} as const;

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

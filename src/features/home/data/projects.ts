type SocialLink = Readonly<{
  label: string;
  href: string;
}>;

type ProjectInstall = Readonly<
  { type: "command"; command: string } | { type: "links"; links: readonly SocialLink[] }
>;

type OpenSourceProject = Readonly<{
  name: string;
  category: string;
  description: string;
  detail: string;
  kind: string;
  install?: ProjectInstall;
  links: readonly SocialLink[];
}>;

export const projects: readonly OpenSourceProject[] = [
  {
    name: "Aftertone",
    category: "FLUTTER / DART",
    description:
      "An open-source lyrics app for discovering songs, saving meaningful lyrics, and creating shareable lyric cards.",
    detail:
      "Build a personal library of favourite songs and saved lyrics on Android and iOS, without an account. The iOS download requires sideloading.",
    kind: "MOBILE APP",
    install: {
      type: "links",
      links: [
        {
          label: "Android (.apk)",
          href: "https://github.com/SincerelyFaust/aftertone/releases/latest/download/Aftertone.apk",
        },
        {
          label: "iOS (.ipa)",
          href: "https://github.com/SincerelyFaust/aftertone/releases/latest/download/Aftertone.ipa",
        },
      ],
    },
    links: [{ label: "GitHub", href: "https://github.com/SincerelyFaust/aftertone" }],
  },
  {
    name: "react-fit-list",
    category: "REACT / TYPESCRIPT",
    description:
      "A headless React utility for responsive lists that collapses overflowing items into a customizable disclosure.",
    detail:
      "Use the ready-to-use component or the headless hook when you want full control over the UI.",
    kind: "NPM PACKAGE",
    install: { type: "command", command: "npm install react-fit-list" },
    links: [
      { label: "Live demo", href: "https://sincerelyfaust.github.io/react-fit-list/" },
      { label: "GitHub", href: "https://github.com/SincerelyFaust/react-fit-list" },
      { label: "npm", href: "https://www.npmjs.com/package/react-fit-list" },
    ],
  },
];

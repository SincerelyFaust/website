import type { GalleryImage } from "../types";

type Appearance = Readonly<{
  conference: string;
  track: string;
  panel: string;
  covered: readonly string[];
  images: readonly GalleryImage[];
}>;

export const appearances: readonly Appearance[] = [
  {
    conference: "Game Changer",
    track: "WEB3 / The Road to Mainstream Adoption",
    panel: "X-TO-EARN APPS: BLOCKCHAIN MODELS OF SUCCESS",
    covered: [
      "X-to-earn app models and how they translate into real product flows",
      "Practical implementation in modern apps: components, UX patterns, and state handling",
      "Guiding users through complex processes with clear steps, feedback, and context",
    ],
    images: [
      {
        src: "/images/appearances/gamechanger/x-to-earn-1.webp",
        width: 603,
        height: 1304,
        caption: "Speaker profile card on the Game Changer website.",
      },
      {
        src: "/images/appearances/gamechanger/x-to-earn-2.webp",
        width: 594,
        height: 1320,
        caption:
          "On stage during the panel discussion (Web3 track: The Road to Mainstream Adoption).",
      },
      {
        src: "/images/appearances/gamechanger/x-to-earn-3.webp",
        width: 603,
        height: 1304,
        caption: "Conference agenda showing the scheduled X-to-Earn Apps panel slot.",
      },
    ],
  },
];

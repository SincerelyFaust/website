import { DM_Sans } from "next/font/google";
import localFont from "next/font/local";

const dmSans = DM_Sans({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-dm-sans",
});

const paperMono = localFont({
  src: "./fonts/PaperMono-Medium.woff2",
  weight: "500",
  display: "swap",
  preload: false,
  variable: "--font-paper-mono",
});

export const fontVariables = `${dmSans.variable} ${paperMono.variable}`;

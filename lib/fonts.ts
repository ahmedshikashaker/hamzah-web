import { Fraunces, IBM_Plex_Sans_Arabic, Markazi_Text, Plus_Jakarta_Sans } from "next/font/google";

/** Brand sans — interface, body copy, labels. */
export const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

/**
 * Display serif — headlines, the clock numerals, the story lines.
 * Optical size stays on auto so large sizes get the sharp display cut.
 */
export const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT"],
  variable: "--font-fraunces",
  display: "swap",
});

/** Arabic display — a newspaper Naskh that holds its own next to Fraunces. */
export const markazi = Markazi_Text({
  subsets: ["arabic"],
  variable: "--font-markazi",
  display: "swap",
  preload: false,
});

/** Arabic text and interface. */
export const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-arabic",
  display: "swap",
  preload: false,
});

export const fontVariables = `${jakarta.variable} ${fraunces.variable} ${markazi.variable} ${plexArabic.variable}`;

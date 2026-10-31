import { Geist_Mono, IBM_Plex_Sans_Arabic, Plus_Jakarta_Sans } from "next/font/google";

/** Brand typeface (kept from the existing identity) — variable 200–800. */
export const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

/** Technical accents only: eyebrows, indices, counters. */
export const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
  preload: false,
});

/**
 * Arabic companion. Its @font-face is scoped to the Arabic unicode-range, so
 * English pages only download it if Arabic glyphs actually render.
 */
export const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex-arabic",
  display: "swap",
  preload: false,
});

export const fontVariables = `${jakarta.variable} ${geistMono.variable} ${plexArabic.variable}`;

import {
  IBM_Plex_Sans_Arabic,
  Inter,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";

/** Display & heading typeface — Plus Jakarta Sans (variable 200–800). */
export const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

/** Crisp UI & body copy — Inter. */
export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

/** Technical accents, numbered indices 01–10, and status badges — JetBrains Mono. */
export const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
  preload: false,
});

/**
 * Arabic companion — IBM Plex Sans Arabic.
 * Scoped to the Arabic unicode-range so English pages only download it when needed.
 */
export const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex-arabic",
  display: "swap",
  preload: false,
});

export const fontVariables = `${jakarta.variable} ${inter.variable} ${jetbrainsMono.variable} ${plexArabic.variable}`;

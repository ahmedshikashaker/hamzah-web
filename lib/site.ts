/** Company facts shared by server and client components (kept tiny on purpose). */
export const siteConfig = {
  name: "Hamzah LLC",
  short: "Hamzah",
  tagline: "Software for every hour of the day",
  description:
    "Hamzah LLC builds the software that sits inside ordinary days across the Gulf — ten products so far — and lends the engineers behind them to teams with their own things to ship.",
  url: "https://www.hamzahllc.com",
  contact: {
    email: "info@hamzahllc.com",
    phone: "+1 307 5004 733",
    location: "Wyoming, USA",
  },
  social: {
    linkedin: "https://www.linkedin.com/company/hamzah-software-house-solutions",
    behance: "https://www.behance.net/hamzasolutions",
  },
};

export type SiteConfig = typeof siteConfig;

/** Clocks the site keeps: where the story is set, and where the company is registered. */
export const clocks = {
  kuwait: "Asia/Kuwait",
  riyadh: "Asia/Riyadh",
  wyoming: "America/Denver",
} as const;

/** Length of the brand film, for labels. Chapters mirror film/edl.py (seconds). */
export const film = {
  duration: 84,
  label: "1:24",
  src: (lang: string) => `/film/one-day-${lang === "ar" ? "ar" : "en"}.mp4`,
  /** The same cut at 1280 wide, for phones. */
  srcSmall: (lang: string) => `/film/one-day-${lang === "ar" ? "ar" : "en"}-sm.mp4`,
  poster: "/film/one-day-poster.jpg",
  chapters: [
    { id: "open", at: 0, time: "05:47" },
    { id: "wasal", at: 10, time: "06:40" },
    { id: "bambini", at: 15, time: "07:30" },
    { id: "hrms", at: 20, time: "08:00" },
    { id: "crm", at: 25, time: "10:15" },
    { id: "zacircle", at: 30, time: "11:40" },
    { id: "sarj", at: 35, time: "13:00" },
    { id: "loyalty-cards", at: 40, time: "16:10" },
    { id: "lms", at: 45, time: "17:30" },
    { id: "kingwash", at: 50, time: "18:20" },
    { id: "petlife", at: 55, time: "19:10" },
    { id: "dusk", at: 60, time: "19:52" },
    { id: "night", at: 66.9, time: "23:00" },
    { id: "again", at: 75, time: "05:47" },
  ],
} as const;

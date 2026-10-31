/** Company facts shared by server and client components (kept tiny on purpose). */
export const siteConfig = {
  name: "Hamzah LLC",
  tagline: "Hire Remote Tech Talent",
  description: "Hamzah LLC connects companies with top tech talent from around the world, making remote hiring simple and effective.",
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

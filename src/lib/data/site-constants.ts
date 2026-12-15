const centerCount = "65+";
const stateCount = "20";

export const SITE = {
  centerCount,
  stateCount,
  placementText: "dedicated placement assistance",
  foundedYear: 2004,
  studentsPlaced: "45,000+",
  tagline: `${centerCount} centres in ${stateCount} states & UTs`,
  taglineShort: `${centerCount} Centres | ${stateCount} States & UTs`,
} as const;

export type SiteConstants = typeof SITE;

export const NIFS_OG_IMAGE = {
  url: "/images/og-default.jpg",
  width: 1200,
  height: 630,
  alt: "NIFS India Fire and Safety Training",
};

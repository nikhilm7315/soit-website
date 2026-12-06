export type CompetitionType =
  | "International"
  | "National"
  | "State"
  | "University"
  | "Inter College";

export const competitionFilters: readonly ("All" | CompetitionType)[] = [
  "All",
  "International",
  "National",
  "State",
  "University",
  "Inter College",
];

export type Competition = {
  id: string;
  tempId: number;
  title: string;
  position: string;
  detail: string;
  year: string;
  type: CompetitionType;
  teamLabel?: string;
  imageSrc?: string;
  imageAlt?: string;
};

export const competitions: readonly Competition[] = [
  {
    id: "samadhaan-2025",
    tempId: 0,
    title: "Samadhaan",
    position: "Winner (National)",
    detail: "Secured the top spot with a prize of ₹50,000.",
    year: "2025",
    type: "National",
    teamLabel: "Sophomore Team",
    imageSrc: "/assets/GalleryImages/Samadhaan.jpeg",
    imageAlt: "SOIT Sophomore Team winning Samadhaan National Hackathon",
  },
  {
    id: "acehack-2026",
    tempId: 1,
    title: "AceHack",
    position: "All Girls Team Winner",
    detail: "Team PowerPuff Girls earned ₹10,000 for their innovative solution.",
    year: "2026",
    type: "National",
    teamLabel: "Team PowerPuff Girls",
  },
  {
    id: "acm-icpc-2025",
    tempId: 2,
    title: "ACM ICPC Asia Regionals",
    position: "Qualified",
    detail:
      "Represented SOIT at the world's most prestigious competitive programming event.",
    year: "2025",
    type: "International",
    teamLabel: "SOIT ICPC Squad",
  },
  {
    id: "mp-state-hackathon-2025",
    tempId: 3,
    title: "MP State Hackathon",
    position: "Winner (State)",
    detail: "Emerged victorious among all state colleges.",
    year: "2025",
    type: "State",
    teamLabel: "SOIT Innovators",
  },
  {
    id: "tcs-codevita-2025",
    tempId: 4,
    title: "TCS CodeVita Season 13",
    position: "Global Rank 4 and 14",
    detail:
      "Individual excellence led to elite job offers and global recognition.",
    year: "2025",
    type: "International",
    teamLabel: "SOIT Top Rankers",
  },
  {
    id: "shgc-saankethika-2026",
    tempId: 5,
    title: "SHGC Saankethika 2026",
    position: "2nd Position",
    detail:
      "Ankita Singh, a first-semester student from CSEDS, secured 2nd position in Dance.",
    year: "2026",
    type: "Inter College",
    teamLabel: "Ankita Singh (CSEDS)",
  },
  {
    id: "rgpv-nodals-swimming-2026",
    tempId: 6,
    title: "RGPV Nodals (Swimming) 2026",
    position: "Multiple Medals Secured",
    detail:
      "Shubhi Singh Gaur won 3 gold medals | Krinjal Bhawsar won 1 silver medal | Parizad Banjare won 2 gold medals | Raag Dixit won 1 gold medal | Som Dixit won 1 gold medal.",
    year: "2026",
    type: "University",
    teamLabel: "SOIT Swimming Team",
  },
];

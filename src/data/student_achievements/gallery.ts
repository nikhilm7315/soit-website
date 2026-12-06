export type GalleryCategory = "Hackathons" | "Research" | "Sports" | "Cultural";

export const galleryCategories: readonly ("All" | GalleryCategory)[] = [
  "All",
  "Hackathons",
  "Research",
  "Sports",
  "Cultural",
];

export type AchievementGalleryItem = {
  id: string;
  studentOrTeam: string;
  tag: string;
  category: GalleryCategory;
  title: string;
  date: string;
  description: string;
  imageSrc?: string;
  imageAlt: string;
  aspect: "tall" | "wide";
};

export const achievementGalleryItems: readonly AchievementGalleryItem[] = [
  {
    id: "samadhaan-acehack-2025",
    studentOrTeam: "Sophomore Team",
    tag: "Hackathon winner",
    category: "Hackathons",
    title: "Samadhaan & AceHack Grand Finale",
    date: "2025",
    description:
      "Built an AI-enabled workflow solution for rural healthcare and secured the national-level Grand Finale win.",
    imageAlt: "SOIT sophomore team winning Samadhaan and AceHack national hackathon",
    imageSrc: "/assets/GalleryImages/Samadhaan.jpeg",
    aspect: "tall",
  },
  {
    id: "smart-india-hackathon-cert",
    studentOrTeam: "Aarav Sharma",
    tag: "Certification",
    category: "Hackathons",
    title: "AWS Solutions Architect",
    date: "2025",
    description:
      "Earned industry-recognized cloud architecture certification while building scalable deployment pipelines for student projects.",
    imageAlt: "Aarav Sharma industry cloud certification milestone",
    aspect: "wide",
  },
  {
    id: "soumya-singh-heyball-2025",
    studentOrTeam: "Soumya Singh",
    tag: "Sports",
    category: "Sports",
    title: "International Heyball Open",
    date: "2025",
    description:
      "Represented India at the International Heyball Open Championship 2025 after winning at the National Snooker & Heyball stage.",
    imageAlt: "Soumya Singh representing India at International Heyball Open Championship",
    aspect: "wide",
  },
  {
    id: "acm-icpc-regionals-2025",
    studentOrTeam: "Team SOIT",
    tag: "Hackathon winner",
    category: "Hackathons",
    title: "ACM ICPC Asia Regionals",
    date: "2025",
    description:
      "Advanced to the ACM ICPC Asia Regional Finals, showcasing strong algorithmic problem solving and team coordination under pressure.",
    imageAlt: "SOIT competitive programming team at ACM ICPC Asia Regionals",
    aspect: "tall",
  },
  {
    id: "praveen-kaithal-phd-2025",
    studentOrTeam: "Dr. Praveen K. Kaithal",
    tag: "Research",
    category: "Research",
    title: "Android Security using ML",
    date: "Nov 2025",
    description:
      "Awarded Ph.D. for designing and implementing a machine learning approach to strengthen Android application security.",
    imageAlt: "Dr. Praveen Kumar Kaithal Ph.D. research presentation at SOIT RGPV",
    aspect: "wide",
  },
  {
    id: "cultural-fest-winners-2025",
    studentOrTeam: "SOIT Cultural Squad",
    tag: "Cultural",
    category: "Cultural",
    title: "Inter-College Cultural Fest",
    date: "2025",
    description:
      "Captured top honors across stage, music, and creative arts competitions while leading annual campus cultural showcases.",
    imageAlt: "SOIT Cultural Squad celebrating inter-college fest victory",
    aspect: "wide",
  },
];

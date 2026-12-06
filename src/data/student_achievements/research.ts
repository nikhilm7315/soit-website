export type ResearchType = "Thesis" | "Project" | "Journal";

export type ResearchPublication = {
  id: string;
  title: string;
  authors: string;
  conference: string;
  type: ResearchType;
  impact: string;
  year: string;
  dateLabel?: string;
  featured?: boolean;
};

export const researchPublications: readonly ResearchPublication[] = [
  {
    id: "polyhouse-ai-iot-2025",
    title:
      "Design and Implementation of a System to Monitor and Control the Polyhouse Environment using Artificial Intelligence and IoT",
    authors: "Dr. Varsha Sharma (Principal Investigator)",
    conference:
      "Funded Research Project, M.P. Council of Science & Technology",
    type: "Project",
    impact: "Funded Project (₹8 Lakhs, 2025)",
    year: "2025",
    featured: true,
  },
  {
    id: "android-security-ml-2025",
    title:
      "Design and Implementation of an Approach to Enhance Android Security Using Machine Learning",
    authors:
      "Dr. Praveen Kumar Kaithal (under the guidance of Dr. Varsha Sharma)",
    conference:
      "Ph.D. Dissertation, School of Information Technology, RGPV, Bhopal",
    type: "Thesis",
    impact: "PhD Awarded (Nov 2025)",
    year: "2025",
    dateLabel: "Nov 2025",
  },
  {
    id: "iot-ids-soft-computing-2025",
    title:
      "Design of Intrusion Detection System for Internet of Things Using Soft Computing Technique",
    authors:
      "Dr. Huma Gupta (Guided by Dr. Sanjeev Sharma and Dr. Sanjay Agrawal)",
    conference:
      "Ph.D., School of Information Technology, RGPV, Bhopal (Viva: June 13, 2025)",
    type: "Thesis",
    impact: "PhD Awarded",
    year: "2025",
    dateLabel: "Jun 2025",
  },
  {
    id: "phishing-detection-ml",
    title:
      "An Efficient Framework for Phishing Detection System based on Machine Learning",
    authors: "Dr. Pankaj Pandey (Supervisor: Dr. Nishchol Mishra)",
    conference:
      "Ph.D. Research Work, Current Position: Assistant Professor, Symbiosis University of Applied Sciences, Indore",
    type: "Thesis",
    impact: "PhD Completed",
    year: "2024",
  },
  {
    id: "chaotic-gazelle-manet",
    title:
      "Secured Energy Efficient Chaotic Gazelle Based Optimized Routing Protocol in Mobile Ad-Hoc Network",
    authors: "Gajendra K Ahirwar",
    conference: "Sustainable Computing: Informatics and Systems (Elsevier)",
    type: "Journal",
    impact: "SCI-Indexed",
    year: "2024",
  },
  {
    id: "cchfmo-amdh-manet",
    title:
      "A Competent CCHFMO with AMDH for QoS Improvisation and Efficient Route Protection in MANET",
    authors: "Gajendra K Ahirwar",
    conference: "Concurrency and Computation: Practice and Experience",
    type: "Journal",
    impact: "SCI-Indexed",
    year: "2024",
  },
  {
    id: "qos-manet-metaheuristic",
    title:
      "An Extensive Review on QoS Enhancement in MANET Using Meta-Heuristic Algorithms",
    authors: "Gajendra K Ahirwar",
    conference: "Wireless Personal Communications",
    type: "Journal",
    impact: "Scopus-Indexed",
    year: "2024",
  },
];

export type LeaderProfile = {
  name: string;
  role: string;
  age: number;
  email: string;
  image: string;
  introduction: string;
  education: string[];
  experience: string[];
  languages: string;
};

export const leaders: LeaderProfile[] = [
  {
    name: "Amit Goswami",
    role: "Founder & Managing Director",
    age: 56,
    email: "amit@euroforge.co.in",
    image: "/assets/about us/amit.png",
    introduction: "35 years in the hand tools industry",
    education: [
      "B.Tech, Mechanical Engineering – Moscow State University",
      "M.Tech, Mechanical Engineering – Moscow State University",
    ],
    experience: [
      "35 years in the hand tools industry",
      "Founded Euro Forge in 2007",
      "Built Euro Forge into an export-focused manufacturer supplying tool brands in Europe, Russia, South America and the USA",
      "Leads manufacturing, quality and key customer relationships",
    ],
    languages: "English, Hindi, Russian (fluent)",
  },
  {
    name: "Harshit Goswami",
    role: "Sales Director",
    age: 26,
    email: "harshit@euroforge.co.in",
    image: "/assets/about us/harshit.png",
    introduction: "Global sales and new markets (USA, Europe, Latin America)",
    education: [
      "MBA, Business Analytics – Indian Institute of Foreign Trade (IIFT), New Delhi",
      "B.Tech, Mechanical Engineering – Thapar Institute of Engineering & Technology",
    ],
    experience: [
      "2 years in the hand tools industry",
      "Sales Director, Euro Forge: global sales and new markets (USA, Europe, Latin America)",
      "Trade & MR Manager, Euro Forge (2023–24): coordinated ISO 9001/14001/45001 and SEDEX certifications",
      "Represented Euro Forge at international trade exhibitions",
    ],
    languages: "English, Hindi, Spanish, French",
  },
];

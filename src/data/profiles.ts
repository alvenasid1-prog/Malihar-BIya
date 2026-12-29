export interface Profile {
  id: string;
  nickname: string;
  age: number;
  gender: "female" | "male";
  education: string;
  location: string;
  about: string;
  photos: string[];
  tags: string[];
}

export const PROFILES: Profile[] = [
  {
    id: "maliha-001",
    nickname: "Hijabi Maliha",
    age: 20,
    gender: "female",
    education: "University of Chittagong (CU)",
    location: "Chittagong, Bangladesh",
    about: "Khube e bhalo ekta meye — warm, kind-hearted, and family-oriented.",
    photos: ["/images/maliha-1.jpg", "/images/maliha-2.jpg"],
    tags: ["CU Student", "Age 20", "Featured Bride"],
  },
  {
    id: "nasid-alve-001",
    nickname: "Nasid Alve",
    age: 22,
    gender: "male",
    education: "Charles Darwin University (CDU)",
    location: "Australia",
    about: "Lives in Australia and studied at Charles Darwin University.",
    photos: ["/images/nasid-alve.jpg"],
    tags: ["Age 22", "Australia", "CDU"],
  },
];

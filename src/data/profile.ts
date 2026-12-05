export type LensMode = "engineering" | "dual" | "creative";

export const PROFILE = {
  name: "Abin Devassy Tharayil",
  monogram: "ADT",
  locations: "Bengaluru / Thrissur, India",
  availability: "Available for Roles",
  email: "abindevassyt@gmail.com",
  phone: "+91 8590557414",
  links: {
    github: "https://github.com/abindevassyt",
    linkedin: "https://www.linkedin.com/in/abin-devassy-tharayil-ba7510385",
    instagram: "https://www.instagram.com/abindevassyt",
  },
  targetRoles: [
    "Flutter Developer",
    "Linux Datacenter Manager",
    "Cloud Engineer",
    "AI Engineer",
  ] as const,
  hero: {
    engineering: {
      tag: "FLUTTER • LINUX & CLOUD • AI ENGINEERING",
      headline:
        "Architecting resilient cloud systems, cross-platform apps, and applied AI.",
      proofPills: [
        "B.Sc. CS (Distinction)",
        "MCA Candidate (IGNOU)",
        "GCP / Azure / Linux",
      ],
      cta: "Explore Engineering Work",
    },
    creative: {
      tag: "3D MODELING • MOTION • UI/UX & PHOTOGRAPHY",
      headline:
        "Crafting tactile interfaces, 3D visuals, and cinematic digital stories.",
      proofPills: [
        "Adobe Creative Suite",
        "After Effects & Modo 3D",
        "Srishti Fest Creative Lead",
      ],
      cta: "Enter Creative Lab",
    },
  },
} as const;

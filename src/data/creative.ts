import { MEDIA_MANIFEST, type MediaAsset } from "./mediaManifest";

export type CreativeFilter =
  | "all"
  | "videos"
  | "posters"
  | "logos"
  | "ui-3d";

export interface CreativeHighlight {
  id: string;
  title: string;
  category: string;
  metric: string;
  tools: string[];
  description: string;
}

export const CREATIVE_HIGHLIGHTS: CreativeHighlight[] = [
  {
    id: "hl-srishti",
    title: "Srishti 2.4 & 2.5 Fest Visual Identity & Web UI",
    category: "Brand & Event Media",
    metric: "+30% Student Engagement",
    tools: ["Adobe Photoshop", "After Effects", "React / Web UI"],
    description:
      "Directed visual identity, event brochures, appreciation crests, and interactive web updates for St. Thomas College's annual CS fest.",
  },
  {
    id: "hl-3d-modo",
    title: "3D Product Visualization & Low-Poly Game Art",
    category: "3D & Motion Graphics",
    metric: "Modo & Blender Pipelines",
    tools: ["Foundry Modo", "Blender", "UV Mapping"],
    description:
      "Hard-surface 3D hardware modeling for RigCraft and UV-mapped low-poly character assets.",
  },
  {
    id: "hl-motion",
    title: "Motion Design & Post-Production",
    category: "Videos & Motion",
    metric: "28+ Produced Reels",
    tools: ["After Effects", "Premiere Pro", "Color Grading"],
    description:
      "Kinetic typography, social impact documentaries (Bachpanshala), and institutional event recaps for SIP and InAmigos Foundation.",
  },
  {
    id: "hl-social",
    title: "Social Impact & Community Campaigns",
    category: "Posters & Campaigns",
    metric: "InAmigos • SIP • NCC",
    tools: ["Adobe Creative Suite", "Editorial Typography"],
    description:
      "Fundraising posters, volunteering drives, and public awareness campaigns produced for InAmigos Foundation, SIP, and 23 (K) Bn NCC.",
  },
];

export function filterCreativeAssets(filter: CreativeFilter): MediaAsset[] {
  if (filter === "all") return MEDIA_MANIFEST;
  return MEDIA_MANIFEST.filter((item) => item.category === filter);
}

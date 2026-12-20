export type SectionId =
  | "top"
  | "about"
  | "projects"
  | "timeline"
  | "certifications"
  | "skills"
  | "contact";

export interface SectionTheme {
  id: SectionId;
  shortLabel: string;
  vibeName: string;
  bg: string;
  primary: string;
  secondary: string;
  glowOne: string;
  glowTwo: string;
  spotlight: string;
  orbOnePos: string;
  orbTwoPos: string;
}

export const SECTION_THEMES: Record<SectionId, SectionTheme> = {
  top: {
    id: "top",
    shortLabel: "Hero",
    vibeName: "Nocturne Violet & Coral",
    bg: "#07060D",
    primary: "#8B5CF6",
    secondary: "#F43F5E",
    glowOne: "rgba(139, 92, 246, 0.22)",
    glowTwo: "rgba(244, 63, 94, 0.16)",
    spotlight: "rgba(139, 92, 246, 0.26)",
    orbOnePos: "translate3d(-8%, -6%, 0)",
    orbTwoPos: "translate3d(12%, 6%, 0)",
  },
  about: {
    id: "about",
    shortLabel: "Research",
    vibeName: "Midnight Sapphire & Teal",
    bg: "#050A14",
    primary: "#06B6D4",
    secondary: "#3B82F6",
    glowOne: "rgba(6, 182, 212, 0.20)",
    glowTwo: "rgba(59, 130, 246, 0.17)",
    spotlight: "rgba(6, 182, 212, 0.25)",
    orbOnePos: "translate3d(10%, -2%, 0)",
    orbTwoPos: "translate3d(-10%, 10%, 0)",
  },
  projects: {
    id: "projects",
    shortLabel: "Projects",
    vibeName: "Obsidian Emerald & Amber",
    bg: "#050E0C",
    primary: "#10B981",
    secondary: "#F59E0B",
    glowOne: "rgba(16, 185, 129, 0.20)",
    glowTwo: "rgba(245, 158, 11, 0.14)",
    spotlight: "rgba(16, 185, 129, 0.25)",
    orbOnePos: "translate3d(-12%, 8%, 0)",
    orbTwoPos: "translate3d(10%, -8%, 0)",
  },
  timeline: {
    id: "timeline",
    shortLabel: "Timeline",
    vibeName: "Velvet Plum & Champagne",
    bg: "#0C0712",
    primary: "#EC4899",
    secondary: "#F59E0B",
    glowOne: "rgba(236, 72, 153, 0.20)",
    glowTwo: "rgba(245, 158, 11, 0.14)",
    spotlight: "rgba(236, 72, 153, 0.24)",
    orbOnePos: "translate3d(8%, 10%, 0)",
    orbTwoPos: "translate3d(-8%, -6%, 0)",
  },
  certifications: {
    id: "certifications",
    shortLabel: "Credentials",
    vibeName: "Arctic Cobalt & Mint",
    bg: "#060B14",
    primary: "#38BDF8",
    secondary: "#34D399",
    glowOne: "rgba(56, 189, 248, 0.20)",
    glowTwo: "rgba(52, 211, 153, 0.16)",
    spotlight: "rgba(56, 189, 248, 0.25)",
    orbOnePos: "translate3d(-6%, -10%, 0)",
    orbTwoPos: "translate3d(14%, 8%, 0)",
  },
  skills: {
    id: "skills",
    shortLabel: "Skills",
    vibeName: "Royal Indigo & Magenta",
    bg: "#090714",
    primary: "#A855F7",
    secondary: "#EC4899",
    glowOne: "rgba(168, 85, 247, 0.22)",
    glowTwo: "rgba(236, 72, 153, 0.15)",
    spotlight: "rgba(168, 85, 247, 0.25)",
    orbOnePos: "translate3d(12%, 4%, 0)",
    orbTwoPos: "translate3d(-10%, -4%, 0)",
  },
  contact: {
    id: "contact",
    shortLabel: "Connect",
    vibeName: "Warm Obsidian & Sunset",
    bg: "#0D070C",
    primary: "#F43F5E",
    secondary: "#FB923C",
    glowOne: "rgba(244, 63, 94, 0.20)",
    glowTwo: "rgba(251, 146, 60, 0.15)",
    spotlight: "rgba(244, 63, 94, 0.25)",
    orbOnePos: "translate3d(-8%, 6%, 0)",
    orbTwoPos: "translate3d(8%, -4%, 0)",
  },
};

export const SECTION_ORDER: SectionId[] = [
  "top",
  "about",
  "projects",
  "timeline",
  "certifications",
  "skills",
  "contact",
];

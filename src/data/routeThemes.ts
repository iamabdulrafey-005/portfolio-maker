export interface RouteThemeConfig {
  route: string;
  label: string;
  vibe: string;
  light: {
    bg: string;
    primary: string;
    secondary: string;
    wash1: string;
    wash2: string;
  };
  dark: {
    bg: string;
    primary: string;
    secondary: string;
    wash1: string;
    wash2: string;
  };
}

export const ROUTE_THEMES: Record<string, RouteThemeConfig> = {
  "/": {
    route: "/",
    label: "Home",
    vibe: "Warm Alabaster & Royal Cobalt",
    light: {
      bg: "#F6F4EF",
      primary: "#2563EB",
      secondary: "#E11D48",
      wash1: "rgba(37, 99, 235, 0.10)",
      wash2: "rgba(225, 29, 72, 0.08)",
    },
    dark: {
      bg: "#070B16",
      primary: "#38BDF8",
      secondary: "#FB7185",
      wash1: "rgba(56, 189, 248, 0.14)",
      wash2: "rgba(251, 113, 133, 0.10)",
    },
  },
  "/about": {
    route: "/about",
    label: "About",
    vibe: "Glacier Sky & Deep Teal",
    light: {
      bg: "#EEF5FF",
      primary: "#0284C7",
      secondary: "#0D9488",
      wash1: "rgba(2, 132, 199, 0.11)",
      wash2: "rgba(13, 148, 136, 0.09)",
    },
    dark: {
      bg: "#06111B",
      primary: "#22D3EE",
      secondary: "#34D399",
      wash1: "rgba(34, 211, 238, 0.14)",
      wash2: "rgba(52, 211, 153, 0.10)",
    },
  },
  "/projects": {
    route: "/projects",
    label: "Projects",
    vibe: "Mint Sage & Warm Amber",
    light: {
      bg: "#ECFDF5",
      primary: "#059669",
      secondary: "#D97706",
      wash1: "rgba(5, 150, 105, 0.11)",
      wash2: "rgba(217, 119, 6, 0.09)",
    },
    dark: {
      bg: "#051410",
      primary: "#10B981",
      secondary: "#FBBF24",
      wash1: "rgba(16, 185, 129, 0.14)",
      wash2: "rgba(251, 191, 36, 0.09)",
    },
  },
  "/skills": {
    route: "/skills",
    label: "Skills",
    vibe: "Lavender Mist & Orchid",
    light: {
      bg: "#F4F0FF",
      primary: "#7C3AED",
      secondary: "#DB2777",
      wash1: "rgba(124, 58, 237, 0.11)",
      wash2: "rgba(219, 39, 119, 0.08)",
    },
    dark: {
      bg: "#0E081C",
      primary: "#A78BFA",
      secondary: "#F472B6",
      wash1: "rgba(167, 139, 250, 0.14)",
      wash2: "rgba(244, 114, 182, 0.10)",
    },
  },
  "/experience": {
    route: "/experience",
    label: "Experience",
    vibe: "Champagne Sand & Terracotta",
    light: {
      bg: "#FDF6EC",
      primary: "#EA580C",
      secondary: "#E11D48",
      wash1: "rgba(234, 88, 12, 0.10)",
      wash2: "rgba(225, 29, 72, 0.08)",
    },
    dark: {
      bg: "#160D09",
      primary: "#FB923C",
      secondary: "#FB7185",
      wash1: "rgba(251, 146, 60, 0.14)",
      wash2: "rgba(251, 113, 133, 0.10)",
    },
  },
  "/education": {
    route: "/education",
    label: "Education",
    vibe: "Arctic Ice & Emerald",
    light: {
      bg: "#F0F9FF",
      primary: "#0369A1",
      secondary: "#059669",
      wash1: "rgba(3, 105, 161, 0.10)",
      wash2: "rgba(5, 150, 105, 0.09)",
    },
    dark: {
      bg: "#06101B",
      primary: "#38BDF8",
      secondary: "#34D399",
      wash1: "rgba(56, 189, 248, 0.14)",
      wash2: "rgba(52, 211, 153, 0.10)",
    },
  },
  "/arcade": {
    route: "/arcade",
    label: "Arcade",
    vibe: "Lilac Electric & Cyan",
    light: {
      bg: "#F3EFFF",
      primary: "#6D28D9",
      secondary: "#0891B2",
      wash1: "rgba(109, 40, 217, 0.12)",
      wash2: "rgba(8, 145, 178, 0.10)",
    },
    dark: {
      bg: "#0A0618",
      primary: "#A855F7",
      secondary: "#22D3EE",
      wash1: "rgba(168, 85, 247, 0.16)",
      wash2: "rgba(34, 211, 238, 0.12)",
    },
  },
  "/contact": {
    route: "/contact",
    label: "Contact",
    vibe: "Rose Ivory & Indigo",
    light: {
      bg: "#FFF1F2",
      primary: "#E11D48",
      secondary: "#4F46E5",
      wash1: "rgba(225, 29, 72, 0.10)",
      wash2: "rgba(79, 70, 229, 0.08)",
    },
    dark: {
      bg: "#16070D",
      primary: "#FB7185",
      secondary: "#818CF8",
      wash1: "rgba(251, 113, 133, 0.14)",
      wash2: "rgba(129, 140, 248, 0.10)",
    },
  },
};

export function getRouteTheme(pathname: string): RouteThemeConfig {
  return ROUTE_THEMES[pathname] ?? ROUTE_THEMES["/"];
}

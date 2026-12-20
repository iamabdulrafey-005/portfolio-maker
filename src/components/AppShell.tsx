"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { getRouteTheme } from "@/data/routeThemes";
import { CommandPalette } from "./CommandPalette";
import { CustomCursor } from "./CustomCursor";
import { Navbar } from "./Navbar";
import { Preloader } from "./Preloader";
import { ProfessorView } from "./ProfessorView";
import { WhatsAppWidget } from "./WhatsAppWidget";

const Starfield3D = dynamic(() => import("./Starfield3D"), {
  ssr: false,
  loading: () => null,
});

export type SurfaceMode = "light" | "dark";

interface AppContextValue {
  professorMode: boolean;
  surfaceMode: SurfaceMode;
  showToast: (msg: string) => void;
  openCommandPalette: () => void;
}

const AppContext = createContext<AppContextValue>({
  professorMode: false,
  surfaceMode: "light",
  showToast: () => {},
  openCommandPalette: () => {},
});

export function usePortfolioApp() {
  return useContext(AppContext);
}

const DESKTOP_MQ = "(min-width: 768px)";

function subscribeDesktop(callback: () => void) {
  const mq = window.matchMedia(DESKTOP_MQ);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getDesktopSnapshot() {
  return window.matchMedia(DESKTOP_MQ).matches;
}

function getDesktopServerSnapshot() {
  return false;
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [professorMode, setProfessorMode] = useState(false);
  const [surfaceMode, setSurfaceMode] = useState<SurfaceMode>("light");
  const [commandOpen, setCommandOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const isDesktop = useSyncExternalStore(
    subscribeDesktop,
    getDesktopSnapshot,
    getDesktopServerSnapshot
  );

  const routeTheme = getRouteTheme(pathname);
  const palette =
    surfaceMode === "light" ? routeTheme.light : routeTheme.dark;

  const show3D = !professorMode && !prefersReduced && isDesktop;

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleToggleMode = useCallback(() => {
    setProfessorMode((prev) => {
      const next = !prev;
      showToast(
        next
          ? "Professor Mode Enabled — Distraction-Free CV"
          : "Showcase Mode Enabled — 3D & Interactive View"
      );
      return next;
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [showToast]);

  const handleToggleSurface = useCallback(() => {
    setSurfaceMode((prev) => {
      const next = prev === "light" ? "dark" : "light";
      showToast(
        next === "light"
          ? "Switched to Editorial Light Canvas"
          : "Switched to Deep Cyber Canvas"
      );
      return next;
    });
  }, [showToast]);

  const cssVars = {
    "--page-bg": palette.bg,
    "--accent-1": palette.primary,
    "--accent-2": palette.secondary,
    "--wash-1": palette.wash1,
    "--wash-2": palette.wash2,
  } as React.CSSProperties;

  return (
    <AppContext.Provider
      value={{
        professorMode,
        surfaceMode,
        showToast,
        openCommandPalette: () => setCommandOpen(true),
      }}
    >
      <div
        data-surface={surfaceMode}
        style={cssVars}
        className="canvas-shell relative min-h-screen overflow-x-hidden"
      >
        <Preloader />

        {/* Per-Page Soft Atmospheric Wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-700"
          style={{
            background: `radial-gradient(60% 45% at 15% 15%, var(--wash-1) 0%, transparent 70%), radial-gradient(55% 45% at 85% 80%, var(--wash-2) 0%, transparent 70%)`,
          }}
        />

        {/* Subtle Architectural Grid */}
        <div
          aria-hidden="true"
          className="bg-grid-pattern pointer-events-none fixed inset-0 z-0 opacity-60"
        />

        {/* 3D Geodesic Wireframe Sphere & Drifting Starfield */}
        {show3D && (
          <Starfield3D
            primaryColor={palette.primary}
            secondaryColor={palette.secondary}
            isLight={surfaceMode === "light"}
          />
        )}

        <CustomCursor disabled={professorMode} />

        <Navbar
          professorMode={professorMode}
          surfaceMode={surfaceMode}
          onToggleMode={handleToggleMode}
          onToggleSurface={handleToggleSurface}
          onOpenCommandPalette={() => setCommandOpen(true)}
        />

        <CommandPalette
          open={commandOpen}
          onClose={() => setCommandOpen(false)}
          professorMode={professorMode}
          onToggleMode={handleToggleMode}
          onToast={showToast}
        />

        {professorMode ? (
          <ProfessorView
            onSwitchToShowcase={handleToggleMode}
            onToast={showToast}
          />
        ) : (
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={pathname}
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 min-h-screen"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        )}

        {/* Bottom-Left Active Route Palette Indicator */}
        {!professorMode && (
          <div
            style={{
              backgroundColor: "var(--card-inner)",
              borderColor: "var(--card-border)",
              color: "var(--text-muted)",
            }}
            className="fixed bottom-5 left-5 z-40 hidden items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[10px] shadow-md backdrop-blur-xl lg:flex"
          >
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{
                background:
                  "linear-gradient(135deg, var(--accent-1), var(--accent-2))",
              }}
            />
            <span className="font-semibold" style={{ color: "var(--text-main)" }}>
              {routeTheme.label}
            </span>
            <span>•</span>
            <span>{routeTheme.vibe}</span>
          </div>
        )}

        {/* Real Floating WhatsApp Quick-Chat Widget */}
        <WhatsAppWidget />

        {/* Toast Notification */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.18 }}
              role="status"
              aria-live="polite"
              style={{
                backgroundColor: "var(--card-inner)",
                borderColor: "var(--card-border)",
                color: "var(--text-main)",
              }}
              className="fixed bottom-22 right-5 z-[110] flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-medium shadow-xl backdrop-blur-xl"
            >
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              <span>{toast}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AppContext.Provider>
  );
}

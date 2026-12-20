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
import { CommandPalette } from "./CommandPalette";
import { CustomCursor } from "./CustomCursor";
import { Navbar } from "./Navbar";
import { Preloader } from "./Preloader";
import { ProfessorView } from "./ProfessorView";

const Starfield3D = dynamic(() => import("./Starfield3D"), {
  ssr: false,
  loading: () => null,
});

interface AppContextValue {
  professorMode: boolean;
  showToast: (msg: string) => void;
  openCommandPalette: () => void;
}

const AppContext = createContext<AppContextValue>({
  professorMode: false,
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
  const [commandOpen, setCommandOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const isDesktop = useSyncExternalStore(
    subscribeDesktop,
    getDesktopSnapshot,
    getDesktopServerSnapshot
  );
  const show3D = !professorMode && !prefersReduced && isDesktop;

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(t);
  }, [toast]);

  // Global Cmd+K / Ctrl+K shortcut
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

  return (
    <AppContext.Provider
      value={{
        professorMode,
        showToast,
        openCommandPalette: () => setCommandOpen(true),
      }}
    >
      <div className="void-obsidian-bg relative min-h-screen overflow-x-hidden">
        <Preloader />

        {/* Subtle cyber grid */}
        <div
          aria-hidden="true"
          className="bg-grid-pattern pointer-events-none fixed inset-0 z-0 opacity-45"
        />

        {/* Lazy-loaded Three.js Starfield & 3D Wireframe Core */}
        {show3D && <Starfield3D />}

        <CustomCursor disabled={professorMode} />

        <Navbar
          professorMode={professorMode}
          onToggleMode={handleToggleMode}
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
              className="fixed bottom-5 right-5 z-[110] flex items-center gap-2 rounded-xl border border-emerald-400/35 bg-[#0B0E16]/95 px-4 py-2.5 text-xs font-medium text-[#F8FAFC] shadow-[0_12px_36px_rgba(0,0,0,0.6)] backdrop-blur-xl"
            >
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              <span>{toast}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AppContext.Provider>
  );
}

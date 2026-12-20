"use client";

import { useCallback, useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import Lenis from "lenis";
import { CheckCircle2 } from "lucide-react";
import {
  SECTION_ORDER,
  SECTION_THEMES,
  type SectionId,
} from "@/data/themes";
import { AboutResearch } from "./AboutResearch";
import { BentoProjects } from "./BentoProjects";
import { Certifications } from "./Certifications";
import { CommandPalette } from "./CommandPalette";
import { ContactFooter } from "./ContactFooter";
import { CustomCursor } from "./CustomCursor";
import { HeroSection } from "./HeroSection";
import { Navbar } from "./Navbar";
import { ProfessorView } from "./ProfessorView";
import { SkillsMarquee } from "./SkillsMarquee";
import { Timeline } from "./Timeline";

export function PortfolioApp() {
  const prefersReduced = useReducedMotion();
  const [professorMode, setProfessorMode] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<SectionId>("top");

  const { scrollYProgress } = useScroll();
  const progressScaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  const activeTheme = SECTION_THEMES[activeSection];

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(t);
  }, [toast]);

  // Lenis smooth inertia scroll (Showcase Mode, non-reduced-motion)
  useEffect(() => {
    if (professorMode || prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [professorMode, prefersReduced]);

  // Scroll-driven section detection for smooth color-theme morphing
  useEffect(() => {
    if (professorMode) return;

    const detectActiveSection = () => {
      const viewportMid = window.innerHeight * 0.42;
      let current: SectionId = "top";

      for (const id of SECTION_ORDER) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportMid) {
          current = id;
        }
      }

      // Snap to contact if near bottom of document
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80
      ) {
        current = "contact";
      }

      setActiveSection((prev) => (prev === current ? prev : current));
    };

    detectActiveSection();
    window.addEventListener("scroll", detectActiveSection, { passive: true });
    window.addEventListener("resize", detectActiveSection, { passive: true });

    return () => {
      window.removeEventListener("scroll", detectActiveSection);
      window.removeEventListener("resize", detectActiveSection);
    };
  }, [professorMode]);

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
          ? "Switched to Professor / Academic CV Mode"
          : "Switched to Showcase 3D Mode"
      );
      return next;
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [showToast]);

  const themeVars = {
    "--theme-bg": professorMode ? "#06070a" : activeTheme.bg,
    "--theme-primary": professorMode ? "#6366f1" : activeTheme.primary,
    "--theme-secondary": professorMode ? "#22d3ee" : activeTheme.secondary,
    "--theme-glow-1": professorMode
      ? "rgba(99, 102, 241, 0.14)"
      : activeTheme.glowOne,
    "--theme-glow-2": professorMode
      ? "rgba(34, 211, 238, 0.10)"
      : activeTheme.glowTwo,
    "--theme-spotlight": professorMode
      ? "rgba(99, 102, 241, 0.22)"
      : activeTheme.spotlight,
  } as React.CSSProperties;

  return (
    <div
      style={themeVars}
      className="theme-canvas relative min-h-screen overflow-x-hidden"
    >
      {/* Top Scroll-Linked Section Color Progress Bar */}
      {!professorMode && (
        <motion.div
          aria-hidden="true"
          style={{
            scaleX: progressScaleX,
            transformOrigin: "left",
            backgroundImage:
              "linear-gradient(90deg, var(--theme-primary), var(--theme-secondary))",
          }}
          className="fixed inset-x-0 top-0 z-[70] h-[2.5px] transition-colors duration-700"
        />
      )}

      {/* Morphing Ambient Color Orbs (GPU-composited) */}
      {!professorMode && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 overflow-hidden"
        >
          <div
            style={{
              background: `radial-gradient(circle at center, ${activeTheme.glowOne} 0%, transparent 68%)`,
              transform: activeTheme.orbOnePos,
            }}
            className="absolute -left-[18%] -top-[18%] h-[78vh] w-[78vw] rounded-full blur-3xl transition-[background,transform] duration-1000 ease-out"
          />
          <div
            style={{
              background: `radial-gradient(circle at center, ${activeTheme.glowTwo} 0%, transparent 70%)`,
              transform: activeTheme.orbTwoPos,
            }}
            className="absolute -bottom-[20%] -right-[16%] h-[74vh] w-[74vw] rounded-full blur-3xl transition-[background,transform] duration-1000 ease-out"
          />
        </div>
      )}

      {/* Subtle architectural grid overlay */}
      <div
        aria-hidden="true"
        className="bg-grid-pattern pointer-events-none fixed inset-0 opacity-40"
      />

      <CustomCursor disabled={professorMode} />

      <Navbar
        professorMode={professorMode}
        activeSection={activeSection}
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
        <main className="relative z-10">
          <HeroSection
            professorMode={professorMode}
            onOpenCommandPalette={() => setCommandOpen(true)}
          />
          <AboutResearch professorMode={professorMode} />
          <BentoProjects professorMode={professorMode} />
          <Timeline professorMode={professorMode} />
          <Certifications professorMode={professorMode} />
          <SkillsMarquee professorMode={professorMode} />
          <ContactFooter professorMode={professorMode} onToast={showToast} />
        </main>
      )}

      {/* Floating Bottom-Left Section Palette Pill (Desktop) */}
      {!professorMode && (
        <div className="fixed bottom-5 left-5 z-40 hidden items-center gap-2.5 rounded-full border border-white/[0.1] bg-[#0B0C14]/80 px-3 py-1.5 backdrop-blur-xl lg:flex">
          <span
            className="h-2.5 w-2.5 rounded-full transition-colors duration-700"
            style={{
              backgroundColor: activeTheme.primary,
              boxShadow: `0 0 12px ${activeTheme.primary}`,
            }}
          />
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#CBD5E1]">
            {activeTheme.shortLabel}
          </span>
          <span className="h-3 w-px bg-white/15" />
          <div className="flex items-center gap-1.5">
            {SECTION_ORDER.map((id) => {
              const t = SECTION_THEMES[id];
              const isCurrent = id === activeSection;
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  aria-label={`Jump to ${t.shortLabel}`}
                  title={`${t.shortLabel} — ${t.vibeName}`}
                  className="group relative flex h-3 w-3 items-center justify-center"
                >
                  <span
                    className={`rounded-full transition-all duration-300 ${
                      isCurrent ? "h-2.5 w-2.5 scale-110" : "h-1.5 w-1.5 opacity-45 group-hover:opacity-90"
                    }`}
                    style={{ backgroundColor: t.primary }}
                  />
                </a>
              );
            })}
          </div>
        </div>
      )}

      {/* Animated Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-5 right-5 z-[110] flex items-center gap-2 rounded-xl border border-emerald-400/35 bg-[#0B0E14]/95 px-4 py-2.5 text-xs font-medium text-[#F8FAFC] shadow-[0_12px_36px_rgba(0,0,0,0.6)] backdrop-blur-xl"
          >
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Lenis from "lenis";
import { CheckCircle2 } from "lucide-react";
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

  return (
    <div className="ambient-obsidian-bg relative min-h-screen overflow-x-hidden">
      {/* Subtle architectural grid overlay */}
      <div
        aria-hidden="true"
        className="bg-grid-pattern pointer-events-none fixed inset-0 opacity-45"
      />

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

"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Command,
  Download,
  GraduationCap,
  Menu,
  Sparkles,
  X,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { type SectionId } from "@/data/themes";
import { Magnetic } from "./MagneticButton";

interface NavbarProps {
  professorMode: boolean;
  activeSection: SectionId;
  onToggleMode: () => void;
  onOpenCommandPalette: () => void;
}

const NAV_LINKS: { label: string; href: string; id: SectionId }[] = [
  { label: "About", href: "#about", id: "about" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Experience", href: "#timeline", id: "timeline" },
  { label: "Certifications", href: "#certifications", id: "certifications" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export function Navbar({
  professorMode,
  activeSection,
  onToggleMode,
  onOpenCommandPalette,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-2xl border border-white/[0.08] bg-[rgba(15,18,25,0.78)] px-3 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:px-5"
      >
        {/* Monogram with live section color dot */}
        <a
          href="#top"
          className="flex items-center gap-2.5 rounded-xl px-1.5 py-1 text-sm font-semibold tracking-tight text-[#F8FAFC] transition hover:opacity-90"
        >
          <span
            className="relative flex h-8 w-8 items-center justify-center rounded-lg border font-mono text-xs font-bold text-white transition-colors duration-700"
            style={{
              borderColor: "var(--theme-primary)",
              background:
                "linear-gradient(135deg, var(--theme-glow-1), var(--theme-glow-2))",
            }}
          >
            AR
          </span>
          <span className="hidden font-display text-sm font-bold tracking-wide sm:inline">
            Abdul Rafay
          </span>
        </a>

        {/* Desktop Links with live section highlight */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = !professorMode && activeSection === link.id;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? "text-white"
                      : "text-[#94A3B8] hover:bg-white/[0.05] hover:text-[#F8FAFC]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-lg border border-white/15"
                      style={{
                        background:
                          "linear-gradient(135deg, var(--theme-glow-1), var(--theme-glow-2))",
                      }}
                    />
                  )}
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          {/* Showcase vs Professor Mode Toggle */}
          <button
            type="button"
            onClick={onToggleMode}
            aria-pressed={professorMode}
            title="Switch between Showcase 3D Mode and distraction-free Academic Professor Mode"
            className="relative flex items-center rounded-xl border border-white/[0.1] bg-black/40 p-1 text-[11px] font-medium transition hover:border-white/[0.2]"
          >
            <span
              className={`relative z-10 flex items-center gap-1 rounded-lg px-2.5 py-1 transition-colors ${
                !professorMode ? "text-white" : "text-[#94A3B8]"
              }`}
            >
              {!professorMode && (
                <motion.span
                  layoutId="mode-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-lg bg-indigo-500/30 ring-1 ring-indigo-400/50"
                />
              )}
              <Sparkles className="h-3 w-3 text-cyan-300" />
              <span className="hidden sm:inline">Showcase</span>
            </span>
            <span
              className={`relative z-10 flex items-center gap-1 rounded-lg px-2.5 py-1 transition-colors ${
                professorMode ? "text-white" : "text-[#94A3B8]"
              }`}
            >
              {professorMode && (
                <motion.span
                  layoutId="mode-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-lg bg-emerald-500/25 ring-1 ring-emerald-400/50"
                />
              )}
              <GraduationCap className="h-3 w-3 text-emerald-300" />
              <span className="hidden sm:inline">Professor</span>
            </span>
          </button>

          {/* Command Palette Trigger */}
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open command palette"
            className="hidden items-center gap-1.5 rounded-xl border border-white/[0.08] bg-white/[0.03] px-2.5 py-1.5 font-mono text-[11px] text-[#94A3B8] transition hover:border-cyan-400/40 hover:text-[#F8FAFC] sm:flex"
          >
            <Command className="h-3 w-3 text-cyan-300" />
            <span>K</span>
          </button>

          {/* Download CV */}
          <Magnetic disabled={professorMode}>
            <a
              href={PROFILE.contact.cvPath}
              download="Abdul_Rafay_CV.pdf"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 px-3 py-1.5 text-xs font-semibold text-[#F8FAFC] shadow-[0_0_24px_rgba(139,92,246,0.25)] transition hover:brightness-110"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, var(--theme-glow-1), var(--theme-glow-2))",
              }}
            >
              <Download className="h-3.5 w-3.5 text-white" />
              <span>Download CV</span>
            </a>
          </Magnetic>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] text-[#94A3B8] transition hover:text-white lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="mx-auto mt-2 max-w-6xl rounded-2xl border border-white/[0.08] bg-[rgba(15,18,25,0.94)] p-4 backdrop-blur-xl lg:hidden"
          >
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl border border-white/[0.05] bg-white/[0.02] px-3 py-2 text-xs font-medium text-[#CBD5E1] transition hover:border-indigo-400/40 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCommandPalette();
              }}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-500/10 py-2 font-mono text-xs text-cyan-200"
            >
              <Command className="h-3.5 w-3.5" />
              Open Command Palette (Ctrl+K)
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

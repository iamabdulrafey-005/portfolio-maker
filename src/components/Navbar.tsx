"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Command,
  Gamepad2,
  GraduationCap,
  Mail,
  Menu,
  Sparkles,
  X,
} from "lucide-react";
import { Magnetic } from "./MagneticButton";

interface NavbarProps {
  professorMode: boolean;
  onToggleMode: () => void;
  onOpenCommandPalette: () => void;
}

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
  { label: "Experience", href: "/experience" },
  { label: "Education", href: "/education" },
  { label: "Arcade", href: "/arcade", isArcade: true },
  { label: "Contact", href: "/contact" },
];

export function Navbar({
  professorMode,
  onToggleMode,
  onOpenCommandPalette,
}: NavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between gap-2 rounded-2xl border border-white/[0.08] bg-[rgba(13,16,24,0.82)] px-3 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:px-4"
      >
        {/* Brand Monogram */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 rounded-xl px-1.5 py-1 text-sm font-semibold tracking-tight text-[#F8FAFC] transition hover:text-cyan-300"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-indigo-400/35 bg-gradient-to-br from-indigo-500/25 to-cyan-500/20 font-mono text-xs font-bold text-cyan-200">
            AR
          </span>
          <span className="hidden font-display text-sm font-bold tracking-wide xl:inline">
            Abdul Rafay
          </span>
        </Link>

        {/* Desktop Multi-Page Navigation */}
        <ul className="hidden items-center gap-0.5 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = !professorMode && pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`relative inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "text-white"
                      : item.isArcade
                      ? "text-cyan-300 hover:bg-cyan-500/10"
                      : "text-[#94A3B8] hover:bg-white/[0.05] hover:text-[#F8FAFC]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-lg bg-gradient-to-r from-indigo-500/30 to-cyan-500/25 ring-1 ring-cyan-400/40"
                    />
                  )}
                  {item.isArcade && <Gamepad2 className="h-3.5 w-3.5" />}
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          {/* Professor Mode Toggle */}
          <button
            type="button"
            onClick={onToggleMode}
            aria-pressed={professorMode}
            title="Toggle distraction-free Academic Professor CV Mode"
            className="relative flex items-center rounded-xl border border-white/[0.1] bg-black/40 p-1 text-[11px] font-medium transition hover:border-white/[0.2]"
          >
            <span
              className={`relative z-10 flex items-center gap-1 rounded-lg px-2 py-1 transition-colors ${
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
              className={`relative z-10 flex items-center gap-1 rounded-lg px-2 py-1 transition-colors ${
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

          {/* Cmd+K Quick Launcher */}
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open quick command palette"
            className="hidden items-center gap-1 rounded-xl border border-white/[0.08] bg-white/[0.03] px-2.5 py-1.5 font-mono text-[11px] text-[#94A3B8] transition hover:border-cyan-400/40 hover:text-[#F8FAFC] sm:flex"
          >
            <Command className="h-3 w-3 text-cyan-300" />
            <span>K</span>
          </button>

          {/* Contact Me CTA */}
          <Magnetic disabled={professorMode}>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-3 py-1.5 text-xs font-semibold text-white shadow-[0_0_22px_rgba(99,102,241,0.3)] transition hover:brightness-110"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Contact Me</span>
            </Link>
          </Magnetic>

          {/* Mobile Drawer Trigger */}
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

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="mx-auto mt-2 max-w-7xl rounded-2xl border border-white/[0.08] bg-[rgba(13,16,24,0.96)] p-4 backdrop-blur-xl lg:hidden"
          >
            <div className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition ${
                      active
                        ? "border-cyan-400/50 bg-cyan-500/15 text-white"
                        : "border-white/[0.06] bg-white/[0.02] text-[#CBD5E1] hover:border-indigo-400/40 hover:text-white"
                    }`}
                  >
                    {item.isArcade && (
                      <Gamepad2 className="h-3.5 w-3.5 text-cyan-300" />
                    )}
                    <span>{item.label}</span>
                  </Link>
                );
              })}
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
              Quick Launcher (Ctrl+K)
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

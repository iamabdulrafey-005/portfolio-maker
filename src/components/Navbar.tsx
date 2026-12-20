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
  Moon,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { type SurfaceMode } from "./AppShell";
import { Magnetic } from "./MagneticButton";

interface NavbarProps {
  professorMode: boolean;
  surfaceMode: SurfaceMode;
  onToggleMode: () => void;
  onToggleSurface: () => void;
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
  surfaceMode,
  onToggleMode,
  onToggleSurface,
  onOpenCommandPalette,
}: NavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        aria-label="Primary Navigation"
        style={{
          backgroundColor: "var(--nav-bg)",
          borderColor: "var(--card-border)",
        }}
        className="mx-auto flex max-w-7xl items-center justify-between gap-2 rounded-2xl border px-3 py-2.5 shadow-lg backdrop-blur-xl sm:px-4"
      >
        {/* Brand Monogram */}
        <Link
          href="/"
          style={{ color: "var(--text-main)" }}
          className="flex shrink-0 items-center gap-2 rounded-xl px-1.5 py-1 text-sm font-semibold tracking-tight transition hover:opacity-85"
        >
          <span
            style={{
              background:
                "linear-gradient(135deg, var(--accent-1), var(--accent-2))",
            }}
            className="flex h-8 w-8 items-center justify-center rounded-lg font-mono text-xs font-bold text-white shadow-sm"
          >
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
                  style={{
                    color: active
                      ? "#FFFFFF"
                      : item.isArcade
                      ? "var(--accent-1)"
                      : "var(--text-muted)",
                  }}
                  className="relative inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-opacity hover:opacity-90"
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      style={{
                        background:
                          "linear-gradient(135deg, var(--accent-1), var(--accent-2))",
                      }}
                      className="absolute inset-0 -z-10 rounded-lg shadow-sm"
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
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Light Canvas / Dark Mode Toggle */}
          <button
            type="button"
            onClick={onToggleSurface}
            aria-label="Toggle light or dark canvas"
            title={
              surfaceMode === "light"
                ? "Switch to Cyber Dark Canvas"
                : "Switch to Light Editorial Canvas"
            }
            style={{
              backgroundColor: "var(--pill-bg)",
              borderColor: "var(--card-border)",
              color: "var(--text-main)",
            }}
            className="flex h-8 w-8 items-center justify-center rounded-xl border transition hover:opacity-80"
          >
            {surfaceMode === "light" ? (
              <Moon className="h-3.5 w-3.5" />
            ) : (
              <Sun className="h-3.5 w-3.5 text-amber-300" />
            )}
          </button>

          {/* Professor Mode Toggle */}
          <button
            type="button"
            onClick={onToggleMode}
            aria-pressed={professorMode}
            title="Toggle distraction-free Academic Professor CV Mode"
            style={{
              backgroundColor: "var(--pill-bg)",
              borderColor: "var(--card-border)",
            }}
            className="relative flex items-center rounded-xl border p-1 text-[11px] font-medium transition"
          >
            <span
              style={{
                color: !professorMode ? "#FFFFFF" : "var(--text-muted)",
              }}
              className="relative z-10 flex items-center gap-1 rounded-lg px-2 py-1 transition-colors"
            >
              {!professorMode && (
                <motion.span
                  layoutId="mode-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  style={{ backgroundColor: "var(--accent-1)" }}
                  className="absolute inset-0 -z-10 rounded-lg"
                />
              )}
              <Sparkles className="h-3 w-3" />
              <span className="hidden sm:inline">Showcase</span>
            </span>
            <span
              style={{
                color: professorMode ? "#FFFFFF" : "var(--text-muted)",
              }}
              className="relative z-10 flex items-center gap-1 rounded-lg px-2 py-1 transition-colors"
            >
              {professorMode && (
                <motion.span
                  layoutId="mode-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-lg bg-emerald-600"
                />
              )}
              <GraduationCap className="h-3 w-3" />
              <span className="hidden sm:inline">Professor</span>
            </span>
          </button>

          {/* Cmd+K Quick Launcher */}
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open quick command palette"
            style={{
              backgroundColor: "var(--pill-bg)",
              borderColor: "var(--card-border)",
              color: "var(--text-muted)",
            }}
            className="hidden items-center gap-1 rounded-xl border px-2.5 py-1.5 font-mono text-[11px] transition hover:opacity-85 sm:flex"
          >
            <Command className="h-3 w-3" style={{ color: "var(--accent-1)" }} />
            <span>K</span>
          </button>

          {/* Contact Me CTA */}
          <Magnetic disabled={professorMode}>
            <Link
              href="/contact"
              style={{
                background:
                  "linear-gradient(135deg, var(--accent-1), var(--accent-2))",
              }}
              className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold text-white shadow-md transition hover:brightness-110"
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
            style={{
              borderColor: "var(--card-border)",
              color: "var(--text-main)",
            }}
            className="flex h-8 w-8 items-center justify-center rounded-lg border lg:hidden"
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
            style={{
              backgroundColor: "var(--card-inner)",
              borderColor: "var(--card-border)",
            }}
            className="mx-auto mt-2 max-w-7xl rounded-2xl border p-4 shadow-xl backdrop-blur-xl lg:hidden"
          >
            <div className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    style={{
                      background: active
                        ? "linear-gradient(135deg, var(--accent-1), var(--accent-2))"
                        : "var(--pill-bg)",
                      borderColor: "var(--card-border)",
                      color: active ? "#FFFFFF" : "var(--text-main)",
                    }}
                    className="flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium"
                  >
                    {item.isArcade && <Gamepad2 className="h-3.5 w-3.5" />}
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
              style={{
                borderColor: "var(--card-border)",
                color: "var(--accent-1)",
              }}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border py-2 font-mono text-xs font-semibold"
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

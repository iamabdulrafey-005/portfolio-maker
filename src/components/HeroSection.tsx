"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownRight,
  Command,
  FileText,
  MapPin,
  Sparkles,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { Magnetic } from "./MagneticButton";

const HeroWebGL = dynamic(() => import("./HeroWebGL"), {
  ssr: false,
  loading: () => null,
});

interface HeroSectionProps {
  professorMode: boolean;
  onOpenCommandPalette: () => void;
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

export function HeroSection({
  professorMode,
  onOpenCommandPalette,
}: HeroSectionProps) {
  const prefersReduced = useReducedMotion();
  const [lahoreTime, setLahoreTime] = useState<string>("");
  const isDesktop = useSyncExternalStore(
    subscribeDesktop,
    getDesktopSnapshot,
    getDesktopServerSnapshot
  );
  const enable3D = !professorMode && !prefersReduced && isDesktop;

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Karachi",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date());
        setLahoreTime(`${formatted} PKT`);
      } catch {
        setLahoreTime("PKT (UTC+5)");
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const firstName = "ABDUL";
  const lastName = "RAFAY";

  return (
    <section
      id="top"
      className="relative flex min-h-[92vh] items-center overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      {/* Instant CSS Aurora Fallback (Guarantees <1s FCP) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(52% 45% at 72% 42%, rgba(139, 92, 246, 0.20) 0%, rgba(244, 63, 94, 0.12) 45%, transparent 76%)",
        }}
      />

      {/* Lazy-Loaded WebGL Neural Particle & Iridescent Wireframe Canvas */}
      {enable3D && <HeroWebGL />}

      {/* Subtle Bottom Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[var(--theme-bg)] to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          {/* Live Telemetry & Availability Pill */}
          <motion.div
            initial={prefersReduced || professorMode ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-white/[0.1] bg-[rgba(15,18,25,0.8)] px-3.5 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            <span className="text-xs font-medium text-[#E2E8F0]">
              {PROFILE.availabilityShort}
            </span>
            <span className="hidden h-3 w-px bg-white/15 sm:inline-block" />
            <span
              suppressHydrationWarning
              className="inline-flex items-center gap-1 font-mono text-[11px] text-cyan-300"
            >
              <MapPin className="h-3 w-3" />
              Lahore{lahoreTime ? ` • ${lahoreTime}` : ""}
            </span>
          </motion.div>

          {/* Kinetic Masked Character Reveal */}
          <h1 className="font-display text-5xl font-extrabold leading-[0.94] tracking-tight text-[#F8FAFC] sm:text-7xl lg:text-[5.5rem]">
            <span className="sr-only">{PROFILE.name}</span>
            <span aria-hidden="true" className="block overflow-hidden">
              {firstName.split("").map((char, idx) => (
                <motion.span
                  key={`f-${idx}`}
                  initial={
                    prefersReduced || professorMode
                      ? false
                      : { y: "105%", opacity: 0 }
                  }
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.42,
                    delay: idx * 0.035,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              ))}
            </span>
            <span
              aria-hidden="true"
              className="mt-1 block overflow-hidden bg-gradient-to-r from-[#F8FAFC] via-violet-200 to-rose-300 bg-clip-text text-transparent"
            >
              {lastName.split("").map((char, idx) => (
                <motion.span
                  key={`l-${idx}`}
                  initial={
                    prefersReduced || professorMode
                      ? false
                      : { y: "105%", opacity: 0 }
                  }
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.42,
                    delay: 0.16 + idx * 0.035,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              ))}
            </span>
          </h1>

          {/* Academic & Engineering Role Subtitle */}
          <motion.p
            initial={prefersReduced || professorMode ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.25 }}
            className="mt-5 font-mono text-xs uppercase tracking-[0.18em] sm:text-sm"
            style={{ color: "var(--theme-primary)" }}
          >
            {PROFILE.headlineRole}
          </motion.p>

          <motion.p
            initial={prefersReduced || professorMode ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.32 }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-lg"
          >
            Architecting{" "}
            <span className="font-medium text-[#F8FAFC]">
              high-concurrency backend systems
            </span>
            , transaction-safe databases, and{" "}
            <span className="font-medium text-[#F8FAFC]">
              sub-second full-stack web platforms
            </span>{" "}
            at Qarshi University, Lahore — preparing for 2027 international
            undergraduate research & software engineering roles.
          </motion.p>

          {/* Dual Magnetic CTAs */}
          <motion.div
            initial={prefersReduced || professorMode ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <Magnetic disabled={professorMode}>
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-[0_0_34px_rgba(139,92,246,0.38)] transition hover:brightness-110"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, var(--theme-primary), var(--theme-secondary))",
                }}
              >
                <Sparkles className="h-4 w-4" />
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </Magnetic>

            <Magnetic disabled={professorMode}>
              <a
                href={PROFILE.contact.cvPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-[rgba(15,18,25,0.75)] px-5 py-3 text-sm font-semibold text-[#F8FAFC] backdrop-blur-md transition hover:border-cyan-400/50 hover:bg-white/[0.06]"
              >
                <FileText className="h-4 w-4 text-cyan-300" />
                <span>View Academic CV</span>
              </a>
            </Magnetic>

            <button
              type="button"
              onClick={onOpenCommandPalette}
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 font-mono text-xs text-[#94A3B8] transition hover:border-indigo-400/40 hover:text-[#F8FAFC]"
            >
              <Command className="h-3.5 w-3.5 text-indigo-300" />
              <span>Quick Actions</span>
            </button>
          </motion.div>

          {/* Academic Quick-Scan Strip */}
          <motion.div
            initial={prefersReduced || professorMode ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.48 }}
            className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4"
          >
            {PROFILE.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-white/[0.08] bg-[rgba(15,18,25,0.65)] px-4 py-3 backdrop-blur-md"
              >
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#94A3B8]">
                  {m.label}
                </p>
                <p className="mt-1 font-display text-base font-bold text-[#F8FAFC] sm:text-lg">
                  {m.value}
                </p>
                <p className="font-mono text-[11px] text-cyan-300/80">{m.sub}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

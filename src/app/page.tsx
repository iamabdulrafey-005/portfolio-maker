"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Gamepad2,
  Layers,
  Sparkles,
} from "lucide-react";
import { usePortfolioApp } from "@/components/AppShell";
import { HeroPortrait } from "@/components/HeroPortrait";
import { Magnetic } from "@/components/MagneticButton";
import { ScrambleText } from "@/components/ScrambleText";
import { SpotlightCard } from "@/components/SpotlightCard";
import { TypewriterRole } from "@/components/TypewriterRole";
import {
  MARQUEE_ROW_ONE,
  MARQUEE_ROW_TWO,
  PROFILE,
} from "@/data/portfolio";

const ROUTE_HIGHLIGHTS = [
  {
    code: "01 / ABOUT",
    title: "Profile, Milestones & CS Shell",
    desc: "Qarshi University BSCS trajectory, academic statement, and interactive terminal.",
    href: "/about",
  },
  {
    code: "02 / PROJECTS",
    title: "SurgeTicket Lab & CS Builds",
    desc: "Simulate 5,000 concurrent users locking 24 seats with zero double-bookings.",
    href: "/projects",
  },
  {
    code: "06 / ARCADE",
    title: "Playable CS Mini-Games",
    desc: "Defend server nodes in SurgeLock Defense or play Cyber-Hangman: CS Edition.",
    href: "/arcade",
  },
];

export default function HomePage() {
  const { professorMode } = usePortfolioApp();
  const prefersReduced = useReducedMotion();

  return (
    <main className="relative pt-24 pb-20 sm:pt-28">
      {/* Split Hero Section */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-14">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Status, Scramble Headline, Typewriter, CTAs, 4 Stats */}
          <div className="lg:col-span-7">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1.5 backdrop-blur-md"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              <span className="text-xs font-medium text-emerald-100">
                {PROFILE.availabilityBadge}
              </span>
            </motion.div>

            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.06] tracking-tight text-[#F8FAFC] sm:text-6xl lg:text-[4.25rem]">
              Hi, I&apos;m{" "}
              <ScrambleText
                text={PROFILE.name}
                className="bg-gradient-to-r from-indigo-400 via-cyan-300 to-emerald-300 bg-clip-text text-transparent"
              />
            </h1>

            <div className="mt-4 flex min-h-[28px] items-center gap-2">
              <span className="font-mono text-xs text-[#64748B]">&gt;_</span>
              <TypewriterRole roles={PROFILE.typewriterRoles} />
            </div>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#94A3B8] sm:text-base">
              5th-semester BSCS student at Qarshi University, Lahore — building
              high-concurrency backends, ACID-safe database architectures, and
              production Next.js systems for 2027 international research &amp; SWE
              teams.
            </p>

            {/* Primary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Magnetic disabled={professorMode}>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_0_28px_rgba(99,102,241,0.35)] transition hover:brightness-110"
                >
                  <Layers className="h-4 w-4" />
                  <span>Explore Projects</span>
                </Link>
              </Magnetic>

              <Magnetic disabled={professorMode}>
                <Link
                  href="/arcade"
                  className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-5 py-3 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-500/25"
                >
                  <Gamepad2 className="h-4 w-4 text-cyan-300" />
                  <span>Play CS Arcade</span>
                </Link>
              </Magnetic>

              <Magnetic disabled={professorMode}>
                <a
                  href={PROFILE.contact.cvPath}
                  download="Abdul_Rafay_CV.pdf"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-[rgba(13,16,24,0.78)] px-5 py-3 text-sm font-semibold text-[#F8FAFC] backdrop-blur-md transition hover:border-indigo-400/50 hover:bg-white/[0.06]"
                >
                  <Download className="h-4 w-4 text-indigo-300" />
                  <span>Download CV</span>
                </a>
              </Magnetic>
            </div>

            {/* 4 Compact Animated Stat Cards */}
            <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {PROFILE.heroStats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.1 + idx * 0.06 }}
                  className="rounded-xl border border-white/[0.08] bg-[rgba(13,16,24,0.78)] px-4 py-3 backdrop-blur-md"
                >
                  <p className="font-display text-xl font-bold text-[#F8FAFC]">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-cyan-300/90">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Cyber-Framed Portrait + 4 Orbiting Tech Pills */}
          <div className="lg:col-span-5">
            <HeroPortrait professorMode={professorMode} />
          </div>
        </div>
      </section>

      {/* Kinetic Dual-Row Tech Stack Marquee */}
      <section aria-label="Technology Stack" className="my-10 overflow-hidden">
        <div className="marquee-container relative space-y-3">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#05060a] to-transparent sm:w-28"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#05060a] to-transparent sm:w-28"
          />

          <div className="flex w-max animate-marquee-left gap-3">
            {[...MARQUEE_ROW_ONE, ...MARQUEE_ROW_ONE].map((item, idx) => (
              <span
                key={`m1-${idx}`}
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-[rgba(13,16,24,0.78)] px-4 py-2 font-mono text-xs text-[#E2E8F0]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
                {item}
              </span>
            ))}
          </div>

          <div className="flex w-max animate-marquee-right gap-3">
            {[...MARQUEE_ROW_TWO, ...MARQUEE_ROW_TWO].map((item, idx) => (
              <span
                key={`m2-${idx}`}
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-[rgba(13,16,24,0.78)] px-4 py-2 font-mono text-xs text-[#CBD5E1]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Explore Multi-Page Cards */}
      <section className="mx-auto mt-12 max-w-7xl px-4 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
            <Sparkles className="mr-1.5 inline h-3.5 w-3.5" />
            Explore Portfolio Modules
          </p>
          <Link
            href="/education"
            className="font-mono text-xs text-[#94A3B8] transition hover:text-cyan-300"
          >
            View Education &amp; Google Certs →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {ROUTE_HIGHLIGHTS.map((card) => (
            <Link key={card.href} href={card.href} className="block h-full">
              <SpotlightCard
                enableTilt={!professorMode}
                className="h-full transition-colors"
              >
                <div className="flex h-full flex-col justify-between p-6">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-widest text-cyan-300">
                      {card.code}
                    </p>
                    <h2 className="mt-2 font-display text-xl font-bold text-[#F8FAFC]">
                      {card.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                      {card.desc}
                    </p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-indigo-300">
                    <span>Open Module</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </SpotlightCard>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

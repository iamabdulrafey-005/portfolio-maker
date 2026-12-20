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
          {/* Left Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              style={{
                backgroundColor: "var(--card-inner)",
                borderColor: "var(--card-border)",
                color: "var(--text-main)",
              }}
              className="inline-flex items-center gap-2.5 rounded-full border px-3.5 py-1.5 shadow-sm backdrop-blur-md"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              <span className="text-xs font-semibold">
                {PROFILE.availabilityBadge}
              </span>
            </motion.div>

            <h1
              style={{ color: "var(--text-main)" }}
              className="mt-6 font-display text-4xl font-bold leading-[1.06] tracking-tight sm:text-6xl lg:text-[4.25rem]"
            >
              Hi, I&apos;m{" "}
              <ScrambleText
                text={PROFILE.name}
                className="bg-gradient-to-r from-[var(--accent-1)] to-[var(--accent-2)] bg-clip-text text-transparent"
              />
            </h1>

            <div className="mt-4 flex min-h-[28px] items-center gap-2">
              <span
                style={{ color: "var(--text-subtle)" }}
                className="font-mono text-xs"
              >
                &gt;_
              </span>
              <TypewriterRole roles={PROFILE.typewriterRoles} />
            </div>

            <p
              style={{ color: "var(--text-muted)" }}
              className="mt-4 max-w-2xl text-sm leading-relaxed sm:text-base"
            >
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
                  style={{
                    background:
                      "linear-gradient(135deg, var(--accent-1), var(--accent-2))",
                  }}
                  className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:brightness-110"
                >
                  <Layers className="h-4 w-4" />
                  <span>Explore Projects</span>
                </Link>
              </Magnetic>

              <Magnetic disabled={professorMode}>
                <Link
                  href="/arcade"
                  style={{
                    backgroundColor: "var(--card-inner)",
                    borderColor: "var(--accent-1)",
                    color: "var(--accent-1)",
                  }}
                  className="inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold shadow-sm transition hover:opacity-85"
                >
                  <Gamepad2 className="h-4 w-4" />
                  <span>Play CS Arcade</span>
                </Link>
              </Magnetic>

              <Magnetic disabled={professorMode}>
                <a
                  href={PROFILE.contact.cvPath}
                  download="Abdul_Rafay_CV.pdf"
                  style={{
                    backgroundColor: "var(--card-inner)",
                    borderColor: "var(--card-border)",
                    color: "var(--text-main)",
                  }}
                  className="inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold shadow-sm backdrop-blur-md transition hover:opacity-85"
                >
                  <Download
                    className="h-4 w-4"
                    style={{ color: "var(--accent-2)" }}
                  />
                  <span>Download CV</span>
                </a>
              </Magnetic>
            </div>

            {/* 4 Compact Stat Cards */}
            <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {PROFILE.heroStats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.1 + idx * 0.06 }}
                  style={{
                    backgroundColor: "var(--card-inner)",
                    borderColor: "var(--card-border)",
                  }}
                  className="rounded-xl border px-4 py-3 shadow-sm backdrop-blur-md"
                >
                  <p
                    style={{ color: "var(--text-main)" }}
                    className="font-display text-xl font-bold"
                  >
                    {stat.value}
                  </p>
                  <p
                    style={{ color: "var(--accent-1)" }}
                    className="mt-0.5 font-mono text-[11px] font-medium"
                  >
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Circular Headshot + 4 Orbiting Pills */}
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
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[var(--page-bg)] to-transparent sm:w-28"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[var(--page-bg)] to-transparent sm:w-28"
          />

          <div className="flex w-max animate-marquee-left gap-3">
            {[...MARQUEE_ROW_ONE, ...MARQUEE_ROW_ONE].map((item, idx) => (
              <span
                key={`m1-${idx}`}
                style={{
                  backgroundColor: "var(--card-inner)",
                  borderColor: "var(--card-border)",
                  color: "var(--text-main)",
                }}
                className="inline-flex items-center gap-2 rounded-xl border px-4 py-2 font-mono text-xs font-medium shadow-sm"
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: "var(--accent-1)" }}
                />
                {item}
              </span>
            ))}
          </div>

          <div className="flex w-max animate-marquee-right gap-3">
            {[...MARQUEE_ROW_TWO, ...MARQUEE_ROW_TWO].map((item, idx) => (
              <span
                key={`m2-${idx}`}
                style={{
                  backgroundColor: "var(--card-inner)",
                  borderColor: "var(--card-border)",
                  color: "var(--text-muted)",
                }}
                className="inline-flex items-center gap-2 rounded-xl border px-4 py-2 font-mono text-xs font-medium shadow-sm"
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: "var(--accent-2)" }}
                />
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Explore Multi-Page Cards */}
      <section className="mx-auto mt-12 max-w-7xl px-4 sm:px-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
          <p
            style={{ color: "var(--accent-1)" }}
            className="font-mono text-xs font-semibold uppercase tracking-[0.2em]"
          >
            <Sparkles className="mr-1.5 inline h-3.5 w-3.5" />
            Explore Portfolio Modules
          </p>
          <Link
            href="/education"
            style={{ color: "var(--text-muted)" }}
            className="font-mono text-xs font-medium transition hover:opacity-80"
          >
            View Education &amp; Google Certs →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {ROUTE_HIGHLIGHTS.map((card) => (
            <Link key={card.href} href={card.href} className="block h-full">
              <SpotlightCard enableTilt={!professorMode} className="h-full">
                <div className="flex h-full flex-col justify-between p-6">
                  <div>
                    <p
                      style={{ color: "var(--accent-1)" }}
                      className="font-mono text-[11px] font-semibold uppercase tracking-widest"
                    >
                      {card.code}
                    </p>
                    <h2
                      style={{ color: "var(--text-main)" }}
                      className="mt-2 font-display text-xl font-bold"
                    >
                      {card.title}
                    </h2>
                    <p
                      style={{ color: "var(--text-muted)" }}
                      className="mt-2 text-sm leading-relaxed"
                    >
                      {card.desc}
                    </p>
                  </div>
                  <div
                    style={{ color: "var(--accent-2)" }}
                    className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold"
                  >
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

"use client";

import {
  MARQUEE_ROW_ONE,
  MARQUEE_ROW_TWO,
  SKILL_CATEGORIES,
} from "@/data/portfolio";
import { SpotlightCard } from "./SpotlightCard";

export function SkillsMarquee({ professorMode }: { professorMode: boolean }) {
  return (
    <section id="skills" className="relative overflow-hidden py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-purple-400">
              05 / Technical Arsenal & Core CS
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
              Skills, Languages & Tooling
            </h2>
          </div>
          <p className="font-mono text-xs text-[#94A3B8]">
            Full-Stack Web • Systems Programming • AI Workflows
          </p>
        </div>
      </div>

      {/* Dual-Row Opposing Kinetic Marquee (Showcase Mode) */}
      {!professorMode && (
        <div className="marquee-container relative my-8 space-y-3">
          {/* Edge fades */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[var(--theme-bg)] to-transparent sm:w-28"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[var(--theme-bg)] to-transparent sm:w-28"
          />

          {/* Row 1 */}
          <div className="flex w-max animate-marquee-left gap-3">
            {[...MARQUEE_ROW_ONE, ...MARQUEE_ROW_ONE].map((item, idx) => (
              <span
                key={`r1-${idx}`}
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-[rgba(15,18,25,0.72)] px-4 py-2 font-mono text-xs text-[#E2E8F0] backdrop-blur-md"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
                {item}
              </span>
            ))}
          </div>

          {/* Row 2 */}
          <div className="flex w-max animate-marquee-right gap-3">
            {[...MARQUEE_ROW_TWO, ...MARQUEE_ROW_TWO].map((item, idx) => (
              <span
                key={`r2-${idx}`}
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-[rgba(15,18,25,0.72)] px-4 py-2 font-mono text-xs text-[#CBD5E1] backdrop-blur-md"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-pink-400" />
                {item}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Structured Academic Summary Grid */}
      <div className="mx-auto mt-8 max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((group) => (
            <SpotlightCard
              key={group.category}
              enableTilt={!professorMode}
              spotlightColor="rgba(99, 102, 241, 0.18)"
              className="h-full"
            >
              <div className="p-5">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  {group.category}
                </h3>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-xs text-[#E2E8F0]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}

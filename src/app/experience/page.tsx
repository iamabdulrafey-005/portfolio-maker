"use client";

import { Briefcase, MapPin } from "lucide-react";
import { usePortfolioApp } from "@/components/AppShell";
import { SpotlightCard } from "@/components/SpotlightCard";
import { EXPERIENCES } from "@/data/portfolio";

export default function ExperiencePage() {
  const { professorMode } = usePortfolioApp();

  return (
    <main className="mx-auto max-w-6xl px-4 pt-28 pb-20 sm:px-6">
      <header className="mb-12">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-300">
          04 / EXPERIENCE
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl">
          Architecture &amp; Commercial Operations
        </h1>
      </header>

      {/* Alternating Vertical Timeline with Glowing Dots */}
      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-4 top-2 w-[2px] bg-gradient-to-b from-indigo-500 via-cyan-400 to-emerald-400 md:left-1/2 md:-translate-x-1/2"
        />

        <div className="space-y-8">
          {EXPERIENCES.map((exp, idx) => {
            const leftSide = idx % 2 === 0;
            return (
              <div
                key={exp.id}
                className="relative grid grid-cols-1 md:grid-cols-2 md:gap-10"
              >
                {/* Glowing Milestone Dot */}
                <span
                  aria-hidden="true"
                  className="absolute left-4 top-7 z-10 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border border-cyan-400/70 bg-[#05060A] shadow-[0_0_16px_rgba(34,211,238,0.65)] md:left-1/2"
                >
                  <Briefcase className="h-2.5 w-2.5 text-cyan-300" />
                </span>

                <div
                  className={`pl-11 md:pl-0 ${
                    leftSide ? "md:col-start-1" : "md:col-start-2"
                  }`}
                >
                  <SpotlightCard enableTilt={!professorMode}>
                    <div className="p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                          {exp.badge}
                        </span>
                        <span className="font-mono text-xs text-cyan-300">
                          {exp.period}
                        </span>
                      </div>

                      <h2 className="mt-3 font-display text-xl font-bold text-[#F8FAFC]">
                        {exp.role}
                      </h2>
                      <p className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#CBD5E1]">
                        <span className="font-medium">{exp.organization}</span>
                        <span className="text-[#475569]">•</span>
                        <span className="inline-flex items-center gap-1 text-[#94A3B8]">
                          <MapPin className="h-3 w-3 text-cyan-300" />
                          {exp.location}
                        </span>
                      </p>

                      <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#94A3B8]">
                        {exp.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/[0.08] pt-3">
                        {exp.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-[#CBD5E1]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </SpotlightCard>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}

"use client";

import { usePortfolioApp } from "@/components/AppShell";
import { HeroPortrait } from "@/components/HeroPortrait";
import { MiniTerminal } from "@/components/MiniTerminal";
import { SpotlightCard } from "@/components/SpotlightCard";
import { MILESTONES, PROFILE } from "@/data/portfolio";

export default function AboutPage() {
  const { professorMode } = usePortfolioApp();

  return (
    <main className="mx-auto max-w-7xl px-4 pt-28 pb-20 sm:px-6">
      <header className="mb-10">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-300">
          01 / ABOUT
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl">
          Academic Profile &amp; Systems Mindset
        </h1>
      </header>

      {/* Portrait + Bio + Mono Profile Table */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SpotlightCard enableTilt={!professorMode} className="h-full">
            <div className="flex h-full flex-col items-center justify-center p-6">
              <HeroPortrait professorMode={professorMode} compact />
              <div className="mt-4 w-full space-y-2 border-t border-white/[0.08] pt-4 font-mono text-xs">
                {PROFILE.profileTable.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-start justify-between gap-3"
                  >
                    <span className="text-[#64748B]">{row.label}</span>
                    <span className="text-right text-[#E2E8F0]">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </div>

        <div className="space-y-6 lg:col-span-8">
          <SpotlightCard enableTilt={!professorMode}>
            <div className="p-6 sm:p-8">
              <span className="inline-flex rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 font-mono text-[11px] text-indigo-300">
                Statement of Purpose &amp; Background
              </span>
              <p className="mt-4 text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
                {PROFILE.bio}
              </p>
            </div>
          </SpotlightCard>

          <MiniTerminal professorMode={professorMode} />
        </div>
      </div>

      {/* Interactive Horizontal Career & Academic Milestone Strip */}
      <section className="mt-12">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
            Academic &amp; Engineering Trajectory (2022 → 2027)
          </h2>
          <span className="font-mono text-[11px] text-[#64748B]">
            Scroll / Inspect Milestones
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {MILESTONES.map((m) => (
            <SpotlightCard
              key={m.year}
              enableTilt={!professorMode}
              className="h-full"
            >
              <div className="flex h-full flex-col justify-between p-4">
                <div>
                  <span className="inline-flex rounded-md border border-cyan-400/30 bg-cyan-500/10 px-2 py-0.5 font-mono text-xs font-bold text-cyan-300">
                    {m.year}
                  </span>
                  <h3 className="mt-3 font-display text-sm font-bold text-[#F8FAFC]">
                    {m.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">
                    {m.detail}
                  </p>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </section>
    </main>
  );
}

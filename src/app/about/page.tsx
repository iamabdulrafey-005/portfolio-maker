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
        <p
          style={{ color: "var(--accent-1)" }}
          className="font-mono text-xs font-semibold uppercase tracking-[0.22em]"
        >
          01 / ABOUT
        </p>
        <h1
          style={{ color: "var(--text-main)" }}
          className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-5xl"
        >
          Academic Profile &amp; Systems Mindset
        </h1>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SpotlightCard enableTilt={!professorMode} className="h-full">
            <div className="flex h-full flex-col items-center justify-center p-6">
              <HeroPortrait professorMode={professorMode} compact />
              <div
                style={{ borderColor: "var(--card-border)" }}
                className="mt-4 w-full space-y-2 border-t pt-4 font-mono text-xs"
              >
                {PROFILE.profileTable.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-start justify-between gap-3"
                  >
                    <span style={{ color: "var(--text-subtle)" }}>
                      {row.label}
                    </span>
                    <span
                      style={{ color: "var(--text-main)" }}
                      className="text-right font-medium"
                    >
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
              <span
                style={{
                  backgroundColor: "var(--wash-1)",
                  borderColor: "var(--card-border)",
                  color: "var(--accent-1)",
                }}
                className="inline-flex rounded-full border px-3 py-1 font-mono text-[11px] font-semibold"
              >
                Statement of Purpose &amp; Background
              </span>
              <p
                style={{ color: "var(--text-muted)" }}
                className="mt-4 text-base leading-relaxed sm:text-lg"
              >
                {PROFILE.bio}
              </p>
            </div>
          </SpotlightCard>

          <MiniTerminal professorMode={professorMode} />
        </div>
      </div>

      {/* Horizontal Career & Academic Milestone Strip */}
      <section className="mt-12">
        <div className="mb-5 flex items-center justify-between">
          <h2
            style={{ color: "var(--accent-1)" }}
            className="font-mono text-xs font-semibold uppercase tracking-[0.2em]"
          >
            Academic &amp; Engineering Trajectory (2022 → 2027)
          </h2>
          <span
            style={{ color: "var(--text-subtle)" }}
            className="font-mono text-[11px]"
          >
            Milestones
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
                  <span
                    style={{
                      backgroundColor: "var(--wash-1)",
                      borderColor: "var(--card-border)",
                      color: "var(--accent-1)",
                    }}
                    className="inline-flex rounded-md border px-2 py-0.5 font-mono text-xs font-bold"
                  >
                    {m.year}
                  </span>
                  <h3
                    style={{ color: "var(--text-main)" }}
                    className="mt-3 font-display text-sm font-bold"
                  >
                    {m.title}
                  </h3>
                  <p
                    style={{ color: "var(--text-muted)" }}
                    className="mt-1.5 text-xs leading-relaxed"
                  >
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

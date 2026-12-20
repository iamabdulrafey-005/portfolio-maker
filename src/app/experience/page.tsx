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
        <p
          style={{ color: "var(--accent-1)" }}
          className="font-mono text-xs font-semibold uppercase tracking-[0.22em]"
        >
          04 / EXPERIENCE
        </p>
        <h1
          style={{ color: "var(--text-main)" }}
          className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-5xl"
        >
          Architecture &amp; Commercial Operations
        </h1>
      </header>

      <div className="relative">
        <div
          aria-hidden="true"
          style={{
            background:
              "linear-gradient(180deg, var(--accent-1), var(--accent-2))",
          }}
          className="absolute bottom-2 left-4 top-2 w-[2px] md:left-1/2 md:-translate-x-1/2"
        />

        <div className="space-y-8">
          {EXPERIENCES.map((exp, idx) => {
            const leftSide = idx % 2 === 0;
            return (
              <div
                key={exp.id}
                className="relative grid grid-cols-1 md:grid-cols-2 md:gap-10"
              >
                <span
                  aria-hidden="true"
                  style={{
                    backgroundColor: "var(--card-inner)",
                    borderColor: "var(--accent-1)",
                  }}
                  className="absolute left-4 top-7 z-10 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border-2 shadow-md md:left-1/2"
                >
                  <Briefcase
                    className="h-2.5 w-2.5"
                    style={{ color: "var(--accent-1)" }}
                  />
                </span>

                <div
                  className={`pl-11 md:pl-0 ${
                    leftSide ? "md:col-start-1" : "md:col-start-2"
                  }`}
                >
                  <SpotlightCard enableTilt={!professorMode}>
                    <div className="p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-600 dark:text-emerald-300">
                          {exp.badge}
                        </span>
                        <span
                          style={{ color: "var(--accent-1)" }}
                          className="font-mono text-xs font-semibold"
                        >
                          {exp.period}
                        </span>
                      </div>

                      <h2
                        style={{ color: "var(--text-main)" }}
                        className="mt-3 font-display text-xl font-bold"
                      >
                        {exp.role}
                      </h2>
                      <p
                        style={{ color: "var(--text-muted)" }}
                        className="mt-1 flex flex-wrap items-center gap-2 text-xs"
                      >
                        <span className="font-semibold">{exp.organization}</span>
                        <span>•</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin
                            className="h-3 w-3"
                            style={{ color: "var(--accent-2)" }}
                          />
                          {exp.location}
                        </span>
                      </p>

                      <ul
                        style={{ color: "var(--text-muted)" }}
                        className="mt-4 space-y-2 text-sm leading-relaxed"
                      >
                        {exp.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2.5">
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                              style={{ backgroundColor: "var(--accent-1)" }}
                            />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>

                      <div
                        style={{ borderColor: "var(--card-border)" }}
                        className="mt-4 flex flex-wrap gap-1.5 border-t pt-3"
                      >
                        {exp.tags.map((tag) => (
                          <span
                            key={tag}
                            style={{
                              backgroundColor: "var(--pill-bg)",
                              borderColor: "var(--card-border)",
                              color: "var(--text-main)",
                            }}
                            className="rounded-md border px-2.5 py-0.5 font-mono text-[10px]"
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

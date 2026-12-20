"use client";

import { Award, CheckCircle2, ExternalLink, GraduationCap, MapPin } from "lucide-react";
import { usePortfolioApp } from "@/components/AppShell";
import { SpotlightCard } from "@/components/SpotlightCard";
import { CERTIFICATIONS, EDUCATIONS } from "@/data/portfolio";

export default function EducationPage() {
  const { professorMode } = usePortfolioApp();

  return (
    <main className="mx-auto max-w-7xl px-4 pt-28 pb-20 sm:px-6">
      <header className="mb-10">
        <p
          style={{ color: "var(--accent-1)" }}
          className="font-mono text-xs font-semibold uppercase tracking-[0.22em]"
        >
          05 / EDUCATION &amp; CERTIFICATIONS
        </p>
        <h1
          style={{ color: "var(--text-main)" }}
          className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-5xl"
        >
          Academic Degrees &amp; Google Credentials
        </h1>
      </header>

      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {EDUCATIONS.map((edu) => (
          <SpotlightCard key={edu.id} enableTilt={!professorMode}>
            <div className="flex h-full flex-col justify-between p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    style={{
                      backgroundColor: "var(--wash-1)",
                      borderColor: "var(--card-border)",
                      color: "var(--accent-1)",
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 font-mono text-[10px] font-semibold"
                  >
                    <GraduationCap className="h-3.5 w-3.5" />
                    Degree Track
                  </span>
                  <span
                    style={{ color: "var(--accent-2)" }}
                    className="font-mono text-xs font-semibold"
                  >
                    {edu.period}
                  </span>
                </div>

                <h2
                  style={{ color: "var(--text-main)" }}
                  className="mt-4 font-display text-xl font-bold"
                >
                  {edu.degree}
                </h2>
                <p
                  style={{ color: "var(--text-muted)" }}
                  className="mt-1 flex flex-wrap items-center gap-2 text-sm"
                >
                  <span className="font-medium">{edu.institution}</span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1 text-xs">
                    <MapPin
                      className="h-3 w-3"
                      style={{ color: "var(--accent-1)" }}
                    />
                    {edu.location}
                  </span>
                </p>

                <p className="mt-2 font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-300">
                  {edu.status}
                </p>
                <p
                  style={{ color: "var(--text-muted)" }}
                  className="mt-3 text-sm leading-relaxed"
                >
                  {edu.notes}
                </p>
              </div>

              <div
                style={{ borderColor: "var(--card-border)" }}
                className="mt-5 border-t pt-4"
              >
                <p
                  style={{ color: "var(--text-subtle)" }}
                  className="mb-2 font-mono text-[10px] uppercase tracking-wider"
                >
                  Core Coursework
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {edu.coursework.map((course) => (
                    <span
                      key={course}
                      style={{
                        backgroundColor: "var(--pill-bg)",
                        borderColor: "var(--card-border)",
                        color: "var(--text-main)",
                      }}
                      className="rounded-md border px-2.5 py-1 font-mono text-[11px]"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </SpotlightCard>
        ))}
      </section>

      <section className="mt-14">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-300">
              Verified Google Certifications (Coursera)
            </p>
            <h2
              style={{ color: "var(--text-main)" }}
              className="mt-1 font-display text-2xl font-bold sm:text-3xl"
            >
              Publicly Verifiable Credentials
            </h2>
          </div>
          <span
            style={{ color: "var(--text-subtle)" }}
            className="font-mono text-xs"
          >
            Issued October 2026
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {CERTIFICATIONS.map((cert) => (
            <SpotlightCard
              key={cert.id}
              enableTilt={!professorMode}
              className="h-full"
            >
              <div className="flex h-full flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-600 dark:text-emerald-300">
                      <CheckCircle2 className="h-3 w-3" />
                      {cert.issuer} • {cert.platform}
                    </span>
                    <span
                      style={{ color: "var(--text-subtle)" }}
                      className="font-mono text-[11px]"
                    >
                      {cert.issued}
                    </span>
                  </div>

                  <div className="mt-4 flex items-start gap-3">
                    <span
                      style={{
                        backgroundColor: "var(--wash-1)",
                        borderColor: "var(--card-border)",
                        color: "var(--accent-1)",
                      }}
                      className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border"
                    >
                      <Award className="h-4 w-4" />
                    </span>
                    <h3
                      style={{ color: "var(--text-main)" }}
                      className="font-display text-lg font-bold leading-snug"
                    >
                      {cert.title}
                    </h3>
                  </div>

                  <p
                    style={{ color: "var(--text-muted)" }}
                    className="mt-3 text-xs leading-relaxed"
                  >
                    {cert.focus}
                  </p>
                </div>

                <div
                  style={{ borderColor: "var(--card-border)" }}
                  className="mt-5 flex items-center justify-between border-t pt-4"
                >
                  <span
                    style={{ color: "var(--text-subtle)" }}
                    className="font-mono text-[11px]"
                  >
                    ID: {cert.verifyId}
                  </span>
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      backgroundColor: "var(--wash-1)",
                      borderColor: "var(--accent-1)",
                      color: "var(--accent-1)",
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-[11px] font-semibold transition hover:opacity-85"
                  >
                    <span>Verify</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </section>
    </main>
  );
}

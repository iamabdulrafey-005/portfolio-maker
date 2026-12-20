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
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-300">
          05 / EDUCATION &amp; CERTIFICATIONS
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl">
          Academic Degrees &amp; Google Credentials
        </h1>
      </header>

      {/* Degrees */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {EDUCATIONS.map((edu) => (
          <SpotlightCard key={edu.id} enableTilt={!professorMode}>
            <div className="flex h-full flex-col justify-between p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3 py-0.5 font-mono text-[10px] text-indigo-200">
                    <GraduationCap className="h-3.5 w-3.5" />
                    Degree Track
                  </span>
                  <span className="font-mono text-xs text-cyan-300">
                    {edu.period}
                  </span>
                </div>

                <h2 className="mt-4 font-display text-xl font-bold text-[#F8FAFC]">
                  {edu.degree}
                </h2>
                <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-[#CBD5E1]">
                  <span>{edu.institution}</span>
                  <span className="text-[#475569]">•</span>
                  <span className="inline-flex items-center gap-1 text-xs text-[#94A3B8]">
                    <MapPin className="h-3 w-3 text-cyan-300" />
                    {edu.location}
                  </span>
                </p>

                <p className="mt-2 font-mono text-xs text-emerald-300">
                  {edu.status}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                  {edu.notes}
                </p>
              </div>

              <div className="mt-5 border-t border-white/[0.08] pt-4">
                <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                  Core Coursework
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {edu.coursework.map((course) => (
                    <span
                      key={course}
                      className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-[#CBD5E1]"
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

      {/* Verified Google Certifications */}
      <section className="mt-14">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-300">
              Verified Google Certifications (Coursera)
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
              Publicly Verifiable Credentials
            </h2>
          </div>
          <span className="font-mono text-xs text-[#94A3B8]">
            Issued October 2026
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {CERTIFICATIONS.map((cert) => (
            <SpotlightCard
              key={cert.id}
              enableTilt={!professorMode}
              spotlightColor="rgba(16, 185, 129, 0.24)"
              className="h-full"
            >
              <div className="flex h-full flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                      <CheckCircle2 className="h-3 w-3" />
                      {cert.issuer} • {cert.platform}
                    </span>
                    <span className="font-mono text-[11px] text-[#94A3B8]">
                      {cert.issued}
                    </span>
                  </div>

                  <div className="mt-4 flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-500/15 text-indigo-300">
                      <Award className="h-4 w-4" />
                    </span>
                    <h3 className="font-display text-lg font-bold leading-snug text-[#F8FAFC]">
                      {cert.title}
                    </h3>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-[#94A3B8]">
                    {cert.focus}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-4">
                  <span className="font-mono text-[11px] text-[#64748B]">
                    ID: {cert.verifyId}
                  </span>
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/35 bg-cyan-500/10 px-3 py-1.5 font-mono text-[11px] font-medium text-cyan-200 transition hover:bg-cyan-500/20"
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

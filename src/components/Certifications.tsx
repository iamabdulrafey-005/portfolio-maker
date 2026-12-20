"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Award, CheckCircle2, ExternalLink } from "lucide-react";
import { CERTIFICATIONS } from "@/data/portfolio";
import { SpotlightCard } from "./SpotlightCard";

export function Certifications({ professorMode }: { professorMode: boolean }) {
  const prefersReduced = useReducedMotion();

  return (
    <section id="certifications" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
              04 / Verified Credentials
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
              Google Certifications (Coursera)
            </h2>
          </div>
          <p className="font-mono text-xs text-[#94A3B8]">
            Issued October 2026 • Publicly Verifiable
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={
                prefersReduced || professorMode ? false : { opacity: 0, y: 16 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
            >
              <SpotlightCard
                enableTilt={!professorMode}
                spotlightColor="rgba(16, 185, 129, 0.22)"
                className="h-full"
              >
                <div className="flex h-full flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-300">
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
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

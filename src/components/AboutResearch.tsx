"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Cpu, Database, Globe, ShieldCheck } from "lucide-react";
import { PROFILE, RESEARCH_FOCUS } from "@/data/portfolio";
import { MiniTerminal } from "./MiniTerminal";
import { SpotlightCard } from "./SpotlightCard";

const ACCENT_MAP = {
  indigo: {
    iconBg: "bg-indigo-500/15 border-indigo-400/30 text-indigo-300",
    spotlight: "rgba(99, 102, 241, 0.24)",
    icon: Cpu,
  },
  cyan: {
    iconBg: "bg-cyan-500/15 border-cyan-400/30 text-cyan-300",
    spotlight: "rgba(34, 211, 238, 0.24)",
    icon: Database,
  },
  violet: {
    iconBg: "bg-violet-500/15 border-violet-400/30 text-violet-300",
    spotlight: "rgba(139, 92, 246, 0.24)",
    icon: Globe,
  },
  emerald: {
    iconBg: "bg-emerald-500/15 border-emerald-400/30 text-emerald-300",
    spotlight: "rgba(16, 185, 129, 0.22)",
    icon: ShieldCheck,
  },
};

export function AboutResearch({ professorMode }: { professorMode: boolean }) {
  const prefersReduced = useReducedMotion();

  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
              01 / Academic Profile & CS Systems
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
              Research Focus & Engineering Rigor
            </h2>
          </div>
          <p className="font-mono text-xs text-[#94A3B8]">
            Qarshi University, Lahore • 2027 Research Cohort
          </p>
        </div>

        {/* Two-Column Editorial Bio + Interactive Mini-Terminal */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SpotlightCard
              enableTilt={!professorMode}
              spotlightColor="rgba(99, 102, 241, 0.22)"
              className="h-full"
            >
              <div className="flex h-full flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3 py-1 font-mono text-[11px] text-indigo-300">
                    Academic Statement
                  </div>
                  <p className="mt-5 text-base leading-relaxed text-[#CBD5E1] sm:text-[17px]">
                    {PROFILE.bio}
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-1 gap-3 border-t border-white/[0.08] pt-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#94A3B8]">
                      Primary Institution
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#F8FAFC]">
                      Qarshi University, Lahore
                    </p>
                    <p className="font-mono text-xs text-cyan-300/85">
                      BSCS (2024 – June 2028)
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#94A3B8]">
                      Academic Contact
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#F8FAFC]">
                      {PROFILE.contact.universityEmail}
                    </p>
                    <p className="font-mono text-xs text-[#94A3B8]">
                      Medium of Instruction: English
                    </p>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </div>

          <div className="lg:col-span-5">
            <MiniTerminal professorMode={professorMode} />
          </div>
        </div>

        {/* 4 Highlighted Research & Engineering Focus Cards */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {RESEARCH_FOCUS.map((item, idx) => {
            const cfg = ACCENT_MAP[item.accent];
            const Icon = cfg.icon;
            return (
              <motion.div
                key={item.id}
                initial={
                  prefersReduced || professorMode ? false : { opacity: 0, y: 16 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
              >
                <SpotlightCard
                  enableTilt={!professorMode}
                  spotlightColor={cfg.spotlight}
                  className="h-full"
                >
                  <div className="flex h-full flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          className={`flex h-9 w-9 items-center justify-center rounded-xl border ${cfg.iconBg}`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="font-mono text-[10px] tracking-widest text-[#64748B]">
                          {item.tag}
                        </span>
                      </div>
                      <h3 className="mt-4 font-display text-base font-bold leading-snug text-[#F8FAFC]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-3">
                      {item.keywords.map((kw) => (
                        <span
                          key={kw}
                          className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-[#CBD5E1]"
                        >
                          {kw}
                        </span>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

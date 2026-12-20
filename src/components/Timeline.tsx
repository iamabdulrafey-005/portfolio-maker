"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Briefcase, GraduationCap, MapPin } from "lucide-react";
import { TIMELINE } from "@/data/portfolio";
import { SpotlightCard } from "./SpotlightCard";

export function Timeline({ professorMode }: { professorMode: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 45%"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="timeline" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
            03 / Academic Trajectory & Industry Experience
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            Education & Commercial Operations
          </h2>
        </div>

        <div ref={containerRef} className="relative pl-7 sm:pl-10">
          {/* Base Track */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2.5 top-2 w-px bg-white/[0.08] sm:left-3.5"
          />

          {/* Scroll-Linked Illuminated Line */}
          <motion.div
            aria-hidden="true"
            style={{
              scaleY: professorMode || prefersReduced ? 1 : lineScaleY,
              transformOrigin: "top",
            }}
            className="absolute bottom-2 left-2.5 top-2 w-[2px] bg-gradient-to-b from-indigo-400 via-cyan-300 to-emerald-400 shadow-[0_0_16px_rgba(34,211,238,0.6)] sm:left-3.5"
          />

          <div className="space-y-6">
            {TIMELINE.map((entry, idx) => {
              const isEdu = entry.type === "education";
              return (
                <motion.div
                  key={entry.id}
                  initial={
                    prefersReduced || professorMode
                      ? false
                      : { opacity: 0, x: -12 }
                  }
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.35, delay: idx * 0.08 }}
                  className="relative"
                >
                  {/* Node Dot */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[25px] top-6 flex h-5 w-5 items-center justify-center rounded-full border sm:-left-[33px] ${
                      isEdu
                        ? "border-indigo-400/60 bg-[#06070A] text-indigo-300 shadow-[0_0_16px_rgba(99,102,241,0.5)]"
                        : "border-cyan-400/60 bg-[#06070A] text-cyan-300 shadow-[0_0_16px_rgba(34,211,238,0.5)]"
                    }`}
                  >
                    {isEdu ? (
                      <GraduationCap className="h-3 w-3" />
                    ) : (
                      <Briefcase className="h-3 w-3" />
                    )}
                  </span>

                  <SpotlightCard
                    enableTilt={!professorMode}
                    spotlightColor={
                      isEdu
                        ? "rgba(99, 102, 241, 0.2)"
                        : "rgba(34, 211, 238, 0.2)"
                    }
                  >
                    <div className="p-5 sm:p-6">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                                isEdu
                                  ? "border-indigo-400/30 bg-indigo-500/15 text-indigo-200"
                                  : "border-cyan-400/30 bg-cyan-500/15 text-cyan-200"
                              }`}
                            >
                              {isEdu ? "Education" : "Experience"}
                            </span>
                            <span className="rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                              {entry.badge}
                            </span>
                          </div>
                          <h3 className="mt-3 font-display text-lg font-bold text-[#F8FAFC] sm:text-xl">
                            {entry.title}
                          </h3>
                          <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-[#CBD5E1]">
                            <span className="font-medium">
                              {entry.organization}
                            </span>
                            <span className="text-[#475569]">•</span>
                            <span className="inline-flex items-center gap-1 text-xs text-[#94A3B8]">
                              <MapPin className="h-3 w-3 text-cyan-300" />
                              {entry.location}
                            </span>
                          </p>
                        </div>

                        <span className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-xs text-cyan-300">
                          {entry.period}
                        </span>
                      </div>

                      <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#94A3B8]">
                        {entry.details.map((line) => (
                          <li key={line} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/70" />
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-3">
                        {entry.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-[#CBD5E1]"
                          >
                            {tag}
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
      </div>
    </section>
  );
}

"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  Code2,
  Github,
  Layers,
  Sparkles,
  X,
} from "lucide-react";
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { SpotlightCard } from "./SpotlightCard";
import { SurgeTicketSim } from "./SurgeTicketSim";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Full-Stack & Concurrency",
  "Systems & Core CS",
];

export function BentoProjects({ professorMode }: { professorMode: boolean }) {
  const prefersReduced = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const visibleProjects = useMemo(() => {
    if (activeCategory === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Heading + Shared-Layout Filter Tabs */}
        <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
              02 / Engineering & Systems Portfolio
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
              Featured Projects & Academic Builds
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-2xl border border-white/[0.08] bg-[rgba(15,18,25,0.75)] p-1.5 backdrop-blur-md"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-xl px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active ? "text-white" : "text-[#94A3B8] hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-xl bg-emerald-500/25 ring-1 ring-emerald-400/50"
                    />
                  )}
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetrical Bento Grid */}
        <motion.div
          layout={!professorMode && !prefersReduced}
          className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {visibleProjects.map((project) => {
            const isFlagship = Boolean(project.hasConcurrencySim);
            return (
              <motion.div
                key={project.id}
                layout={!professorMode && !prefersReduced}
                initial={
                  prefersReduced || professorMode ? false : { opacity: 0, y: 16 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35 }}
                className={
                  isFlagship ? "md:col-span-2 lg:col-span-2" : "col-span-1"
                }
              >
                <SpotlightCard
                  enableTilt={!professorMode && !isFlagship}
                  spotlightColor={
                    isFlagship
                      ? "rgba(34, 211, 238, 0.22)"
                      : "rgba(99, 102, 241, 0.22)"
                  }
                  className="h-full"
                >
                  <div className="flex h-full flex-col justify-between p-6">
                    <div>
                      {/* Top Meta */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-indigo-300">
                          {isFlagship ? (
                            <Sparkles className="h-3 w-3 text-cyan-300" />
                          ) : (
                            <Code2 className="h-3 w-3" />
                          )}
                          {project.category}
                        </span>
                        <div className="flex items-center gap-2 font-mono text-[11px] text-[#94A3B8]">
                          <span>{project.period}</span>
                          {project.status && (
                            <span className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 text-[10px] text-cyan-300">
                              {project.status}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Title & Role */}
                      <h3 className="mt-4 font-display text-xl font-bold leading-snug text-[#F8FAFC]">
                        {project.title}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-cyan-300/90">
                        {project.role}
                      </p>

                      {/* Description */}
                      <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                        {project.description}
                      </p>

                      {/* Interactive SurgeTicket Concurrency Simulator */}
                      {isFlagship && <SurgeTicketSim />}
                    </div>

                    {/* Footer: Stack Pills + Actions */}
                    <div className="mt-6 border-t border-white/[0.08] pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-[#CBD5E1]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] text-[#64748B]">
                          {project.metrics}
                        </span>

                        <div className="flex items-center gap-2">
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-lg border border-white/[0.1] bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-[#E2E8F0] transition hover:border-cyan-400/50 hover:text-white"
                            >
                              <Github className="h-3.5 w-3.5" />
                              <span>GitHub</span>
                              <ArrowUpRight className="h-3 w-3" />
                            </a>
                          )}

                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-400/35 bg-indigo-500/15 px-3 py-1.5 text-xs font-medium text-indigo-200 transition hover:border-cyan-400/50 hover:bg-indigo-500/25"
                          >
                            <BookOpen className="h-3.5 w-3.5" />
                            <span>Case Study</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Case Study Architecture Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/75 px-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-2xl border border-white/[0.12] bg-[#0B0E14] p-6 shadow-2xl sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-cyan-300">
                    <Layers className="h-3.5 w-3.5" />
                    {selectedProject.category} • {selectedProject.period}
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl font-bold text-[#F8FAFC]">
                    {selectedProject.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-indigo-300">
                    {selectedProject.role}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close case study"
                  className="rounded-lg border border-white/[0.08] p-1.5 text-[#94A3B8] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1]">
                {selectedProject.description}
              </p>

              <div className="mt-5 rounded-xl border border-white/[0.08] bg-white/[0.02] p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-300">
                  Engineering Highlights
                </p>
                <ul className="mt-2.5 space-y-2 text-sm text-[#94A3B8]">
                  {selectedProject.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/[0.08] bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-[#E2E8F0]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-end gap-3 border-t border-white/[0.08] pt-4">
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-4 py-2 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/25"
                  >
                    <Github className="h-3.5 w-3.5" />
                    View Repository
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-xl border border-white/[0.1] bg-white/[0.04] px-4 py-2 text-xs font-medium text-[#E2E8F0] hover:bg-white/[0.08]"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Cpu, Database, Layers, Terminal } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const ORBIT_PILLS = [
  {
    label: "Next.js",
    icon: Layers,
    pos: "-top-3 left-4 sm:-left-4",
    delay: 0,
    color: "border-indigo-400/40 bg-[#0B0E16]/90 text-indigo-200",
  },
  {
    label: "PostgreSQL",
    icon: Database,
    pos: "top-10 -right-3 sm:-right-6",
    delay: 0.7,
    color: "border-cyan-400/40 bg-[#0B0E16]/90 text-cyan-200",
  },
  {
    label: "AI & LLMs",
    icon: Cpu,
    pos: "bottom-10 -left-3 sm:-left-6",
    delay: 1.3,
    color: "border-emerald-400/40 bg-[#0B0E16]/90 text-emerald-200",
  },
  {
    label: "C++ / Java",
    icon: Terminal,
    pos: "-bottom-3 right-6 sm:-right-4",
    delay: 1.9,
    color: "border-indigo-400/40 bg-[#0B0E16]/90 text-cyan-200",
  },
];

export function HeroPortrait({
  professorMode = false,
  compact = false,
}: {
  professorMode?: boolean;
  compact?: boolean;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [imgFailed, setImgFailed] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (professorMode || prefersReduced || !frameRef.current) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = frameRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    frameRef.current.style.transform = `perspective(900px) rotateX(${(-y * 10).toFixed(2)}deg) rotateY(${(x * 10).toFixed(2)}deg)`;
  };

  const handleMouseLeave = () => {
    if (!frameRef.current) return;
    frameRef.current.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
  };

  const sizeClass = compact
    ? "h-56 w-56 sm:h-64 sm:w-64"
    : "h-64 w-64 sm:h-80 sm:w-80";

  return (
    <div className="relative mx-auto flex items-center justify-center py-6">
      {/* Ambient Cyber Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-72 w-72 rounded-full bg-gradient-to-tr from-indigo-500/25 via-cyan-400/18 to-emerald-400/15 blur-3xl sm:h-96 sm:w-96"
      />

      {/* 3D Tilt Cyber-Frame */}
      <div
        ref={frameRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`relative ${sizeClass} transition-transform duration-300 ease-out will-change-transform`}
      >
        {/* Outer Glowing Ring */}
        <div className="absolute -inset-[2px] rounded-[2.25rem] bg-gradient-to-br from-indigo-500/65 via-cyan-400/50 to-emerald-400/45 opacity-85 blur-[1px]" />

        {/* Inner Portrait Container */}
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[2.15rem] border border-white/15 bg-[#0B0E16]">
          {!imgFailed ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={PROFILE.contact.avatarPath}
              alt="Abdul Rafay portrait"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_30%_25%,rgba(99,102,241,0.28),transparent_60%),radial-gradient(circle_at_75%_75%,rgba(34,211,238,0.2),transparent_60%),#0B0E16] p-6 text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-cyan-400/40 bg-indigo-500/15 font-display text-3xl font-bold text-[#F8FAFC] shadow-[0_0_32px_rgba(34,211,238,0.22)]">
                AR
              </div>
              <p className="mt-4 font-mono text-xs font-semibold tracking-widest text-cyan-300">
                ABDUL RAFAY
              </p>
              <p className="mt-1 font-mono text-[10px] text-[#94A3B8]">
                BSCS • Qarshi University
              </p>
            </div>
          )}

          {/* Subtle Cyber Scanline Vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05060A]/65 via-transparent to-transparent"
          />
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl border border-white/10 bg-black/60 px-3 py-1.5 backdrop-blur-md">
            <span className="font-mono text-[10px] text-cyan-300">
              QU-BSCS // SEM 05
            </span>
            <span className="flex items-center gap-1.5 font-mono text-[10px] text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              LAHORE, PK
            </span>
          </div>
        </div>

        {/* 4 Orbiting Floating Tech Pills */}
        {!compact &&
          ORBIT_PILLS.map((pill) => {
            const Icon = pill.icon;
            return (
              <motion.div
                key={pill.label}
                animate={
                  prefersReduced || professorMode
                    ? undefined
                    : { y: [0, -7, 0] }
                }
                transition={{
                  duration: 3.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: pill.delay,
                }}
                className={`absolute ${pill.pos} z-20 inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-[11px] font-medium shadow-[0_8px_24px_rgba(0,0,0,0.5)] backdrop-blur-xl ${pill.color}`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{pill.label}</span>
              </motion.div>
            );
          })}
      </div>
    </div>
  );
}

"use client";

import { ArcadeGames } from "@/components/ArcadeGames";

export default function ArcadePage() {
  return (
    <main className="mx-auto max-w-7xl px-4 pt-28 pb-20 sm:px-6">
      <header className="mb-10">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-300">
          06 / ARCADE — PLAYABLE CS MINI-GAMES
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl">
          Interactive CS Mini-Game Hub
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#94A3B8] sm:text-base">
          Two playable mini-games inspired directly by my engineering projects:
          defend a 4-node server cluster against duplicate ticket surges, or
          decrypt Computer Science terms in Cyber-Hangman.
        </p>
      </header>

      <ArcadeGames />
    </main>
  );
}

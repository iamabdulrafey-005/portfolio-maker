"use client";

import { ArcadeGames } from "@/components/ArcadeGames";

export default function ArcadePage() {
  return (
    <main className="mx-auto max-w-7xl px-4 pt-28 pb-20 sm:px-6">
      <header className="mb-10">
        <p
          style={{ color: "var(--accent-1)" }}
          className="font-mono text-xs font-semibold uppercase tracking-[0.22em]"
        >
          06 / ARCADE — PLAYABLE CS MINI-GAMES
        </p>
        <h1
          style={{ color: "var(--text-main)" }}
          className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-5xl"
        >
          Interactive CS Mini-Game Hub
        </h1>
        <p
          style={{ color: "var(--text-muted)" }}
          className="mt-3 max-w-2xl text-sm leading-relaxed sm:text-base"
        >
          Two playable mini-games inspired directly by my engineering projects:
          defend a 4-node server cluster against duplicate ticket surges, or
          decrypt Computer Science terms in Cyber-Hangman.
        </p>
      </header>

      <ArcadeGames />
    </main>
  );
}

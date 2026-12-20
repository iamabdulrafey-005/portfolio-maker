"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Flame,
  Gamepad2,
  HelpCircle,
  Lock,
  Play,
  RotateCcw,
  Server,
  Shield,
  Trophy,
  Zap,
} from "lucide-react";
import { SpotlightCard } from "./SpotlightCard";

/* ============================================================================
   GAME 1: SURGELOCK DEFENSE (FAST REFLEX CONCURRENCY GAME)
   ============================================================================ */

interface Packet {
  id: number;
  lane: number; // 0..3 (4 server nodes)
  progress: number; // 0..100
  speed: number;
  isCollision: boolean;
  txTag: string;
}

const HIGH_SCORE_KEY = "ar_surgelock_highscore_v1";

function SurgeLockDefense() {
  const [phase, setPhase] = useState<"idle" | "playing" | "gameover">("idle");
  const [timeLeft, setTimeLeft] = useState(30);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState<number>(() => {
    if (typeof window === "undefined") return 0;
    const saved = window.localStorage.getItem(HIGH_SCORE_KEY);
    return saved ? Number(saved) || 0 : 0;
  });
  const [combo, setCombo] = useState(1);
  const [shields, setShields] = useState(3);
  const [reqPerSec, setReqPerSec] = useState(0);
  const [packets, setPackets] = useState<Packet[]>([]);
  const [flashLane, setFlashLane] = useState<number | null>(null);

  const nextIdRef = useRef(1);
  const scoreRef = useRef(0);
  const comboRef = useRef(1);
  const shieldsRef = useRef(3);

  const startGame = () => {
    scoreRef.current = 0;
    comboRef.current = 1;
    shieldsRef.current = 3;
    nextIdRef.current = 1;
    setScore(0);
    setCombo(1);
    setShields(3);
    setTimeLeft(30);
    setReqPerSec(1240);
    setPackets([]);
    setPhase("playing");
  };

  // Persist high score on game over
  useEffect(() => {
    if (phase === "gameover" && score > highScore) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setHighScore(score);
      try {
        window.localStorage.setItem(HIGH_SCORE_KEY, String(score));
      } catch {
        // Ignore storage errors
      }
    }
  }, [phase, score, highScore]);

  // Countdown + Req/s telemetry
  useEffect(() => {
    if (phase !== "playing") return;
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setPhase("gameover");
          return 0;
        }
        return prev - 1;
      });
      setReqPerSec(1800 + Math.floor(Math.random() * 3200));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  // Packet spawner + movement loop
  useEffect(() => {
    if (phase !== "playing") return;

    const spawnInterval = window.setInterval(() => {
      const id = nextIdRef.current++;
      const lane = Math.floor(Math.random() * 4);
      const isCollision = Math.random() < 0.72;
      const pkt: Packet = {
        id,
        lane,
        progress: 0,
        speed: isCollision ? 2.6 + Math.random() * 1.9 : 2.2,
        isCollision,
        txTag: isCollision
          ? `DUP-${String(100 + (id % 900))}`
          : `OK-${String(100 + (id % 900))}`,
      };
      setPackets((prev) => [...prev.slice(-14), pkt]);
    }, 520);

    const tickInterval = window.setInterval(() => {
      setPackets((prev) => {
        const surviving: Packet[] = [];
        for (const p of prev) {
          const nextProg = p.progress + p.speed;
          if (nextProg >= 100) {
            if (p.isCollision) {
              // Missed duplicate collision! Hit shield
              comboRef.current = 1;
              setCombo(1);
              shieldsRef.current = Math.max(0, shieldsRef.current - 1);
              setShields(shieldsRef.current);
              setFlashLane(p.lane);
              window.setTimeout(() => setFlashLane(null), 220);
              if (shieldsRef.current <= 0) {
                setPhase("gameover");
              }
            } else {
              // Valid request safely routed
              scoreRef.current += 25;
              setScore(scoreRef.current);
            }
          } else {
            surviving.push({ ...p, progress: nextProg });
          }
        }
        return surviving;
      });
    }, 45);

    return () => {
      window.clearInterval(spawnInterval);
      window.clearInterval(tickInterval);
    };
  }, [phase]);

  const handleLockPacket = (pkt: Packet) => {
    if (phase !== "playing") return;
    setPackets((prev) => prev.filter((p) => p.id !== pkt.id));

    if (pkt.isCollision) {
      const gained = 100 * comboRef.current;
      scoreRef.current += gained;
      comboRef.current = Math.min(6, comboRef.current + 1);
      setScore(scoreRef.current);
      setCombo(comboRef.current);
    } else {
      // Locked a valid user request by mistake: reset combo
      comboRef.current = 1;
      setCombo(1);
    }
  };

  return (
    <SpotlightCard enableTilt={false} className="h-full">
      <div className="flex h-full flex-col justify-between rounded-[15px] bg-[#0B1020] p-5 text-[#F8FAFC] sm:p-6">
        {/* Header */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[10px] text-cyan-300">
                <Zap className="h-3 w-3" />
                GAME 01 • SURGETICKET TRIBUTE
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#F8FAFC]">
                SurgeLock Defense
              </h2>
              <p className="mt-1 text-xs text-[#94A3B8]">
                Click pulsing <span className="font-mono text-rose-300">DUP</span>{" "}
                collision packets to fire Atomic Locks before they double-book
                the 4-node cluster. Let green{" "}
                <span className="font-mono text-emerald-300">OK</span> requests
                pass!
              </p>
            </div>

            <button
              type="button"
              onClick={startGame}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-4 py-2 font-mono text-xs font-semibold text-white shadow-[0_0_20px_rgba(99,102,241,0.3)] transition hover:brightness-110"
            >
              {phase === "playing" ? (
                <>
                  <RotateCcw className="h-3.5 w-3.5" />
                  Restart
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" />
                  {phase === "gameover" ? "Play Again" : "Start Defense"}
                </>
              )}
            </button>
          </div>

          {/* Telemetry HUD */}
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-5">
            <div className="rounded-lg border border-white/[0.08] bg-black/40 px-3 py-2">
              <p className="font-mono text-[10px] text-[#94A3B8]">TIME</p>
              <p className="font-mono text-sm font-bold text-[#F8FAFC]">
                {timeLeft}s
              </p>
            </div>
            <div className="rounded-lg border border-white/[0.08] bg-black/40 px-3 py-2">
              <p className="font-mono text-[10px] text-[#94A3B8]">SCORE</p>
              <p className="font-mono text-sm font-bold text-cyan-300">
                {score}
              </p>
            </div>
            <div className="rounded-lg border border-white/[0.08] bg-black/40 px-3 py-2">
              <p className="font-mono text-[10px] text-[#94A3B8]">COMBO</p>
              <p className="flex items-center gap-1 font-mono text-sm font-bold text-amber-300">
                <Flame className="h-3.5 w-3.5" />
                {combo}x
              </p>
            </div>
            <div className="rounded-lg border border-white/[0.08] bg-black/40 px-3 py-2">
              <p className="font-mono text-[10px] text-[#94A3B8]">REQ / S</p>
              <p className="font-mono text-sm font-bold text-indigo-300">
                {phase === "playing" ? reqPerSec.toLocaleString() : "0"}
              </p>
            </div>
            <div className="col-span-2 rounded-lg border border-white/[0.08] bg-black/40 px-3 py-2 sm:col-span-1">
              <p className="font-mono text-[10px] text-[#94A3B8]">SHIELDS</p>
              <div className="mt-0.5 flex items-center gap-1">
                {[0, 1, 2].map((idx) => (
                  <Shield
                    key={idx}
                    className={`h-4 w-4 ${
                      idx < shields
                        ? "fill-emerald-400/30 text-emerald-400"
                        : "text-white/15"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* 4-Lane Server Arena */}
          <div className="relative mt-4 overflow-hidden rounded-xl border border-white/[0.08] bg-[#05060A] p-3">
            <div className="space-y-2.5">
              {[0, 1, 2, 3].map((lane) => {
                const lanePackets = packets.filter((p) => p.lane === lane);
                const isHit = flashLane === lane;
                return (
                  <div
                    key={lane}
                    className={`relative flex h-12 items-center rounded-lg border px-2 transition-colors ${
                      isHit
                        ? "border-rose-500/70 bg-rose-500/15"
                        : "border-white/[0.06] bg-white/[0.02]"
                    }`}
                  >
                    {/* Packet Track */}
                    <div className="relative h-full flex-1">
                      {lanePackets.map((pkt) => (
                        <button
                          key={pkt.id}
                          type="button"
                          onClick={() => handleLockPacket(pkt)}
                          style={{ left: `${Math.min(84, pkt.progress)}%` }}
                          className={`absolute top-1/2 -translate-y-1/2 inline-flex items-center gap-1 rounded-md border px-2 py-1 font-mono text-[10px] font-bold shadow-lg transition-transform active:scale-90 ${
                            pkt.isCollision
                              ? "border-rose-400/70 bg-rose-500/25 text-rose-100 hover:bg-rose-500/40"
                              : "border-emerald-400/45 bg-emerald-500/20 text-emerald-200 hover:bg-emerald-500/30"
                          }`}
                        >
                          {pkt.isCollision && <Lock className="h-2.5 w-2.5" />}
                          <span>{pkt.txTag}</span>
                        </button>
                      ))}
                    </div>

                    {/* Server Node Target */}
                    <div className="ml-2 flex h-9 shrink-0 items-center gap-1.5 rounded-md border border-indigo-400/30 bg-indigo-500/15 px-2.5 font-mono text-[10px] text-indigo-200">
                      <Server className="h-3 w-3 text-cyan-300" />
                      <span>N-0{lane + 1}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Idle / Game Over Overlay */}
            {phase !== "playing" && (
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2.5">
                <p className="font-mono text-xs text-[#CBD5E1]">
                  {phase === "gameover"
                    ? shields <= 0
                      ? `Server Overload! Final Score: ${score}`
                      : `Surge Survived! Final Score: ${score}`
                    : "Press Start Defense to defend the cluster."}
                </p>
                <span className="inline-flex items-center gap-1 font-mono text-xs text-amber-300">
                  <Trophy className="h-3.5 w-3.5" />
                  Best: {highScore}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}

/* ============================================================================
   GAME 2: CYBER-HANGMAN: CS EDITION (JAVA OOP PROJECT TRIBUTE)
   ============================================================================ */

interface WordChallenge {
  word: string;
  hint: string;
  topic: string;
}

const CS_WORDS: WordChallenge[] = [
  {
    word: "POSTGRESQL",
    hint: "ACID-compliant relational database powering SurgeTicket transactions.",
    topic: "DBMS",
  },
  {
    word: "CONCURRENCY",
    hint: "Managing thousands of simultaneous requests safely without race conditions.",
    topic: "Systems",
  },
  {
    word: "POLYMORPHISM",
    hint: "OOP pillar allowing objects of different classes to respond via one interface.",
    topic: "Java OOP",
  },
  {
    word: "DEADLOCK",
    hint: "OS state where two or more processes wait forever for each other's lock.",
    topic: "Operating Systems",
  },
  {
    word: "ALGORITHM",
    hint: "Step-by-step deterministic procedure to solve a computational problem.",
    topic: "DSA",
  },
  {
    word: "NEURALNET",
    hint: "Layered AI architecture inspired by biological synapses.",
    topic: "Artificial Intelligence",
  },
  {
    word: "TYPESCRIPT",
    hint: "Statically typed superset of JavaScript catching bugs at compile time.",
    topic: "Full-Stack",
  },
  {
    word: "ENCAPSULATION",
    hint: "Bundling data and methods while restricting direct external mutation.",
    topic: "Java OOP",
  },
];

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const MAX_LIVES = 6;

function CyberHangman() {
  const [wordIndex, setWordIndex] = useState(0);
  const [guessed, setGuessed] = useState<string[]>([]);
  const [showHint, setShowHint] = useState(false);
  const [streak, setStreak] = useState(0);

  const challenge = CS_WORDS[wordIndex];

  const wrongGuesses = useMemo(
    () => guessed.filter((ch) => !challenge.word.includes(ch)),
    [guessed, challenge.word]
  );

  const livesLeft = Math.max(0, MAX_LIVES - wrongGuesses.length);
  const isWon = challenge.word
    .split("")
    .every((ch) => guessed.includes(ch));
  const isLost = livesLeft <= 0 && !isWon;

  const guessLetter = useCallback(
    (letter: string) => {
      if (isWon || isLost) return;
      if (guessed.includes(letter)) return;
      const next = [...guessed, letter];
      setGuessed(next);

      const nowWon = challenge.word.split("").every((c) => next.includes(c));
      const nowWrong = next.filter((c) => !challenge.word.includes(c)).length;
      if (nowWon) {
        setStreak((s) => s + 1);
      } else if (nowWrong >= MAX_LIVES) {
        setStreak(0);
      }
    },
    [challenge.word, guessed, isLost, isWon]
  );

  const nextChallenge = () => {
    setWordIndex((prev) => (prev + 1) % CS_WORDS.length);
    setGuessed([]);
    setShowHint(false);
  };

  // Physical keyboard support
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      const key = e.key.toUpperCase();
      if (ALPHABET.includes(key)) {
        guessLetter(key);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [guessLetter]);

  return (
    <SpotlightCard enableTilt={false} className="h-full">
      <div className="flex h-full flex-col justify-between rounded-[15px] bg-[#0B1020] p-5 text-[#F8FAFC] sm:p-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/35 bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[10px] text-indigo-300">
                <Gamepad2 className="h-3 w-3" />
                GAME 02 • JAVA HANGMAN TRIBUTE
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#F8FAFC]">
                Cyber-Hangman: CS Edition
              </h2>
              <p className="mt-1 font-mono text-[11px] text-cyan-300">
                Topic: {challenge.topic} • Win Streak: {streak}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowHint((h) => !h)}
                className="inline-flex items-center gap-1 rounded-xl border border-amber-400/35 bg-amber-500/10 px-3 py-1.5 font-mono text-[11px] text-amber-200 transition hover:bg-amber-500/20"
              >
                <HelpCircle className="h-3.5 w-3.5" />
                Hint
              </button>
              <button
                type="button"
                onClick={nextChallenge}
                className="inline-flex items-center gap-1 rounded-xl border border-white/[0.12] bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] text-[#E2E8F0] transition hover:border-cyan-400/40"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Next Term
              </button>
            </div>
          </div>

          {/* 6 Animated Cyber-Node Lives */}
          <div className="mt-4 flex items-center justify-between rounded-xl border border-white/[0.08] bg-black/40 px-4 py-2.5">
            <span className="font-mono text-[11px] text-[#94A3B8]">
              CYBER NODES ONLINE ({livesLeft}/{MAX_LIVES})
            </span>
            <div className="flex items-center gap-2">
              {Array.from({ length: MAX_LIVES }, (_, idx) => {
                const alive = idx < livesLeft;
                return (
                  <motion.span
                    key={idx}
                    animate={{ scale: alive ? 1 : 0.78 }}
                    className={`h-3 w-3 rounded-full transition-colors ${
                      alive
                        ? "bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.7)]"
                        : "bg-rose-500/30 ring-1 ring-rose-500/50"
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* Hint Box */}
          {showHint && (
            <p className="mt-3 rounded-lg border border-amber-400/25 bg-amber-500/10 px-3 py-2 text-xs text-amber-100">
              Clue: {challenge.hint}
            </p>
          )}

          {/* Masked Word Slots */}
          <div className="my-5 flex flex-wrap justify-center gap-1.5 sm:gap-2">
            {challenge.word.split("").map((letter, idx) => {
              const revealed = guessed.includes(letter) || isLost;
              return (
                <span
                  key={`${letter}-${idx}`}
                  className={`flex h-10 w-8 items-center justify-center rounded-lg border font-mono text-base font-bold sm:h-11 sm:w-9 ${
                    isLost && !guessed.includes(letter)
                      ? "border-rose-500/40 bg-rose-500/10 text-rose-300"
                      : revealed
                      ? "border-cyan-400/50 bg-cyan-500/15 text-cyan-200"
                      : "border-white/[0.1] bg-black/40 text-transparent"
                  }`}
                >
                  {revealed ? letter : "_"}
                </span>
              );
            })}
          </div>

          {/* Status Banner */}
          {(isWon || isLost) && (
            <div
              className={`mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border px-4 py-2.5 text-xs font-medium ${
                isWon
                  ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-200"
                  : "border-rose-400/40 bg-rose-500/15 text-rose-200"
              }`}
            >
              <span>
                {isWon
                  ? `Decrypted "${challenge.word}" cleanly! Streak: ${streak}`
                  : `Nodes depleted! The term was "${challenge.word}".`}
              </span>
              <button
                type="button"
                onClick={nextChallenge}
                className="rounded-lg bg-white/15 px-3 py-1 font-mono text-[11px] font-semibold text-white hover:bg-white/25"
              >
                Next Challenge →
              </button>
            </div>
          )}

          {/* On-Screen Neon Keyboard */}
          <div className="grid grid-cols-7 gap-1.5 sm:grid-cols-9">
            {ALPHABET.map((letter) => {
              const used = guessed.includes(letter);
              const correct = used && challenge.word.includes(letter);
              const wrong = used && !challenge.word.includes(letter);
              return (
                <button
                  key={letter}
                  type="button"
                  disabled={used || isWon || isLost}
                  onClick={() => guessLetter(letter)}
                  className={`rounded-lg border py-2 font-mono text-xs font-bold transition ${
                    correct
                      ? "border-emerald-400/50 bg-emerald-500/20 text-emerald-200"
                      : wrong
                      ? "border-rose-500/25 bg-rose-500/10 text-rose-400/50"
                      : "border-white/[0.1] bg-white/[0.04] text-[#E2E8F0] hover:border-cyan-400/50 hover:bg-cyan-500/15"
                  } disabled:cursor-not-allowed`}
                >
                  {letter}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}

export function ArcadeGames() {
  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
      <SurgeLockDefense />
      <CyberHangman />
    </div>
  );
}

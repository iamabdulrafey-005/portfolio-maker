"use client";

import { useState } from "react";
import { Terminal } from "lucide-react";
import { SpotlightCard } from "./SpotlightCard";

type CommandKey = "whoami" | "research" | "stack" | "certs" | "contact";

interface TerminalEntry {
  cmd: string;
  lines: string[];
}

const PRESET_OUTPUTS: Record<CommandKey, string[]> = {
  whoami: [
    "Abdul Rafay — 5th-Semester BSCS Student @ Qarshi University, Lahore",
    "Track: Systems Programming, High-Concurrency Backends & Full-Stack Web",
    "Status: Open to 2027 International Research Placements & SWE Internships",
    "Medium of Instruction: English (Fluent) • Native: Urdu",
  ],
  research: [
    "[1] Artificial Intelligence & AI-Assisted Engineering",
    "[2] High-Concurrency Backend & Database Architecture (Atomic Locks / ACID)",
    "[3] Full-Stack Web Engineering & Interactive UI/UX (Next.js / React)",
    "[4] Cybersecurity Foundations & Systems Programming (OS / C++ / Java)",
  ],
  stack: [
    "Frontend : React, Next.js, JavaScript (ES6+), HTML5, CSS3, Responsive UI",
    "Backend  : Node.js, Express, PostgreSQL, Redis, MongoDB, REST APIs",
    "Core CS  : C++, C, Java (OOP, Swing), DSA, Operating Systems, DBMS",
    "Tooling  : Git, GitHub, Vercel CI/CD, Trello, VS Code, XAMPP, Shopify",
  ],
  certs: [
    "Google • Foundations of Cybersecurity     [Coursera: ZIE8KEN3BPHX]",
    "Google • Introduction to AI               [Coursera: EWZ2GR2QZ76Y]",
    "Google • Maximize Productivity With AI    [Coursera: PEYPWXTHDX0W]",
  ],
  contact: [
    "Personal : iamabdulrafayy@gmail.com",
    "Academic : 24l-0043@qu.edu.pk",
    "Phone    : +92 318 4504766",
    "GitHub   : github.com/iamabdulrafey-005",
    "LinkedIn : linkedin.com/in/abdul-rafay2005",
  ],
};

const COMMAND_PILLS: CommandKey[] = [
  "whoami",
  "research",
  "stack",
  "certs",
  "contact",
];

export function MiniTerminal({ professorMode }: { professorMode: boolean }) {
  const [history, setHistory] = useState<TerminalEntry[]>([
    {
      cmd: "whoami",
      lines: PRESET_OUTPUTS.whoami,
    },
  ]);
  const [inputValue, setInputValue] = useState("");

  const executeCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      setHistory([]);
      return;
    }

    if (cmd === "help") {
      setHistory((prev) => [
        ...prev.slice(-3),
        {
          cmd,
          lines: [
            "Available commands: whoami, research, stack, certs, contact, clear",
          ],
        },
      ]);
      return;
    }

    if (cmd in PRESET_OUTPUTS) {
      setHistory((prev) => [
        ...prev.slice(-3),
        { cmd, lines: PRESET_OUTPUTS[cmd as CommandKey] },
      ]);
      return;
    }

    setHistory((prev) => [
      ...prev.slice(-3),
      {
        cmd,
        lines: [
          `command not found: ${cmd}. Try: whoami | research | stack | certs | contact | clear`,
        ],
      },
    ]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeCommand(inputValue);
    setInputValue("");
  };

  return (
    <SpotlightCard
      enableTilt={!professorMode}
      spotlightColor="rgba(34, 211, 238, 0.2)"
      className="h-full"
    >
      <div className="flex h-full flex-col justify-between rounded-[15px] bg-[#0B1020] p-5 text-[#F8FAFC] sm:p-6">
        <div>
          {/* Terminal Window Header */}
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-xs text-[#94A3B8]">
                <Terminal className="h-3.5 w-3.5 text-cyan-300" />
                rafay@qu-lahore:~
              </span>
            </div>
            <span className="rounded-md border border-cyan-400/25 bg-cyan-500/10 px-2 py-0.5 font-mono text-[10px] text-cyan-300">
              CS SHELL
            </span>
          </div>

          {/* Preset Command Chips */}
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {COMMAND_PILLS.map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => executeCommand(cmd)}
                className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-cyan-300 transition hover:border-cyan-400/40 hover:bg-cyan-500/10"
              >
                $ {cmd}
              </button>
            ))}
          </div>

          {/* Output Log */}
          <div className="mt-4 space-y-3 font-mono text-xs leading-relaxed">
            {history.length === 0 ? (
              <p className="text-[#64748B]">
                Terminal cleared. Click a command chip above or type{" "}
                <span className="text-cyan-300">help</span>.
              </p>
            ) : (
              history.map((entry, idx) => (
                <div key={`${entry.cmd}-${idx}`} className="space-y-1">
                  <p className="text-indigo-300">
                    <span className="text-emerald-400">➜</span> ~ {entry.cmd}
                  </p>
                  {entry.lines.map((line, lIdx) => (
                    <p key={lIdx} className="pl-3 text-[#CBD5E1]">
                      {line}
                    </p>
                  ))}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Interactive Prompt Input */}
        <form
          onSubmit={handleSubmit}
          className="mt-4 flex items-center gap-2 border-t border-white/[0.08] pt-3 font-mono text-xs"
        >
          <span className="text-emerald-400">$</span>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="type command (e.g. research, stack, certs)..."
            aria-label="Interactive terminal command input"
            className="w-full bg-transparent text-[#F8FAFC] placeholder-[#64748B] focus:outline-none"
          />
        </form>
      </div>
    </SpotlightCard>
  );
}

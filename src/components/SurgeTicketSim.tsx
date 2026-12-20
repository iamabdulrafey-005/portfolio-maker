"use client";

import { useEffect, useRef, useState } from "react";
import { Activity, Lock, RotateCcw, ShieldCheck, Zap } from "lucide-react";

type SeatState = "available" | "holding" | "locked";

interface SeatNode {
  id: string;
  state: SeatState;
  txId?: string;
}

const TOTAL_SEATS = 24;

const INITIAL_SEATS: SeatNode[] = Array.from({ length: TOTAL_SEATS }, (_, idx) => ({
  id: `S-${String(idx + 1).padStart(2, "0")}`,
  state: "available",
}));

export function SurgeTicketSim() {
  const [seats, setSeats] = useState<SeatNode[]>(INITIAL_SEATS);
  const [running, setRunning] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [requests, setRequests] = useState(0);
  const [rejected, setRejected] = useState(0);
  const [logs, setLogs] = useState<string[]>([
    "IDLE • Redis SET NX + PostgreSQL SERIALIZABLE guard armed (24 seats)",
  ]);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const resetSim = () => {
    clearTimers();
    setRunning(false);
    setCompleted(false);
    setSeats(INITIAL_SEATS);
    setRequests(0);
    setRejected(0);
    setLogs([
      "IDLE • Redis SET NX + PostgreSQL SERIALIZABLE guard armed (24 seats)",
    ]);
  };

  const runSimulation = () => {
    clearTimers();
    setRunning(true);
    setCompleted(false);
    setSeats(INITIAL_SEATS);
    setRequests(0);
    setRejected(0);
    setLogs(["SURGE START • Dispatching 5,000 concurrent booking threads..."]);

    for (let i = 0; i < TOTAL_SEATS; i++) {
      const t1 = window.setTimeout(() => {
        const txCode = `TX-${2040 + i * 13}`;
        const seatLabel = `S-${String(i + 1).padStart(2, "0")}`;
        const reqBurst = Math.round(((i + 1) / TOTAL_SEATS) * 5000);
        const rejBurst = reqBurst - (i + 1);

        setRequests(reqBurst);
        setRejected(rejBurst);
        setSeats((prev) =>
          prev.map((s, idx) =>
            idx === i ? { ...s, state: "holding", txId: txCode } : s
          )
        );
        setLogs((prev) => [
          `[LOCK] ${txCode} acquired Redis SET NX on ${seatLabel} (TTL 300s)`,
          `[GUARD] ${Math.floor(5000 / TOTAL_SEATS) - 1} colliding requests rejected (HTTP 409)`,
          ...prev.slice(0, 3),
        ]);

        const t2 = window.setTimeout(() => {
          setSeats((prev) =>
            prev.map((s, idx) =>
              idx === i ? { ...s, state: "locked", txId: txCode } : s
            )
          );
          if (i === TOTAL_SEATS - 1) {
            setRunning(false);
            setCompleted(true);
            setLogs((prev) => [
              `[COMMIT] All 24/24 seats ACID-committed • 4,976 collisions blocked • 0 double-bookings`,
              ...prev.slice(0, 3),
            ]);
          }
        }, 90);
        timersRef.current.push(t2);
      }, i * 75);
      timersRef.current.push(t1);
    }
  };

  const committedCount = seats.filter((s) => s.state === "locked").length;

  return (
    <div className="mt-5 rounded-xl border border-cyan-400/30 bg-[#0B1020] p-4 text-[#F8FAFC] shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-500/15 text-cyan-300">
            <Activity className="h-3.5 w-3.5" />
          </span>
          <div>
            <p className="font-mono text-xs font-semibold text-[#F8FAFC]">
              SurgeTicket Concurrency Mini-Lab (24 Seats)
            </p>
            <p className="font-mono text-[10px] text-[#94A3B8]">
              Atomic Redis Locks + PostgreSQL Transaction Isolation
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={runSimulation}
            disabled={running}
            className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/40 bg-cyan-500/15 px-3 py-1.5 font-mono text-[11px] font-semibold text-cyan-200 transition hover:bg-cyan-500/25 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Zap className="h-3 w-3 text-amber-300" />
            {running
              ? "Simulating 5,000 Users..."
              : completed
              ? "Replay 5,000-User Surge"
              : "Simulate 5,000 Concurrent Users"}
          </button>

          {(running || completed) && (
            <button
              type="button"
              onClick={resetSim}
              aria-label="Reset concurrency simulation"
              className="rounded-lg border border-white/[0.08] bg-white/[0.03] p-1.5 text-[#94A3B8] transition hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Live Metrics */}
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-2">
          <p className="font-mono text-[10px] text-[#94A3B8]">Requests</p>
          <p className="font-mono text-sm font-bold text-[#F8FAFC]">
            {requests.toLocaleString()}
          </p>
        </div>
        <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-2">
          <p className="font-mono text-[10px] text-[#94A3B8]">Redis Locks</p>
          <p className="font-mono text-sm font-bold text-cyan-300">
            {committedCount} / {TOTAL_SEATS}
          </p>
        </div>
        <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-2">
          <p className="font-mono text-[10px] text-[#94A3B8]">409 Blocked</p>
          <p className="font-mono text-sm font-bold text-indigo-300">
            {rejected.toLocaleString()}
          </p>
        </div>
        <div className="rounded-lg border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-2">
          <p className="font-mono text-[10px] text-emerald-300">
            Double-Bookings
          </p>
          <p className="flex items-center gap-1 font-mono text-sm font-bold text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5" />0
          </p>
        </div>
      </div>

      {/* 24-Seat Atomic Matrix */}
      <div className="mt-3 grid grid-cols-4 gap-1.5 sm:grid-cols-6 md:grid-cols-8">
        {seats.map((seat) => {
          const style =
            seat.state === "locked"
              ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-200"
              : seat.state === "holding"
              ? "border-cyan-400/60 bg-cyan-500/25 text-cyan-100 animate-pulse"
              : "border-white/[0.08] bg-white/[0.02] text-[#64748B]";

          return (
            <div
              key={seat.id}
              className={`flex items-center justify-between rounded-md border px-2 py-1 font-mono text-[10px] transition-colors duration-200 ${style}`}
            >
              <span>{seat.id}</span>
              {seat.state !== "available" && <Lock className="h-2.5 w-2.5" />}
            </div>
          );
        })}
      </div>

      {/* Transaction Telemetry Feed */}
      <div className="mt-3 space-y-1 rounded-lg border border-white/[0.06] bg-[#05060A] px-3 py-2 font-mono text-[10px] text-[#94A3B8]">
        {logs.map((line, i) => (
          <p
            key={i}
            className={`truncate ${
              i === 0 ? "text-cyan-300" : "text-[#64748B]"
            }`}
          >
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}

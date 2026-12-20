"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Send, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const QUICK_PROMPTS = [
  "Hi Abdul Rafay, I'd like to discuss a 2027 research opportunity.",
  "Hi Abdul Rafay, reaching out regarding a Software Engineering internship.",
  "Hi Abdul Rafay, let's connect about a Full-Stack / SurgeTicket project.",
];

export function WhatsAppWidget() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState(QUICK_PROMPTS[0]);

  const waUrl = `${PROFILE.contact.whatsapp}?text=${encodeURIComponent(
    text.trim() || "Hi Abdul Rafay, I saw your portfolio and would like to connect."
  )}`;

  return (
    <div className="fixed bottom-5 right-5 z-[90]">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.18 }}
            style={{
              backgroundColor: "var(--card-inner)",
              borderColor: "var(--card-border)",
              color: "var(--text-main)",
            }}
            className="mb-3 w-80 overflow-hidden rounded-2xl border shadow-2xl backdrop-blur-2xl sm:w-[340px]"
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-emerald-600 px-4 py-3 text-white">
              <div className="flex items-center gap-2.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={PROFILE.contact.avatarPath}
                  alt="Abdul Rafay"
                  className="h-9 w-9 rounded-full border border-white/40 object-cover"
                />
                <div>
                  <p className="text-sm font-bold leading-tight">
                    {PROFILE.name}
                  </p>
                  <p className="flex items-center gap-1.5 text-[11px] text-emerald-100">
                    <span className="h-2 w-2 rounded-full bg-emerald-300" />
                    WhatsApp • {PROFILE.contact.phone}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close WhatsApp widget"
                className="rounded-lg p-1 text-white/80 hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="space-y-3 p-4">
              <p className="font-mono text-[10px] uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                Quick Templates
              </p>
              <div className="flex flex-wrap gap-1.5">
                {["2027 Research", "SWE Internship", "Collaboration"].map(
                  (label, idx) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setText(QUICK_PROMPTS[idx])}
                      style={{
                        backgroundColor: "var(--pill-bg)",
                        borderColor: "var(--card-border)",
                      }}
                      className="rounded-lg border px-2.5 py-1 font-mono text-[10px] font-medium transition hover:border-emerald-500/60"
                    >
                      {label}
                    </button>
                  )
                )}
              </div>

              <textarea
                rows={3}
                value={text}
                onChange={(e) => setText(e.target.value)}
                aria-label="WhatsApp message text"
                style={{
                  backgroundColor: "var(--input-bg)",
                  borderColor: "var(--card-border)",
                  color: "var(--text-main)",
                }}
                className="w-full resize-none rounded-xl border px-3 py-2 text-xs focus:border-emerald-500 focus:outline-none"
              />

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md transition hover:bg-emerald-500"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Start WhatsApp Chat</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Circular WhatsApp Button */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Chat on WhatsApp"
        title="Chat directly with Abdul Rafay on WhatsApp"
        className="group relative flex h-13 w-13 items-center justify-center rounded-full bg-emerald-500 text-white shadow-[0_8px_28px_rgba(16,185,129,0.45)] transition hover:scale-105 hover:bg-emerald-400"
      >
        <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-80" />
          <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-400" />
        </span>
        {open ? (
          <X className="h-5 w-5" />
        ) : (
          <MessageCircle className="h-6 w-6" />
        )}
      </button>
    </div>
  );
}

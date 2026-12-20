"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  Check,
  Copy,
  Download,
  ExternalLink,
  GraduationCap,
  Layers,
  Mail,
  Search,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import { CERTIFICATIONS, PROFILE } from "@/data/portfolio";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  professorMode: boolean;
  onToggleMode: () => void;
  onToast: (message: string) => void;
}

interface CommandAction {
  id: string;
  group: string;
  label: string;
  subtitle: string;
  keywords: string;
  icon: React.ReactNode;
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  professorMode,
  onToggleMode,
  onToast,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClose = useCallback(() => {
    setQuery("");
    setSelectedIndex(0);
    onClose();
  }, [onClose]);

  const actions = useMemo<CommandAction[]>(() => {
    const jump = (id: string) => {
      onClose();
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    };

    const copyText = async (id: string, text: string, label: string) => {
      try {
        await navigator.clipboard.writeText(text);
        setCopiedId(id);
        onToast(`${label} copied: ${text}`);
        setTimeout(() => setCopiedId(null), 1600);
      } catch {
        onToast(`Email: ${text}`);
      }
      onClose();
    };

    return [
      {
        id: "download-cv",
        group: "Academic Essentials",
        label: "Download Academic CV (PDF)",
        subtitle: "Abdul_Rafay_CV.pdf — Full resume & coursework",
        keywords: "cv resume pdf download academic",
        icon: <Download className="h-4 w-4 text-cyan-300" />,
        run: () => {
          const link = document.createElement("a");
          link.href = PROFILE.contact.cvPath;
          link.download = "Abdul_Rafay_CV.pdf";
          link.click();
          onClose();
        },
      },
      {
        id: "toggle-mode",
        group: "View Mode",
        label: professorMode
          ? "Switch to Showcase Mode (3D & Animations)"
          : "Switch to Professor Mode (High-Contrast CV)",
        subtitle: "Toggle between Awwwards 3D experience and academic view",
        keywords: "professor mode showcase 3d academic view",
        icon: professorMode ? (
          <Sparkles className="h-4 w-4 text-indigo-300" />
        ) : (
          <GraduationCap className="h-4 w-4 text-emerald-300" />
        ),
        run: () => {
          onToggleMode();
          onClose();
        },
      },
      {
        id: "copy-personal-email",
        group: "Contact",
        label: "Copy Personal Email",
        subtitle: PROFILE.contact.email,
        keywords: "email gmail contact copy",
        icon:
          copiedId === "copy-personal-email" ? (
            <Check className="h-4 w-4 text-emerald-400" />
          ) : (
            <Copy className="h-4 w-4 text-indigo-300" />
          ),
        run: () =>
          copyText("copy-personal-email", PROFILE.contact.email, "Email"),
      },
      {
        id: "copy-uni-email",
        group: "Contact",
        label: "Copy University Email (Qarshi University)",
        subtitle: PROFILE.contact.universityEmail,
        keywords: "university qarshi email edu contact",
        icon: <Mail className="h-4 w-4 text-cyan-300" />,
        run: () =>
          copyText(
            "copy-uni-email",
            PROFILE.contact.universityEmail,
            "University email"
          ),
      },
      {
        id: "jump-projects",
        group: "Navigate",
        label: "Jump to SurgeTicket Lab & Projects",
        subtitle: "Bento grid + live atomic lock simulator",
        keywords: "projects surgeticket crudbase java cpp",
        icon: <Layers className="h-4 w-4 text-indigo-300" />,
        run: () => jump("projects"),
      },
      {
        id: "jump-about",
        group: "Navigate",
        label: "Jump to Research Focus & CS Terminal",
        subtitle: "Bio, research pillars & interactive terminal",
        keywords: "about bio research terminal whoami",
        icon: <Terminal className="h-4 w-4 text-cyan-300" />,
        run: () => jump("about"),
      },
      {
        id: "jump-timeline",
        group: "Navigate",
        label: "Jump to Education & Experience Timeline",
        subtitle: "Qarshi University BSCS, ICS, Shopify ops",
        keywords: "education experience timeline qarshi",
        icon: <GraduationCap className="h-4 w-4 text-emerald-300" />,
        run: () => jump("timeline"),
      },
      {
        id: "open-github",
        group: "External Profiles",
        label: "Open GitHub Profile",
        subtitle: "github.com/iamabdulrafey-005",
        keywords: "github code repos open source",
        icon: <ExternalLink className="h-4 w-4 text-[#94A3B8]" />,
        run: () => {
          window.open(PROFILE.contact.github, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "open-linkedin",
        group: "External Profiles",
        label: "Open LinkedIn Profile",
        subtitle: "linkedin.com/in/abdul-rafay2005",
        keywords: "linkedin network profile",
        icon: <ExternalLink className="h-4 w-4 text-[#94A3B8]" />,
        run: () => {
          window.open(PROFILE.contact.linkedin, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      ...CERTIFICATIONS.map((cert) => ({
        id: `verify-${cert.id}`,
        group: "Verify Google Certificates",
        label: `Verify: ${cert.title}`,
        subtitle: `Coursera ID: ${cert.verifyId} (${cert.issued})`,
        keywords: `certificate google coursera verify ${cert.title.toLowerCase()}`,
        icon: <Award className="h-4 w-4 text-amber-300" />,
        run: () => {
          window.open(cert.verifyUrl, "_blank", "noopener,noreferrer");
          onClose();
        },
      })),
    ];
  }, [copiedId, onClose, onToast, onToggleMode, professorMode]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.subtitle.toLowerCase().includes(q) ||
        a.keywords.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (open) {
      const timer = window.setTimeout(() => inputRef.current?.focus(), 30);
      return () => window.clearTimeout(timer);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev + 1) % filtered.length : 0
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].run();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, filtered, selectedIndex, handleClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={handleClose}
          className="fixed inset-0 z-[100] flex items-start justify-center bg-black/70 px-4 pt-[12vh] backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0B0E14]/95 shadow-[0_24px_80px_rgba(0,0,0,0.75)] backdrop-blur-2xl"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
              <Search className="h-4 w-4 text-cyan-300" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="Type a command or search (CV, email, SurgeTicket, certificates)..."
                className="w-full bg-transparent text-sm text-[#F8FAFC] placeholder-[#64748B] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close command palette"
                className="rounded-lg border border-white/[0.08] p-1 text-[#94A3B8] hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[58vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-sm text-[#94A3B8]">
                  No matching commands for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={item.run}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition ${
                        active
                          ? "bg-indigo-500/20 ring-1 ring-indigo-400/40"
                          : "hover:bg-white/[0.04]"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03]">
                          {item.icon}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-[#F8FAFC]">
                            {item.label}
                          </p>
                          <p className="truncate font-mono text-[11px] text-[#94A3B8]">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>
                      <span className="hidden shrink-0 rounded-md border border-white/[0.08] bg-black/40 px-2 py-0.5 font-mono text-[10px] text-[#94A3B8] sm:inline">
                        {item.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-white/[0.08] bg-black/30 px-4 py-2 font-mono text-[10px] text-[#64748B]">
              <span>↑↓ Navigate • ↵ Execute</span>
              <span>ESC Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

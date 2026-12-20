"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  Briefcase,
  Check,
  Copy,
  Cpu,
  Download,
  ExternalLink,
  Gamepad2,
  GraduationCap,
  Home,
  Layers,
  Mail,
  MessageSquare,
  Search,
  Sparkles,
  User,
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
  const router = useRouter();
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
    const go = (route: string) => {
      handleClose();
      router.push(route);
    };

    const copyText = async (id: string, text: string, label: string) => {
      try {
        await navigator.clipboard.writeText(text);
        setCopiedId(id);
        onToast(`${label} copied: ${text}`);
        setTimeout(() => setCopiedId(null), 1600);
      } catch {
        onToast(`${label}: ${text}`);
      }
      handleClose();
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
          handleClose();
        },
      },
      {
        id: "toggle-mode",
        group: "View Mode",
        label: professorMode
          ? "Switch to Showcase Mode (3D Starfield & Arcade)"
          : "Switch to Professor Mode (Distraction-Free CV)",
        subtitle: "Disable cursor, 3D starfield & transitions for fast review",
        keywords: "professor mode showcase 3d academic view",
        icon: professorMode ? (
          <Sparkles className="h-4 w-4 text-indigo-300" />
        ) : (
          <GraduationCap className="h-4 w-4 text-emerald-300" />
        ),
        run: () => {
          onToggleMode();
          handleClose();
        },
      },
      {
        id: "nav-home",
        group: "Pages",
        label: "Go to Home",
        subtitle: "Hero, live stats, portrait & dual-row marquee",
        keywords: "home start hero",
        icon: <Home className="h-4 w-4 text-indigo-300" />,
        run: () => go("/"),
      },
      {
        id: "nav-about",
        group: "Pages",
        label: "Go to 01 / About",
        subtitle: "Portrait, mono profile table, milestones & CS shell",
        keywords: "about bio milestones qarshi",
        icon: <User className="h-4 w-4 text-cyan-300" />,
        run: () => go("/about"),
      },
      {
        id: "nav-projects",
        group: "Pages",
        label: "Go to 02 / Projects & SurgeTicket Lab",
        subtitle: "24-seat concurrency simulator & engineering builds",
        keywords: "projects surgeticket crudbase java cpp",
        icon: <Layers className="h-4 w-4 text-indigo-300" />,
        run: () => go("/projects"),
      },
      {
        id: "nav-skills",
        group: "Pages",
        label: "Go to 03 / Skills",
        subtitle: "Categorized proficiency bars across Full-Stack & Core CS",
        keywords: "skills stack react nextjs postgres cpp java",
        icon: <Cpu className="h-4 w-4 text-cyan-300" />,
        run: () => go("/skills"),
      },
      {
        id: "nav-experience",
        group: "Pages",
        label: "Go to 04 / Experience",
        subtitle: "Shopify Store Manager (+40% growth) & SurgeTicket Architect",
        keywords: "experience shopify seo surgeticket",
        icon: <Briefcase className="h-4 w-4 text-emerald-300" />,
        run: () => go("/experience"),
      },
      {
        id: "nav-education",
        group: "Pages",
        label: "Go to 05 / Education & Certifications",
        subtitle: "Qarshi University BSCS, Punjab College ICS & Google Certs",
        keywords: "education degree coursework google coursera",
        icon: <GraduationCap className="h-4 w-4 text-indigo-300" />,
        run: () => go("/education"),
      },
      {
        id: "nav-arcade",
        group: "Pages",
        label: "Go to 06 / CS Arcade (Play Mini-Games)",
        subtitle: "SurgeLock Defense & Cyber-Hangman: CS Edition",
        keywords: "arcade game play hangman surgeticket miniproject",
        icon: <Gamepad2 className="h-4 w-4 text-cyan-300" />,
        run: () => go("/arcade"),
      },
      {
        id: "nav-contact",
        group: "Pages",
        label: "Go to 07 / Contact",
        subtitle: "Direct email, university email, WhatsApp & message form",
        keywords: "contact email whatsapp form",
        icon: <Mail className="h-4 w-4 text-emerald-300" />,
        run: () => go("/contact"),
      },
      {
        id: "copy-personal-email",
        group: "Quick Copy",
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
        group: "Quick Copy",
        label: "Copy University Email",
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
        id: "open-whatsapp",
        group: "External Profiles",
        label: "Chat on WhatsApp",
        subtitle: PROFILE.contact.phone,
        keywords: "whatsapp phone message",
        icon: <MessageSquare className="h-4 w-4 text-emerald-300" />,
        run: () => {
          window.open(PROFILE.contact.whatsapp, "_blank", "noopener,noreferrer");
          handleClose();
        },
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
          handleClose();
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
          handleClose();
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
          handleClose();
        },
      })),
    ];
  }, [copiedId, handleClose, onToast, onToggleMode, professorMode, router]);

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
          className="fixed inset-0 z-[100] flex items-start justify-center bg-black/75 px-4 pt-[11vh] backdrop-blur-sm"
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
            style={{
              backgroundColor: "var(--card-inner)",
              borderColor: "var(--card-border)",
              color: "var(--text-main)",
            }}
            className="w-full max-w-xl overflow-hidden rounded-2xl border shadow-2xl backdrop-blur-2xl"
          >
            <div
              style={{ borderColor: "var(--card-border)" }}
              className="flex items-center gap-3 border-b px-4 py-3.5"
            >
              <Search className="h-4 w-4" style={{ color: "var(--accent-1)" }} />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="Jump to page, play CS Arcade, copy email, or verify certs..."
                style={{ color: "var(--text-main)" }}
                className="w-full bg-transparent text-sm placeholder-[#64748B] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close command palette"
                style={{
                  borderColor: "var(--card-border)",
                  color: "var(--text-muted)",
                }}
                className="rounded-lg border p-1"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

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
                      style={{
                        backgroundColor: active ? "var(--wash-1)" : "transparent",
                        borderColor: active ? "var(--accent-1)" : "transparent",
                      }}
                      className="flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          style={{
                            backgroundColor: "var(--pill-bg)",
                            borderColor: "var(--card-border)",
                          }}
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border"
                        >
                          {item.icon}
                        </span>
                        <div className="min-w-0">
                          <p
                            style={{ color: "var(--text-main)" }}
                            className="truncate text-sm font-medium"
                          >
                            {item.label}
                          </p>
                          <p
                            style={{ color: "var(--text-muted)" }}
                            className="truncate font-mono text-[11px]"
                          >
                            {item.subtitle}
                          </p>
                        </div>
                      </div>
                      <span
                        style={{
                          backgroundColor: "var(--pill-bg)",
                          borderColor: "var(--card-border)",
                          color: "var(--text-muted)",
                        }}
                        className="hidden shrink-0 rounded-md border px-2 py-0.5 font-mono text-[10px] sm:inline"
                      >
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

"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { portfolioData } from "@/data/portfolio";

interface CommandItem {
  id: string;
  label: string;
  group: "Navigate" | "Actions" | "Links";
  hint?: string;
  action: () => void;
}

export function CommandPalette() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [toast, setToast] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };

    const onOpenEvent = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onOpenEvent);
    };
  }, []);

  useEffect(() => {
    if (open) {
      const id = window.requestAnimationFrame(() => {
        setQuery("");
        setSelectedIndex(0);
        inputRef.current?.focus();
      });
      return () => window.cancelAnimationFrame(id);
    }
  }, [open]);

  const commands = useMemo<CommandItem[]>(() => {
    const goToSection = (id: string) => {
      setOpen(false);
      if (window.location.pathname !== "/") {
        router.push(`/#${id}`);
        return;
      }
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    };

    return [
      {
        id: "nav-about",
        label: "About",
        group: "Navigate",
        hint: "#about",
        action: () => goToSection("about"),
      },
      {
        id: "nav-projects",
        label: "What I've Shipped",
        group: "Navigate",
        hint: "#projects",
        action: () => goToSection("projects"),
      },
      {
        id: "nav-videos",
        label: "Videos",
        group: "Navigate",
        hint: "#videos",
        action: () => goToSection("videos"),
      },
      {
        id: "nav-experience",
        label: "Experience",
        group: "Navigate",
        hint: "#experience",
        action: () => goToSection("experience"),
      },
      {
        id: "nav-skills",
        label: "Skills",
        group: "Navigate",
        hint: "#skills",
        action: () => goToSection("skills"),
      },
      {
        id: "nav-education",
        label: "Education",
        group: "Navigate",
        hint: "#education",
        action: () => goToSection("education"),
      },
      {
        id: "nav-certifications",
        label: "Certifications & Badges",
        group: "Navigate",
        hint: "#certifications",
        action: () => goToSection("certifications"),
      },
      {
        id: "nav-speaking",
        label: "Speaking & Workshops",
        group: "Navigate",
        hint: "/speaking",
        action: () => {
          setOpen(false);
          router.push("/speaking");
        },
      },
      {
        id: "act-theme",
        label: "Toggle Dark / Light Theme",
        group: "Actions",
        hint: "Theme",
        action: () => {
          const nextDark = !document.documentElement.classList.contains("dark");
          document.documentElement.classList.toggle("dark", nextDark);
          localStorage.setItem("theme", nextDark ? "dark" : "light");
          setOpen(false);
        },
      },
      {
        id: "act-copy-email",
        label: `Copy Email (${portfolioData.email})`,
        group: "Actions",
        hint: "Clipboard",
        action: async () => {
          try {
            await navigator.clipboard.writeText(portfolioData.email);
            setToast("Email copied to clipboard!");
            window.setTimeout(() => setToast(""), 2000);
          } catch {
            // ignore
          }
          setOpen(false);
        },
      },
      ...portfolioData.socials
        .filter((s) => s.href.startsWith("http"))
        .map((s) => ({
          id: `link-${s.label}`,
          label: `Open ${s.label}`,
          group: "Links" as const,
          hint: "↗",
          action: () => {
            setOpen(false);
            window.open(s.href, "_blank", "noreferrer");
          },
        })),
      {
        id: "link-blog",
        label: "Open Blog",
        group: "Links",
        hint: "↗",
        action: () => {
          setOpen(false);
          window.open(portfolioData.blogUrl, "_blank", "noreferrer");
        },
      },
    ];
  }, [router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q) ||
        (c.hint && c.hint.toLowerCase().includes(q))
    );
  }, [commands, query]);

  const safeIndex = filtered.length > 0 ? Math.min(selectedIndex, filtered.length - 1) : 0;

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (filtered.length > 0) {
        setSelectedIndex((prev) => (prev + 1) % filtered.length);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (filtered.length > 0) {
        setSelectedIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
      }
    } else if (e.key === "Enter" && filtered[safeIndex]) {
      e.preventDefault();
      filtered[safeIndex].action();
    }
  };

  return (
    <>
      {toast && (
        <div className="fixed bottom-5 left-1/2 z-[70] -translate-x-1/2 rounded-full border border-dashed border-edge bg-background px-4 py-1.5 font-mono text-xs text-foreground shadow-md">
          {toast}
        </div>
      )}

      {open && (
        <div
          className="fixed inset-0 z-[65] flex items-start justify-center bg-black/60 px-4 pt-[15vh] backdrop-blur-xs"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-xl border border-dashed border-edge bg-background shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 border-b border-dashed border-edge px-3.5 py-2.5">
              <span className="font-mono text-xs text-muted-foreground">&gt;_</span>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Type a command or jump to section..."
                className="flex-1 bg-transparent font-mono text-sm text-foreground outline-none placeholder:text-muted-foreground"
              />
              <kbd className="rounded border border-edge px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                ESC
              </kbd>
            </div>

            <div className="max-h-72 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-6 text-center font-mono text-xs text-muted-foreground">
                  No matching commands.
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const active = idx === safeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={item.action}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-left font-mono text-xs transition-colors ${
                        active
                          ? "bg-zinc-100 text-foreground dark:bg-zinc-800/80"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] tracking-wider uppercase opacity-60">
                          {item.group}
                        </span>
                        <span className="text-foreground">{item.label}</span>
                      </div>
                      {item.hint && (
                        <span className="text-[11px] text-muted-foreground">
                          {item.hint}
                        </span>
                      )}
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-dashed border-edge px-3.5 py-2 font-mono text-[11px] text-muted-foreground">
              <span>↑↓ navigate · ↵ select</span>
              <span>⌘K to toggle</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

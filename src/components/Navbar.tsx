"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { MoonIcon, SunIcon } from "./icons";

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

function ScrambleBrand({ text }: { text: string }) {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    let iteration = 0;
    const interval = window.setInterval(() => {
      setDisplay(
        text
          .split("")
          .map((char, index) => {
            if (index < iteration) return text[index];
            if (char === " ") return " ";
            return SCRAMBLE_CHARS[
              Math.floor(Math.random() * SCRAMBLE_CHARS.length)
            ];
          })
          .join("")
      );
      iteration += 1 / 2;
      if (iteration >= text.length) {
        window.clearInterval(interval);
        setDisplay(text);
      }
    }, 48);

    return () => window.clearInterval(interval);
  }, [text]);

  return (
    <span
      className="font-pixel text-lg leading-none sm:text-xl"
      aria-label={text}
      role="text"
    >
      {display}
    </span>
  );
}

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Videos", href: "/#videos" },
  { label: "Speaking", href: "/speaking" },
];

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleTheme = () => {
    const nextDark = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", nextDark);
    localStorage.setItem("theme", nextDark ? "dark" : "light");
  };

  return (
    <header className="sticky top-0 z-50 bg-background pt-2">
      <div className="screen-line-before screen-line-after flex h-12 items-center justify-between gap-2 border-x border-edge px-3 sm:gap-4">
        <Link className="flex items-center" href="/">
          <ScrambleBrand text={portfolioData.brand} />
        </Link>

        <div className="flex-1" />

        <nav className="hidden items-center gap-4 sm:flex">
          {navLinks.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`font-mono text-sm font-medium transition-colors ${
                  active
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() =>
              window.dispatchEvent(new CustomEvent("open-command-palette"))
            }
            aria-label="Open command palette"
            title="Command Palette (⌘K)"
            className="hidden cursor-pointer items-center gap-1 rounded-md border border-edge px-2 py-1 font-mono text-[11px] text-muted-foreground transition-colors hover:bg-zinc-100 hover:text-foreground sm:inline-flex dark:hover:bg-zinc-800"
          >
            <span>⌘K</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Theme Toggle"
            className="inline-flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-zinc-100 hover:text-foreground dark:hover:bg-zinc-800"
          >
            <SunIcon className="hidden dark:block" />
            <MoonIcon className="block dark:hidden" />
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            aria-expanded={menuOpen}
            className="inline-flex size-8 items-center justify-center rounded-lg text-foreground hover:bg-zinc-100 sm:hidden dark:hover:bg-zinc-800"
          >
            <div className="relative h-[11px] w-4" aria-hidden="true">
              <span
                className={`absolute left-0 h-[1.5px] w-full rounded-full bg-foreground transition-all ${
                  menuOpen ? "top-[4.75px] rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-[4.75px] h-[1.5px] w-full rounded-full bg-foreground transition-opacity ${
                  menuOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 h-[1.5px] w-full rounded-full bg-foreground transition-all ${
                  menuOpen ? "top-[4.75px] -rotate-45" : "top-[9.5px]"
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="screen-line-after flex flex-col gap-2 border-x border-edge bg-background px-4 py-3 sm:hidden">
          {navLinks.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`py-1 font-mono text-sm font-medium transition-colors ${
                  active
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}

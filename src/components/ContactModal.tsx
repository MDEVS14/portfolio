"use client";

import { useEffect, useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { ExternalLinkIcon, MailIcon } from "./icons";

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export function ContactModal({ open, onClose }: ContactModalProps) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const gmailComposeUrl = (subjectText?: string, bodyText?: string) => {
    const params = new URLSearchParams({
      view: "cm",
      fs: "1",
      to: portfolioData.email,
    });
    if (subjectText) params.set("su", subjectText);
    if (bodyText) params.set("body", bodyText);
    return `https://mail.google.com/mail/?${params.toString()}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

    if (!accessKey) {
      const subject = `Portfolio inquiry from ${name || "Visitor"}`;
      const body = `From: ${name} (${senderEmail})\n\n${message}`;
      window.open(gmailComposeUrl(subject, body), "_blank", "noreferrer");
      setStatus("sent");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          name,
          email: senderEmail,
          message,
          subject: `Portfolio inquiry from ${name}`,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("sent");
        setName("");
        setSenderEmail("");
        setMessage("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
    >
      <div
        className="w-full max-w-md rounded-xl border border-dashed border-edge bg-background p-5 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-dashed border-edge pb-3">
          <div className="flex items-center gap-2">
            <MailIcon />
            <h3
              id="contact-modal-title"
              className="font-pixel text-2xl font-semibold"
            >
              Get in Touch
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-md px-2 py-1 font-mono text-xs text-muted-foreground transition-colors hover:bg-zinc-100 hover:text-foreground dark:hover:bg-zinc-800"
          >
            ESC
          </button>
        </div>

        {/* Direct Copy & Gmail quick actions */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={copyEmail}
            className="flex-1 truncate rounded-lg border border-edge bg-zinc-50 px-3 py-2 text-left font-mono text-xs text-foreground transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:bg-zinc-800"
          >
            {copied ? "Copied to clipboard!" : portfolioData.email}
          </button>
          <a
            href={gmailComposeUrl()}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-edge px-3 py-2 font-mono text-xs text-muted-foreground transition-colors hover:bg-zinc-50 hover:text-foreground dark:border-zinc-700 dark:hover:bg-zinc-800"
          >
            <span>Open Gmail</span>
            <ExternalLinkIcon className="size-3" />
          </a>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          <div className="space-y-1">
            <label className="block font-mono text-xs text-muted-foreground">
              Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full rounded-lg border border-edge bg-background px-3 py-2 font-mono text-xs text-foreground outline-none focus:border-foreground"
            />
          </div>

          <div className="space-y-1">
            <label className="block font-mono text-xs text-muted-foreground">
              Your Email
            </label>
            <input
              type="email"
              required
              value={senderEmail}
              onChange={(e) => setSenderEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-lg border border-edge bg-background px-3 py-2 font-mono text-xs text-foreground outline-none focus:border-foreground"
            />
          </div>

          <div className="space-y-1">
            <label className="block font-mono text-xs text-muted-foreground">
              Message
            </label>
            <textarea
              required
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Hey Manvendra, let's collaborate on..."
              className="w-full resize-none rounded-lg border border-edge bg-background px-3 py-2 font-mono text-xs text-foreground outline-none focus:border-foreground"
            />
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full rounded-lg bg-foreground px-4 py-2 font-mono text-xs font-medium text-background transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {status === "sending"
              ? "Sending..."
              : process.env.NEXT_PUBLIC_WEB3FORMS_KEY
                ? "Send Message"
                : "Send via Gmail"}
          </button>

          {status === "sent" && (
            <p className="font-mono text-xs text-green-500">
              Message ready! Thanks for reaching out.
            </p>
          )}
          {status === "error" && (
            <p className="font-mono text-xs text-red-500">
              Something went wrong—please use Open Gmail or copy the address above.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

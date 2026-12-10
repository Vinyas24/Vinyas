"use client";

import { useEffect, useRef, useState } from "react";
import { contact } from "@/styles/tokens";
import { copyText } from "@/lib/client-utils";

const LETTERS = ["V", "I", "N", "Y", "A", "S"];

export function Footer() {
  const [now, setNow] = useState<Date | null>(null);
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    setNow(new Date());
    const interval = window.setInterval(() => setNow(new Date()), 1000);
    return () => {
      window.clearInterval(interval);
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const time = now
    ? new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(now)
    : "--:--:--";

  const date = now
    ? new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        weekday: "short",
        day: "numeric",
        month: "short",
      }).format(now)
    : "—";

  const onCopy = async () => {
    const ok = await copyText(contact.email);
    if (!ok) return;
    setCopied(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="shell site-footer" aria-label="Footer">
      <div className="footer-wordmark" aria-hidden="true">
        {LETTERS.map((letter) => (
          <span key={letter}>{letter}</span>
        ))}
      </div>

      <div className="footer-grid">
        <div>
          <p className="mono-label muted">Start a conversation</p>
          <a className="footer-email" href={`mailto:${contact.email}`} style={{ marginTop: 12, display: "inline-block" }}>
            {contact.email}
          </a>
          <div style={{ display: "flex", gap: 14, marginTop: 16, alignItems: "center", flexWrap: "wrap" }}>
            <button className="text-link" type="button" onClick={onCopy} data-cursor="Copy">
              {copied ? "Copied" : "Copy email"} <span aria-hidden="true">{copied ? "✓" : "⧉"}</span>
            </button>
            <span className="mono-micro muted" role="status" aria-live="polite">
              {copied ? `${contact.email} copied` : "Replies within a day"}
            </span>
          </div>
        </div>

        <div>
          <p className="mono-label muted">Elsewhere</p>
          <div className="footer-links" style={{ marginTop: 12 }}>
            {[
              { label: "GitHub", href: contact.github, note: "code" },
              { label: "LinkedIn", href: contact.linkedin, note: "work" },
              { label: "LeetCode", href: contact.leetcode, note: "practice" },
            ].map((link) => (
              <a
                key={link.label}
                className="text-link"
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label}
                <span className="mono-micro muted" style={{ letterSpacing: 0 }}>
                  {link.note}
                </span>
                <span className="text-link__arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="mono-label muted">Bengaluru, IN</p>
          <p className="footer-clock__time" style={{ marginTop: 10 }}>
            {time}
            <span className="mono-micro muted" style={{ marginLeft: 8 }}>
              IST
            </span>
          </p>
          <p className="mono-micro muted" style={{ marginTop: 4 }}>
            {date} · UTC +5:30
          </p>
          <p className="mono-micro muted" style={{ marginTop: 16 }}>
            Usually awake.
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 Vinyas. Built by hand.</span>
        <span>Next.js · GSAP · plain CSS · no template</span>
        <a href="#top" className="text-link" style={{ borderBottom: 0, padding: 0 }}>
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}

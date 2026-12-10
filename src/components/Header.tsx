"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { contact } from "@/styles/tokens";
import { copyText } from "@/lib/client-utils";

const navItems = [
  { label: "Work", href: "#work", id: "work" },
  { label: "Path", href: "#path", id: "path" },
  { label: "Résumé", href: "#resume", id: "resume" },
];

function CopyIcon() {
  return (
    <svg className="copy-email__icon" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <rect x="1" y="3" width="7" height="8" stroke="currentColor" />
      <path d="M4 3V1h7v8H8" stroke="currentColor" />
    </svg>
  );
}

export function Header() {
  const [active, setActive] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [highlight, setHighlight] = useState({ x: 0, width: 0, opacity: 0 });
  const navRef = useRef<HTMLDivElement>(null);
  const links = useRef<Record<string, HTMLAnchorElement | null>>({});
  const timer = useRef<number | null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const mobileNav = useRef<HTMLDivElement>(null);

  const onCopy = useCallback(async () => {
    const ok = await copyText(contact.email);
    if (ok) {
      setCopied(true);
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2000);
    }
  }, []);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  useEffect(() => {
    const ids = navItems.map((item) => item.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-24% 0px -68% 0px", threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const update = () => {
      const link = active ? links.current[active] : null;
      const nav = navRef.current;
      if (!link || !nav) {
        setHighlight((h) => ({ ...h, opacity: 0 }));
        return;
      }
      setHighlight({
        x: link.offsetLeft,
        width: link.offsetWidth,
        opacity: 1,
      });
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [active]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const first = mobileNav.current?.querySelector<HTMLAnchorElement>("a");
    first?.focus({ preventScroll: true });
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    if (menuOpen) lenis?.stop();
    else lenis?.start();
    return () => lenis?.start();
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a href="#top" className="wordmark" aria-label="VINYAS26 — back to top">
          VINYAS<sup aria-hidden="true">26</sup>
        </a>

        <p className="availability">
          <span className="dot dot--pulse" aria-hidden="true" />
          <span className="availability__long">Available for roles</span>
          <span className="availability__short" aria-hidden="true">
            Available
          </span>
        </p>

        <nav className="header-nav" aria-label="Primary" ref={navRef}>
          {navItems.map((item) => (
            <a
              key={item.id}
              ref={(el) => {
                links.current[item.id] = el;
              }}
              href={item.href}
              className="header-nav__link"
              aria-current={active === item.id ? "true" : undefined}
            >
              {item.label}
            </a>
          ))}
          <span
            className="header-nav__highlight"
            aria-hidden="true"
            style={{
              transform: `translateX(${highlight.x}px)`,
              width: highlight.width,
              opacity: highlight.opacity,
            }}
          />
        </nav>

        <button
          className="copy-email"
          type="button"
          onClick={onCopy}
          data-cursor="Copy"
          aria-label={copied ? "Email address copied" : "Copy email address"}
        >
          <CopyIcon />
          <span className="copy-email__text" aria-hidden="true">
            {copied ? "Copied" : "Copy email"}
          </span>
        </button>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
          ref={menuButton}
        >
          <span className="menu-toggle__lines" aria-hidden="true" />
        </button>
      </div>

      <span className="visually-hidden" role="status" aria-live="polite">
        {copied ? `Copied ${contact.email}` : ""}
      </span>

      {menuOpen && (
        <div className="mobile-nav" id="mobile-nav" ref={mobileNav}>
          {navItems.map((item, i) => (
            <a key={item.id} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
              <span>{String(i + 1).padStart(2, "0")}</span>
            </a>
          ))}
          <div
            style={{ display: "flex", gap: 10, alignItems: "center", marginTop: 18, flexWrap: "wrap" }}
          >
            <button className="btn" type="button" onClick={onCopy}>
              {copied ? "Copied" : "Copy email"}
            </button>
            <a className="btn btn--solid" href={contact.resume} download>
              Résumé (PDF)
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

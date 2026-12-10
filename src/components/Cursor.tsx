"use client";

import { useEffect, useRef } from "react";

export function Cursor() {
  const root = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const touch = window.matchMedia("(hover: none)").matches;
    if (!fine || touch) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.body.classList.add("has-cursor");

    let x = -100;
    let y = -100;
    let rx = -100;
    let ry = -100;
    let active = false;
    let visible = false;
    let frame = 0;

    const render = () => {
      frame = 0;
      const lerp = reduced ? 1 : 0.22;
      rx += (x - rx) * lerp;
      ry += (y - ry) * lerp;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      if (label.current) label.current.style.transform = `translate3d(${Math.min(
        rx + 14,
        window.innerWidth - 180,
      )}px, ${ry + 16}px, 0)`;
      if (Math.abs(x - rx) > 0.2 || Math.abs(y - ry) > 0.2) {
        frame = requestAnimationFrame(render);
      }
    };

    const kick = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };

    const show = () => {
      if (!root.current) return;
      visible = true;
      root.current.style.opacity = "1";
    };

    const onMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      if (!visible) {
        rx = x;
        ry = y;
        show();
      }
      kick();
    };

    const onOver = (event: PointerEvent) => {
      const target = (event.target as HTMLElement | null)?.closest?.(
        "[data-cursor], a, button, input, textarea, select, [role='button']",
      ) as HTMLElement | null;
      active = Boolean(target);
      if (root.current) root.current.classList.toggle("is-active", active);
      if (label.current) {
        const text = target?.getAttribute("data-cursor") || "";
        label.current.textContent = text;
        label.current.style.opacity = text ? "1" : "0";
      }
    };

    const onLeave = () => {
      if (!root.current) return;
      visible = false;
      root.current.style.opacity = "0";
    };

    const onDown = () => {
      if (ring.current) ring.current.style.opacity = "0.55";
    };
    const onUp = () => {
      if (ring.current) ring.current.style.opacity = "1";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("blur", onLeave);

    return () => {
      cancelAnimationFrame(frame);
      document.body.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("blur", onLeave);
    };
  }, []);

  return (
    <div className="cursor" ref={root} aria-hidden="true" style={{ opacity: 0 }}>
      <div className="cursor__dot" ref={dot} />
      <div className="cursor__ring" ref={ring} />
      <div className="cursor__label" ref={label} />
    </div>
  );
}

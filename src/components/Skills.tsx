"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { skills, type SkillCategory } from "@/data/site";
import { onIdle } from "@/lib/client-utils";

gsap.registerPlugin(ScrollTrigger);

type Mode = "mess" | "grid";

type Chip = {
  id: string;
  index: number;
  label: string;
  cat: SkillCategory;
  el: HTMLButtonElement;
  w: number;
  h: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotation: number;
  targetRotation: number;
  target: { x: number; y: number } | null;
  free: boolean;
  dragging: boolean;
  pointerOffset: { x: number; y: number };
  lastPointer: { x: number; y: number; t: number };
};

type Guide = { x: number; y1: number; y2: number; gap: number };
type LabelPos = { cat: string; x: number; y: number };

const CATS: SkillCategory[] = ["Languages", "Backend", "Data", "AI + Infra"];

const SCATTER: [number, number, number][] = [
  [0.09, 0.2, -6],
  [0.29, 0.11, 4],
  [0.52, 0.19, -3],
  [0.74, 0.09, 6],
  [0.89, 0.26, -5],
  [0.16, 0.41, 5],
  [0.38, 0.34, -4],
  [0.61, 0.38, 3],
  [0.84, 0.48, -6],
  [0.06, 0.6, 4],
  [0.27, 0.57, -3],
  [0.5, 0.55, 6],
  [0.69, 0.66, -2],
  [0.92, 0.63, 5],
  [0.17, 0.8, -5],
  [0.4, 0.79, 4],
  [0.63, 0.88, -4],
  [0.86, 0.82, 3],
];

export function Skills() {
  const pinRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const floorRef = useRef<HTMLDivElement>(null);
  const chipsRef = useRef<Chip[]>([]);
  const modeRef = useRef<Mode>("mess");
  const applyModeRef = useRef<(next: Mode) => void>(() => {});
  const gridRef = useRef<Map<string, { x: number; y: number }>>(new Map());
  const sizeRef = useRef({ w: 0, h: 0 });
  const loopRef = useRef(0);
  const visibleRef = useRef(true);

  const [mode, setMode] = useState<Mode>("mess");
  const [ready, setReady] = useState(false);
  const [guides, setGuides] = useState<Guide[]>([]);
  const [labels, setLabels] = useState<LabelPos[]>([]);

  const toggleMode = useCallback(() => {
    applyModeRef.current(modeRef.current === "grid" ? "mess" : "grid");
  }, []);

  useEffect(() => {
    let dispose: (() => void) | null = null;
    const cancel = onIdle(() => {
    const floor = floorRef.current;
    const stage = stageRef.current;
    if (!floor || !stage) return;

    const motionOff = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const chipEls = Array.from(stage.querySelectorAll<HTMLButtonElement>(".skill-chip"));
    const chips: Chip[] = chipEls.map((el, index) => {
      const data = skills[index];
      return {
        id: data.label,
        index,
        label: data.label,
        cat: data.cat,
        el,
        w: el.offsetWidth,
        h: el.offsetHeight,
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        rotation: data.rotation,
        targetRotation: data.rotation,
        target: null,
        free: true,
        dragging: false,
        pointerOffset: { x: 0, y: 0 },
        lastPointer: { x: 0, y: 0, t: 0 },
      };
    });
    chipsRef.current = chips;

    const clamp = (value: number, min: number, max: number) =>
      Math.min(Math.max(value, min), Math.max(min, max));

    const scatterTarget = (chip: Chip, w: number, h: number) => {
      // Below ~620px the desktop scatter packs three tags into rows that
      // cannot hold them. Use two columns and let the row count grow.
      if (w < 620) {
        const rows = Math.ceil(chips.length / 2);
        const col = chip.index % 2;
        const row = Math.floor(chip.index / 2);
        const jitter = ((chip.index * 37) % 13) - 6;
        return {
          x: clamp(
            (col === 0 ? 0.27 : 0.73) * w + jitter,
            chip.w / 2 + 8,
            w - chip.w / 2 - 8,
          ),
          y: clamp(
            ((row + 0.5) / rows) * h + ((chip.index % 3) - 1) * 3,
            chip.h / 2 + 8,
            h - chip.h / 2 - 8,
          ),
        };
      }
      const [fx, fy] = SCATTER[chip.index % SCATTER.length];
      return {
        x: clamp(fx * w, chip.w / 2 + 10, w - chip.w / 2 - 10),
        y: clamp(fy * h, chip.h / 2 + 8, h - chip.h / 2 - 8),
      };
    };

    const place = (chip: Chip, point: { x: number; y: number }) => {
      chip.x = point.x;
      chip.y = point.y;
    };

    const renderChip = (chip: Chip) => {
      chip.el.style.transform = `translate3d(${chip.x - chip.w / 2}px, ${
        chip.y - chip.h / 2
      }px, 0) rotate(${chip.rotation}deg)`;
    };

    const computeGrid = (w: number, h: number) => {
      const mobile = w < 760;
      const cols = mobile ? 2 : 4;
      const pad = mobile ? 12 : 22;
      const gap = mobile ? 12 : 20;
      const colW = (w - pad * 2 - gap * (cols - 1)) / cols;
      const rowSlot = mobile ? 44 : Math.min(60, (h - 70) / 5);
      const labelH = 22;
      const gridMap = new Map<string, { x: number; y: number }>();
      const nextLabels: LabelPos[] = [];
      const nextGuides: Guide[] = [];

      if (!mobile) {
        const gridHeight = rowSlot * 5;
        const startY = Math.max(labelH + 34, (h - gridHeight) / 2 + 16);
        CATS.forEach((cat, ci) => {
          const x = pad + ci * (colW + gap);
          nextLabels.push({ cat, x, y: startY - labelH });
          const members = skills.filter((skill) => skill.cat === cat);
          members.forEach((skill, ri) => {
            const chip = chips.find((item) => item.id === skill.label);
            if (!chip) return;
            gridMap.set(skill.label, {
              x: x + chip.w / 2,
              y: startY + ri * rowSlot + rowSlot / 2,
            });
          });
          if (ci < cols - 1) {
            nextGuides.push({
              x: x + colW + gap / 2,
              y1: startY - labelH - 6,
              y2: startY + gridHeight - 6,
              gap,
            });
          }
        });
      } else {
        const bandH = labelH + rowSlot * 5 + 22;
        CATS.forEach((cat, ci) => {
          const col = ci % 2;
          const band = Math.floor(ci / 2);
          const x = pad + col * (colW + gap);
          const bandTop = 18 + band * bandH;
          nextLabels.push({ cat, x, y: bandTop });
          const members = skills.filter((skill) => skill.cat === cat);
          members.forEach((skill, ri) => {
            const chip = chips.find((item) => item.id === skill.label);
            if (!chip) return;
            gridMap.set(skill.label, {
              x: x + chip.w / 2,
              y: bandTop + labelH + ri * rowSlot + rowSlot / 2,
            });
          });
          if (col === 0) {
            nextGuides.push({
              x: x + colW + gap / 2,
              y1: bandTop + labelH - 6,
              y2: bandTop + bandH - 16,
              gap,
            });
          }
        });
      }

      gridRef.current = gridMap;
      setGuides(nextGuides);
      setLabels(nextLabels);
    };

    const positionAll = (w: number, h: number, forceGrid: boolean) => {
      computeGrid(w, h);
      chips.forEach((chip) => {
        if (modeRef.current === "grid" || forceGrid) {
          const target = gridRef.current.get(chip.id);
          if (target) {
            chip.target = target;
            chip.free = false;
            chip.targetRotation = 0;
            if (motionOff) {
              chip.x = target.x;
              chip.y = target.y;
              chip.rotation = 0;
            }
          }
        } else {
          const target = scatterTarget(chip, w, h);
          chip.target = null;
          chip.free = true;
          chip.targetRotation = skills[chip.index].rotation;
          if (!ready || motionOff) {
            chip.x = target.x;
            chip.y = target.y;
            chip.rotation = chip.targetRotation;
          }
        }
        renderChip(chip);
      });
      if (motionOff && forceGrid) {
        modeRef.current = "grid";
        setMode("grid");
      }
    };

    const clampChip = (chip: Chip, w: number, h: number) => {
      const minX = chip.w / 2 + 6;
      const maxX = w - chip.w / 2 - 6;
      const minY = chip.h / 2 + 6;
      const maxY = h - chip.h / 2 - 6;
      if (chip.x < minX) {
        chip.x = minX;
        chip.vx = Math.abs(chip.vx) * 0.6;
      }
      if (chip.x > maxX) {
        chip.x = maxX;
        chip.vx = -Math.abs(chip.vx) * 0.6;
      }
      if (chip.y < minY) {
        chip.y = minY;
        chip.vy = Math.abs(chip.vy) * 0.6;
      }
      if (chip.y > maxY) {
        chip.y = maxY;
        chip.vy = -Math.abs(chip.vy) * 0.6;
      }
    };

    const collide = () => {
      if (modeRef.current === "grid") return;
      for (let i = 0; i < chips.length; i++) {
        const a = chips[i];
        if (a.dragging) continue;
        for (let j = i + 1; j < chips.length; j++) {
          const b = chips[j];
          if (b.dragging) continue;
          const overlapX = (a.w + b.w) / 2 - Math.abs(a.x - b.x);
          const overlapY = (a.h + b.h) / 2 - Math.abs(a.y - b.y);
          if (overlapX <= 0 || overlapY <= 0) continue;
          if (overlapX < overlapY) {
            const dir = a.x < b.x ? -1 : 1;
            a.x += (dir * overlapX) / 2;
            b.x -= (dir * overlapX) / 2;
            const swap = (a.vx + b.vx) * 0.25;
            a.vx = swap;
            b.vx = -swap;
          } else {
            const dir = a.y < b.y ? -1 : 1;
            a.y += (dir * overlapY) / 2;
            b.y -= (dir * overlapY) / 2;
            const swap = (a.vy + b.vy) * 0.25;
            a.vy = swap;
            b.vy = -swap;
          }
        }
      }
    };

    const applyMode = (next: Mode) => {
      if (modeRef.current === next && ready) return;
      modeRef.current = next;
      setMode(next);
      const { w, h } = sizeRef.current;
      chips.forEach((chip) => {
        chip.free = next === "mess";
        if (next === "grid") {
          chip.target = gridRef.current.get(chip.id) || null;
          chip.targetRotation = 0;
          chip.vx = 0;
          chip.vy = 0;
        } else {
          chip.target = null;
          const target = scatterTarget(chip, w, h);
          chip.targetRotation = skills[chip.index].rotation;
          if (motionOff) {
            place(chip, target);
            chip.rotation = chip.targetRotation;
          } else {
            chip.vx = (target.x - chip.x) * 0.055 + (Math.random() - 0.5) * 1.6;
            chip.vy = (target.y - chip.y) * 0.055 + (Math.random() - 0.5) * 1.6;
          }
        }
      });
    };

    applyModeRef.current = applyMode;

    const startLoop = () => {
      if (loopRef.current) return;
      let last = performance.now();
      const step = (now: number) => {
        if (!visibleRef.current) {
          loopRef.current = 0;
          return;
        }
        const dt = Math.min(2.2, (now - last) / 16.6667);
        last = now;
        const { w, h } = sizeRef.current;

        for (const chip of chips) {
          if (chip.dragging) {
            renderChip(chip);
            continue;
          }

          if (modeRef.current === "grid" && !chip.free && chip.target) {
            const spring = motionOff ? 1 : 0.12;
            chip.vx += (chip.target.x - chip.x) * spring;
            chip.vy += (chip.target.y - chip.y) * spring;
            const damping = motionOff ? 0 : 0.76;
            chip.vx *= damping;
            chip.vy *= damping;
            chip.rotation += (0 - chip.rotation) * (motionOff ? 1 : 0.16);
          } else if (!motionOff) {
            chip.vx *= 0.935;
            chip.vy *= 0.935;
            chip.rotation += (chip.targetRotation - chip.rotation) * 0.08;
          } else {
            chip.vx = 0;
            chip.vy = 0;
          }

          chip.x += chip.vx * dt;
          chip.y += chip.vy * dt;
          clampChip(chip, w, h);
          renderChip(chip);
        }

        if (!motionOff) collide();
        loopRef.current = requestAnimationFrame(step);
      };
      loopRef.current = requestAnimationFrame(step);
    };

    const stopLoop = () => {
      if (loopRef.current) cancelAnimationFrame(loopRef.current);
      loopRef.current = 0;
    };

    const measure = () => {
      chips.forEach((chip) => {
        chip.w = chip.el.offsetWidth;
        chip.h = chip.el.offsetHeight;
      });
      const rect = floor.getBoundingClientRect();
      const w = Math.round(rect.width);
      const h = Math.round(rect.height);
      sizeRef.current = { w, h };
      positionAll(w, h, modeRef.current === "grid");
      if (modeRef.current === "grid") {
        chips.forEach((chip) => {
          if (motionOff && chip.target) {
            chip.x = chip.target.x;
            chip.y = chip.target.y;
            chip.rotation = 0;
            renderChip(chip);
          }
        });
      }
    };

    // Controls
    const cleanupFns: (() => void)[] = [];

    chips.forEach((chip) => {
      const el = chip.el;

      const onPointerDown = (event: PointerEvent) => {
        if (event.button !== 0 && event.pointerType === "mouse") return;
        const rect = floor.getBoundingClientRect();
        el.setPointerCapture(event.pointerId);
        chip.dragging = true;
        chip.free = true;
        chip.target = null;
        chip.vx = 0;
        chip.vy = 0;
        chip.pointerOffset = {
          x: event.clientX - rect.left - chip.x,
          y: event.clientY - rect.top - chip.y,
        };
        chip.lastPointer = { x: event.clientX, y: event.clientY, t: performance.now() };
        el.classList.add("is-dragging");
        el.focus({ preventScroll: true });
      };

      const onPointerMove = (event: PointerEvent) => {
        if (!chip.dragging) return;
        const rect = floor.getBoundingClientRect();
        const now = performance.now();
        const nx = event.clientX - rect.left - chip.pointerOffset.x;
        const ny = event.clientY - rect.top - chip.pointerOffset.y;
        const dt = Math.max(8, now - chip.lastPointer.t);
        chip.vx = ((nx - chip.x) / dt) * 16;
        chip.vy = ((ny - chip.y) / dt) * 16;
        chip.x = nx;
        chip.y = ny;
        clampChip(chip, sizeRef.current.w, sizeRef.current.h);
        chip.lastPointer = { x: event.clientX, y: event.clientY, t: now };
        renderChip(chip);
      };

      const onPointerUp = (event: PointerEvent) => {
        if (!chip.dragging) return;
        chip.dragging = false;
        el.classList.remove("is-dragging");
        try {
          el.releasePointerCapture(event.pointerId);
        } catch {
          /* pointer may already be released */
        }
        if (modeRef.current === "grid") {
          chip.free = false;
          chip.target = gridRef.current.get(chip.id) || null;
          chip.targetRotation = 0;
        } else {
          chip.free = true;
        }
      };

      const onKeyDown = (event: KeyboardEvent) => {
        const step = event.shiftKey ? 24 : 8;
        const deltas: Record<string, [number, number]> = {
          ArrowLeft: [-step, 0],
          ArrowRight: [step, 0],
          ArrowUp: [0, -step],
          ArrowDown: [0, step],
        };
        const delta = deltas[event.key];
        if (!delta) return;
        event.preventDefault();
        chip.free = true;
        chip.target = null;
        chip.targetRotation = modeRef.current === "grid" ? 0 : skills[chip.index].rotation;
        chip.vx = 0;
        chip.vy = 0;
        chip.x += delta[0];
        chip.y += delta[1];
        clampChip(chip, sizeRef.current.w, sizeRef.current.h);
        renderChip(chip);
      };

      el.addEventListener("pointerdown", onPointerDown);
      el.addEventListener("pointermove", onPointerMove);
      el.addEventListener("pointerup", onPointerUp);
      el.addEventListener("pointercancel", onPointerUp);
      el.addEventListener("keydown", onKeyDown);
      cleanupFns.push(() => {
        el.removeEventListener("pointerdown", onPointerDown);
        el.removeEventListener("pointermove", onPointerMove);
        el.removeEventListener("pointerup", onPointerUp);
        el.removeEventListener("pointercancel", onPointerUp);
        el.removeEventListener("keydown", onKeyDown);
      });
    });

    measure();
    if (motionOff) {
      applyMode("grid");
      positionAll(sizeRef.current.w, sizeRef.current.h, true);
    }
    setReady(true);
    startLoop();

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        measure();
      });
    }

    const ro = new ResizeObserver(() => {
      measure();
    });
    ro.observe(floor);

    const io = new IntersectionObserver((entries) => {
      visibleRef.current = entries[0]?.isIntersecting ?? true;
      if (visibleRef.current) startLoop();
      else stopLoop();
    });
    io.observe(stage);

    const onVisibility = () => {
      if (document.hidden) stopLoop();
      else if (visibleRef.current) startLoop();
    };
    document.addEventListener("visibilitychange", onVisibility);

    // Scroll tidies once. No pin on small screens or with reduced motion.
    const mm = gsap.matchMedia();
    if (!motionOff) {
      let tidied = false;
      const tidy = () => {
        if (tidied) return;
        tidied = true;
        applyMode("grid");
      };

      mm.add("(min-width: 900px)", () => {
        const trigger = ScrollTrigger.create({
          trigger: pinRef.current,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (self) => {
            if (self.progress > 0.42) tidy();
          },
        });
        return () => trigger.kill();
      });

      mm.add("(max-width: 899px)", () => {
        const trigger = ScrollTrigger.create({
          trigger: stageRef.current,
          start: "top 72%",
          once: true,
          onEnter: tidy,
        });
        return () => trigger.kill();
      });
    }

    dispose = () => {
      cleanupFns.forEach((fn) => fn());
      stopLoop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      mm.revert();
      applyModeRef.current = () => {};
    };
    });
    return () => {
      cancel();
      dispose?.();
    };
  }, []);

  return (
    <section className="shell section-pad rule-t" id="skills" aria-labelledby="skills-title">
      <div className="work-head">
        <div>
          <p className="mono-label">The bench / 18 objects</p>
          <h2 className="section-title" id="skills-title" style={{ marginTop: 18 }}>
            Tools, not
            <br />
            trophies.
          </h2>
        </div>
        <div style={{ maxWidth: "36ch" }}>
          <p className="lead">
            This is the kit, scattered the way it sits on my desk. Grab a tag. Scroll far enough and
            everything tidies itself into categories.
          </p>
          <p className="mono-micro muted" style={{ marginTop: 12 }}>
            No logo wall. Just the things I have actually shipped with.
          </p>
        </div>
      </div>

      <div className="skills-pin" ref={pinRef}>
        <div className="skills-stage" data-mode={mode} ref={stageRef}>
          <div className="skills-stage__head">
            <p className="mono-label muted">
              Desk / {mode === "grid" ? "tidy" : "in use"}
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <p className="mono-micro muted" style={{ display: "none" }}>
                Drag. Scroll tidies.
              </p>
              <button
                type="button"
                className="skills-toggle"
                aria-pressed={mode === "grid"}
                onClick={toggleMode}
                data-cursor={mode === "grid" ? "Scatter" : "Tidy"}
              >
                <span className="skills-toggle__switch" aria-hidden="true" />
                Auto layout
                <span style={{ color: "#565A62" }}>{mode === "grid" ? "on" : "off"}</span>
              </button>
            </div>
          </div>

          <div className="skills-stage__floor" ref={floorRef}>
            <svg className="skills-guides" aria-hidden="true">
              {guides.map((guide, i) => (
                <g key={i} stroke="#C9CCC6" strokeWidth="1">
                  <line x1={guide.x} y1={guide.y1} x2={guide.x} y2={guide.y2} strokeDasharray="2 5" />
                  <line x1={guide.x - 4} y1={guide.y1} x2={guide.x + 4} y2={guide.y1} />
                  <line x1={guide.x - 4} y1={guide.y2} x2={guide.x + 4} y2={guide.y2} />
                  <text
                    x={guide.x + 6}
                    y={guide.y2 - 4}
                    fontSize="8"
                    fill="#565A62"
                    fontFamily="var(--font-mono), monospace"
                    stroke="none"
                  >
                    {guide.gap}px
                  </text>
                </g>
              ))}
            </svg>

            {labels.map((label) => (
              <span
                key={label.cat}
                className="skills-cat"
                style={{ left: label.x, top: label.y }}
              >
                {label.cat} / {skills.filter((s) => s.cat === label.cat).length}
              </span>
            ))}

            {skills.map((skill, index) => (
              <button
                key={skill.label}
                type="button"
                className={`skill-chip${skill.scale === "lg" ? " skill-chip--lg" : ""}${
                  skill.scale === "sm" ? " skill-chip--sm" : ""
                }`}
                data-chip={skill.label}
                data-cursor="Drag"
                aria-describedby="skills-instructions"
                style={{
                  visibility: ready ? "visible" : "hidden",
                  transform: `translate3d(0, 0, 0) rotate(${skill.rotation}deg)`,
                  zIndex: index + 2,
                }}
              >
                {skill.label}
                {skill.meta && <span className="skill-chip__meta">{skill.meta}</span>}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="skills-foot">
        <p className="mono-micro" id="skills-instructions">
          Drag with a pointer. With a keyboard: focus a tag and use the arrow keys (Shift for a
          bigger step).
        </p>
        <p className="mono-micro">Scroll tidies · left toggle changes the layout</p>
      </div>
    </section>
  );
}

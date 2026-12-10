/**
 * Design tokens — the single source of truth.
 * The same values are exposed as CSS custom properties in globals.css.
 * If you change a colour or a type size, change it here and in :root.
 */

export const palette = {
  paper: "#F1F2EE",
  ink: "#15171C",
  cobalt: "#2742FF",
  signal: "#FFE14D",
  rule: "#C9CCC6",
  muted: "#565A62",
} as const;

/**
 * Fixed scale. Display sizes are fluid only via clamp() viewport terms —
 * never arbitrary per-component font sizes.
 */
export const typeScale = {
  wordmark: "clamp(4.5rem, 24vw, 22rem)",
  section: "clamp(3.25rem, 8.2vw, 8.5rem)",
  project: "clamp(2.4rem, 4.6vw, 4.6rem)",
  statement: "clamp(1.5rem, 3.15vw, 3.25rem)",
  lead: "clamp(1.0625rem, 1.35vw, 1.375rem)",
  body: "1rem",
  small: "0.8125rem",
  mono: "0.6875rem",
  micro: "0.625rem",
} as const;

export const layout = {
  shell: "1560px",
  frame: "10px",
  header: "68px",
  columns: 12,
  gutter: "clamp(1rem, 2.6vw, 2.5rem)",
  section: "clamp(5rem, 11vw, 10rem)",
} as const;

export const motion = {
  fast: 0.2,
  base: 0.32,
  slow: 0.6,
  ease: "cubic-bezier(0.22, 1, 0.36, 1)",
  cursorEase: 0.18,
} as const;

export const contact = {
  name: "Vinyas",
  email: "vnyas24@gmail.com",
  location: "Bengaluru, India",
  timeZone: "Asia/Kolkata",
  github: "https://github.com/Vinyas24",
  linkedin: "https://linkedin.com/in/vnyas",
  leetcode: "https://leetcode.com/u/Vinyas8/",
  resume: "/vinyas-resume.pdf",
} as const;

# Vinyas — Portfolio

A one-page portfolio for Vinyas, a 2026 computer science graduate in Bengaluru looking for Java backend and AI-infrastructure work. It is built around three projects rather than a list of skills: a RAG engine, an MCP tooling server, and a distributed URL shortener.

The site uses Next.js, TypeScript, Tailwind for token plumbing, GSAP ScrollTrigger, and Lenis. There are no UI kits, animation libraries beyond GSAP, or stock illustrations.

**Live:** add your Vercel URL here after the first deploy.

---

## Stack

| Layer      | Choice                                                        |
| ---------- | ------------------------------------------------------------- |
| Framework  | Next.js 15 (App Router), React 19, TypeScript                  |
| Styling    | Tailwind CSS 3 + hand-written CSS in `src/app/globals.css`     |
| Motion     | GSAP 3 + ScrollTrigger, Lenis for smooth scrolling             |
| Type       | Big Shoulders 800, Instrument Sans, JetBrains Mono via `next/font/google` |
| Deployment | Vercel (static output, no server routes or database)           |

Tailwind is used for its reset and token bridge, but most of the visual system is deliberately plain CSS. The design tokens live in one place, so the CSS custom properties and the TypeScript tokens cannot drift silently.

---

## Local setup

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

### Production build

```bash
npm run build
npm run start
```

The production server defaults to port 3000. Use `npm run start -- -p 3001` if 3000 is busy.

### Checks

```bash
npx tsc --noEmit     # type check
npm run build        # production build (also checks types)
```

---

## Structure

```text
src/
├── app/
│   ├── globals.css          # layout, type, sections, responsive rules, cursor
│   ├── icon.svg             # favicon
│   ├── layout.tsx           # fonts, metadata, frame, header, global overlays
│   └── page.tsx             # section order
├── components/
│   ├── CardMotion.tsx       # viewport reveal for project cards
│   ├── Cursor.tsx           # crosshair cursor with contextual labels
│   ├── Footer.tsx           # contact links and live Bengaluru clock
│   ├── Frame.tsx            # fixed viewport frame
│   ├── Header.tsx           # sticky nav, copy-email, mobile menu
│   ├── Hero.tsx             # hero copy and actions
│   ├── Path.tsx             # education / experience timeline
│   ├── Resume.tsx           # PDF preview and download
│   ├── ScrollReadout.tsx    # scroll percentage
│   ├── Skills.tsx           # draggable skill playground + auto layout
│   ├── SmoothScroll.tsx     # Lenis provider
│   ├── Statement.tsx        # word-colour reveal
│   └── Work.tsx             # project index and scroll-animated case cards
├── data/
│   └── site.ts              # projects, metrics, timeline, skills, copy
├── lib/
│   └── client-utils.ts      # onIdle, motion helpers, clipboard
└── styles/
    └── tokens.ts            # canonical palette, type scale, layout, contact
public/
├── resume-preview.webp      # 760 × 984 preview image
└── vinyas-resume.pdf        # downloadable one-page résumé
```

---

## Design tokens

Edit colours, type, spacing, and contact details in **`src/styles/tokens.ts`**, then mirror colour changes in the `:root` block at the top of **`src/app/globals.css`**. The CSS variables are what the page actually renders; the TypeScript object is the source of truth and the bridge for component-level values.

| Token      | Value     | Use                                              |
| ---------- | --------- | ------------------------------------------------ |
| `paper`    | `#F1F2EE` | Page background                                  |
| `ink`      | `#15171C` | Primary text                                     |
| `cobalt`   | `#2742FF` | Links, focus, one accent per section             |
| `signal`   | `#FFE14D` | Selection only                                   |
| `rule`     | `#C9CCC6` | Hairline and dashed rules                        |
| `muted`    | `#565A62` | Secondary text (AA on paper)                     |

Type is a fixed scale, not arbitrary per-component sizes:

- `wordmark` — `clamp(4.5rem, 24vw, 22rem)`
- `section` — `clamp(3.25rem, 8.2vw, 8.5rem)`
- `statement` — `clamp(1.5rem, 3.15vw, 3.25rem)`
- body — `1rem` Instrument Sans
- mono readouts — `0.625rem`–`0.6875rem` JetBrains Mono

Layout uses a 12-column grid, a `1560px` shell, `10px` viewport frame, `68px` header, and a fluid section rhythm of `clamp(5rem, 11vw, 10rem)`.

---

## Editing content

### Projects and metrics

All three project cards and the index rows read from `projects` in **`src/data/site.ts`**. Each entry carries:

- `problem`, `body`, `caveat` — the card copy, including the honest limit
- `metric` — the number shown in the index and on the card
- `stack`, `repo`, optional `demo`
- `sticker` — the rotated tag on the card

Only numbers that exist in the project READMEs or résumé are used:

| Project             | Metric shown                          |
| ------------------- | ------------------------------------- |
| RAG engine          | 24.6 ms p50 retrieval                 |
| MCP server          | 3,831 calls/s at 64 clients; p99 46.4 ms; 9 tools; 194 tests |
| URL shortener       | 4.12 ms p95 at 500 rps; 154 tests     |

If you change a benchmark, update the project README first, then the entry in `site.ts`. Do not add a number to the site that the repository cannot support.

### Timeline and skills

Both are arrays in `src/data/site.ts`. The skills playground lays out chips from their category and label; the ordering in the array controls the initial scatter. The timeline is a simple list of `{ period, title, place, detail }` rows.

### Résumé

1. Replace `public/vinyas-resume.pdf`.
2. Export a new preview image, ideally `760 × 984` (or the same aspect ratio), and replace `public/resume-preview.webp`.
3. Update the facts line in `src/components/Resume.tsx` (page count, file size, date).

The download attribute is `Vinyas-Resume-2026.pdf`, so the browser saves a readable filename regardless of the file on disk.

### Contact and metadata

Email, GitHub, LinkedIn, LeetCode, time zone, and résumé path are in `contact` in `src/styles/tokens.ts`. Page title, description, keywords, and Open Graph copy are in `src/app/layout.tsx`.

---

## Deploy to Vercel

The site is fully static; no environment variables or external services are required.

### From the dashboard

1. Push the repository to GitHub.
2. In Vercel, **Add New → Project** and import the repository.
3. Framework preset: **Next.js**. Build command: `npm run build`. Output: `.next` (default).
4. Deploy. Every push to the default branch redeploys.

### From the CLI

```bash
npm i -g vercel
vercel          # preview deployment
vercel --prod   # production deployment
```

After the first deploy, put the live URL in the header of this README and in `metadata.openGraph` if you want a canonical URL there.

---

## Accessibility and motion

- Skip link to `#main` is the first focusable element.
- All controls are native buttons or links; the project index is keyboard-focusable.
- Focus-visible outlines use cobalt and stay visible on paper and dark buttons.
- The mobile menu traps nothing, closes on Escape, and returns focus to the trigger.
- Every animation checks `prefers-reduced-motion: reduce`. With reduced motion, the skills board starts tidy, project cards stay in normal flow, and pinning and inertia are disabled.
- On screens 768 px and wider, project cards pin under the header and stack as the next card arrives; each receding card scales to 0.965. The card reveal and stack progress are handled by `CardMotion.tsx` with `IntersectionObserver` and a passive scroll listener rather than GSAP.
- The document is usable at 360 px, 768 px, and 1440 px with no horizontal scrolling.
- Body text and muted text meet WCAG AA contrast on their backgrounds.

---

## Performance

Measured on the production build with Lighthouse (Chrome, local server):

| Profile | Performance | Accessibility | Best Practices | SEO |
| ------- | ----------- | ------------- | -------------- | --- |
| Mobile  | 90+         | 100           | 100            | 100 |
| Desktop | 100         | 100           | 100            | 100 |

Mobile lab metrics: FCP 0.8 s, LCP 2.2–2.6 s, CLS 0. TBT varies with machine load; recent runs measured 290–350 ms and scored 89–93. Desktop: FCP 0.2 s, LCP 0.5 s, TBT 0 ms. First Load JS is about 160 kB for the page.

Performance work that matters if you edit the page:

- Non-critical work (ScrollTrigger setup, skills physics, statement reveal) is deferred until the browser is idle.
- The résumé preview reserves its aspect ratio to prevent layout shift.
- There is no image above the fold; the hero is type only, so LCP is text.

Re-run Lighthouse after adding large images or new client components:

```bash
npm run build
npm run start -- -p 3001
npx lighthouse http://localhost:3001 --preset=desktop --view
npx lighthouse http://localhost:3001 --form-factor=mobile --view
```

---

## Notes and limits

- Project benchmarks come from each project's own README and were measured on commodity hardware, as noted in the cards. They are not re-run by this site.
- The site has no analytics, cookies, or third-party scripts beyond the self-hosted Google Fonts files emitted by `next/font`.

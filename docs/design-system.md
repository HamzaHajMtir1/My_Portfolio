# Design system

This document is the contract every section and component follows. Read it
before adding UI.

## 1. One idea

The site reads as one system. A single visual rule carries every diagram,
status, badge and section marker:

- **Blue (`accent`) = traffic / runtime.** Build, run, serve, scale. User → app → API → data, and the orchestration that keeps it running.
- **Ember (`ember`) = delivery / automation.** Integrate, deploy, secure, automate. Code → CI → scan → image → deploy.
- Everything else is neutral gray. Cyan / violet are reserved for rare status
  accents and are never used decoratively.

If an element has no engineering meaning, it does not get a color.

## 2. Tokens

Colors are HSL triplets in `src/styles/globals.css` and exposed through Tailwind
(`tailwind.config.js`). Always use the tokens; never hard-code hex.

| Token | Tailwind | Use |
| --- | --- | --- |
| `--background` | `bg-background` | Page ground |
| `--elevated` | `bg-elevated` | Nodes, tooltips, popovers |
| `--surface` / `--surface-2` | `bg-surface`, `bg-surface-2` | Cards, chips |
| `--border` / `--border-strong` | `border-border`, `border-border-strong` | 1px rules |
| `--foreground` | `text-foreground` | Primary text |
| `--muted-foreground` | `text-muted-foreground` | Secondary text |
| `--subtle` | `text-subtle` | Tertiary text, disabled |
| `--accent` / `--accent-strong` | `text-accent`, `bg-accent` | Traffic, primary CTA |
| `--ember` | `text-ember`, `bg-ember` | Delivery |
| `--success` / `--warning` / `--danger` | `text-success` … | Status only |

Dark is the primary theme. Light mode must still look designed: check every
component in both (`.dark` class on `<html>`).

Fonts: `font-sans` = Manrope (UI + display), `font-mono` = JetBrains Mono
(technical labels, eyebrows, node sublabels, terminal).

Type scale (Tailwind): `text-display-xl` (hero), `text-display-lg` (section
titles), `text-display-md`, `text-display-sm`, then normal sizes. Body copy is
`text-base`/`text-lg` with `text-muted-foreground` and `leading-relaxed`.

Radii: nodes/chips `rounded-sm` (6px), buttons `rounded` (8px), cards
`rounded-lg` (14px). Avoid pills except for the status indicator and nav.

Shadows are almost never used. Depth comes from 1px borders and a slightly
lighter surface. `shadow-card` is allowed on floating elements only.

## 3. Layout and rhythm

- `Container` (max 1200px) for content, `Container wide` (1360px) for diagrams.
- `Section` gives every story section: anchor id, `data-section`, eyebrow
  (`01 — Identity`), title, lead, and `py-20 sm:py-24 lg:py-32`.
- Sections are separated by content, not by boxes. No full-width colored bands.
- Grids: 12-col mental model; two-column compositions use `lg:grid-cols-12` with
  5/7 or 7/5 splits, not 6/6.

## 4. Components (src/components/ui)

- `Container`, `Section` — shells, see above.
- `Button` — `variant: primary | secondary | ghost | ember`, `size: sm | md | lg`,
  `href` (internal → next/link, external/hash/download → `<a>`), `icon`,
  `trailingIcon`. Primary CTAs may be wrapped in `Magnetic`.
- `Badge` — mono uppercase chip, `tone: neutral | accent | ember | cyan | violet | success | warning`, `plain` for sentence case.
- `Reveal`, `RevealGroup` + `RevealItem` — scroll reveals. They render static
  markup under reduced motion. Do not hand-roll `whileInView`.
- `StatusDot` — `tone`, `pulse`.
- `TechIcon` — `id: TechId`, `size`, `color`. Logos are desaturated by default
  and regain color on `.group` hover or `data-active="true"`.
- `PageTransition` — used by `_app` only.

Diagrams (src/components/diagrams):

- `ArchitectureDiagram` — responsive wrapper: `ArchitectureGraph` (SVG) on
  `md+`, `ArchitectureFlow` (vertical list) below. Props: `graph`, `activeId`,
  `onActiveChange`, `animated`, `tooltips`, `focusMode`, `scale`, `breakpoint`.
- Graph data lives in `src/data/*` as `Graph` objects (`types.ts`). Use
  `chainGraph()` from `src/data/project-graphs.ts` for simple left-to-right
  flows.

Data (src/data): `tech.ts` (icon registry, `TechId`), `projects.ts`,
`stack.ts`, `pipeline.ts`, `lifecycle.ts`, `journey.ts`, `activities.ts`,
`navigation.ts`, `hero-topology.ts`, `cloud-architecture.ts`,
`siteMetaData.mjs`.

## 5. Motion

- Easing `EASE_OUT` from `src/lib/motion.ts`; durations 0.25–0.8s.
- Reveal once, on scroll, small travel (16–24px). No bouncing, no infinite
  floating, no particles.
- Decorative animation (packets, sweeps, magnetic) is gated by
  `useMotionSafe()` and paused off-screen. Never branch markup on framer's
  raw `useReducedMotion()`: it is `null` on the server and resolves on the
  first client render, which breaks hydration for reduced-motion users. Use
  `useReducedMotionSafe()` / `useMotionSafe()` from `src/lib/motion.ts`
  (they report "motion allowed" until mount) and rely on
  `<MotionConfig reducedMotion="user">` in `_app.tsx`, which already drops
  transforms and layout animations for those users.
- Scroll-driven progress uses `useScroll` + `useTransform`, never scroll
  listeners that set React state.
- Hover states change border color, a 1–2px translate, or icon color. Not scale.

## 6. Accessibility

- Semantic landmarks: one `h1` on each page, sections with `aria-labelledby`.
- Every interactive element is a `button` or `a` with a visible focus ring
  (global `:focus-visible` style). Custom widgets get `role`, `tabIndex`,
  keyboard handlers and `aria-*` state.
- Contrast: body text ≥ 4.5:1 in both themes; ember text is for labels only.
- Images have meaningful `alt`; decorative SVGs are `aria-hidden`.
- Dialogs use `@headlessui/react` `Dialog` (focus trap, Escape, scroll lock).
- Touch targets ≥ 40px on mobile.

## 7. Content rules

- Never invent facts, metrics, clients, certifications or monitoring data.
- Project descriptions in `projects.ts` are verbatim; optional case-study
  fields render only when present.
- The status panel and boot sequence are visual storytelling: label them as
  illustrative and only show facts that are true about this site.

## 8. Performance

- `next/image` with `sizes`; no `unoptimized`; hero/featured images `priority`.
- No new dependencies without a reason. `lucide-react` for icons,
  `framer-motion` for motion, `@headlessui/react` for dialogs.
- Diagrams are SVG + SMIL packets; keep node counts under ~14 per diagram.
- Anything heavy below the fold is dynamically imported.

## 9. Verify

```
.\node_modules\.bin\tsc --noEmit
pnpm lint
pnpm build
```

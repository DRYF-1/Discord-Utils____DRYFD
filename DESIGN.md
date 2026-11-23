# DESIGN.md

Visual system, tokens, and UI rules for **Discord-Utils**. This system pairs an architectural hairline-grid layout with quiet, responsive interaction design.

## 1. Visual Direction

Discord-Utils uses an architectural dark workspace layout built around four ideas:

1. **Hairline grid structure:** Content lives inside a centered `max-w-[90rem]` frame divided by crisp `1px` borders (`#3b3440` on dark surfaces, `#e5e4e7` on light surfaces) with small `5px` triangular corner ticks at key intersections.
2. **Dark canvas, focused highlights:** Most of the interface stays neutral dark charcoal (`#16171d`) and matte black (`#111111`). Color appears only where attention belongs: the primary action border, active tabs, status dots, and the light-ray preview stage.
3. **High-contrast light-ray stages:** Key interactive demos (OAuth flow previews, terminal readouts, code tabs) sit in `#111111` windows floating over a grainy deep-indigo (`#140033`), electric-violet (`#6c3bff`), and cyan (`#32f3e9`) diagonal light-ray backdrop.
4. **Fluid, restrained motion:** Controls respond on pointer-down (`scale(0.98)`), transitions stay critically damped with no rubbery bounce on static panels, and `prefers-reduced-motion` replaces movement with short opacity fades.

## 2. Color Tokens

All tokens are defined as CSS custom properties in `apps/frontend/src/app/globals.css` and consumed via Tailwind CSS utilities.

### Dark Surfaces (Default)

| Token              | Hex       | Usage                                                        |
| ------------------ | --------- | ------------------------------------------------------------ |
| `--color-primary`  | `#16171d` | Main page canvas and header background                       |
| `--color-slate`    | `#14121a` | Soft nested panels, search inputs, subtle pill fills         |
| `--color-midnight` | `#0c0912` | Deep inset surfaces and keyboard keycaps                     |
| `--color-terminal` | `#111111` | Floating terminal, code, and OAuth preview windows           |
| `--color-nickel`   | `#3b3440` | Primary `1px` grid borders, button outlines, dark pill chips |
| `--color-divider`  | `#2e2e32` | Subtle internal row dividers                                 |

### Light Surface Counterparts (Optional Contrast Sections)

| Token            | Hex       | Usage                                                                 |
| ---------------- | --------- | --------------------------------------------------------------------- |
| `--color-white`  | `#ffffff` | Primary dark-mode text, light-mode canvas, inverted button hover fill |
| `--color-beige`  | `#f4f3ec` | Warm light-mode secondary surface                                     |
| `--color-stroke` | `#e5e4e7` | Light-mode `1px` structural borders                                   |

### Typography & Accents

| Token                  | Hex       | Usage                                                       |
| ---------------------- | --------- | ----------------------------------------------------------- |
| `--color-text-primary` | `#ffffff` | Headings, active labels, high-contrast UI text              |
| `--color-text-muted`   | `#867e8e` | Body copy, helper text, secondary metadata                  |
| `--color-wine`         | `#140033` | Base layer for light-ray backdrop stages                    |
| `--color-electric`     | `#6c3bff` | Primary focus rings, ray highlights, active indicators      |
| `--color-lavender`     | `#b39aff` | Soft lavender highlights, syntax accents, links             |
| `--color-aqua`         | `#32f3e9` | Secondary diagonal ray highlight and iridescent button edge |
| `--color-zest`         | `#22ff73` | Online status, verified/approved terminal states            |
| `--color-discord`      | `#5865f2` | Reserved exclusively for the Discord brand mark             |

## 3. Typography

Loaded via `next/font/google` with `display: 'swap'` to prevent layout shift. Avoid generic default stacks like Inter, Roboto, or Open Sans.

- **Display & UI Sans (`--font-sans`):** `Geist`
  - **Hero H1:** `clamp(2.25rem, 4.5vw, 3.75rem)`, weight `500`, line-height `1.08`, letter-spacing `-0.045em`, `text-wrap: balance`.
  - **Section H2:** `clamp(1.75rem, 3vw, 2.75rem)`, weight `500`, line-height `1.12`, letter-spacing `-0.03em`.
  - **Body Copy:** `1rem` to `1.125rem`, weight `400`, line-height `1.6`, color `#867e8e`, letter-spacing `0`.
- **Technical Monospace (`--font-mono`):** `Geist Mono`
  - Used for bracketed eyebrows (`AUTH(OAUTH2)`), code tabs, Snowflake/scope readouts, `<kbd>` chips, and compact monospace action pills (`text-xs` or `text-sm`, tracking `-0.02em` or wide uppercase `0.06em` on section eyebrows).

### Tracking Rule

Letter spacing must change with font size: tighten large display headings (`-0.03em` to `-0.045em`), keep body text neutral (`0`), and add slight positive tracking (`0.05em` to `0.08em`) on small uppercase eyebrows.

## 4. Layout, Spacing, and Borders

- **Max container width:** `max-w-[90rem]` centered with `1px` left and right rails on desktop (`border-x border-[#3b3440]`).
- **Grid splits:** Use clean asymmetric or 50/50 split grids (`lg:grid-cols-2`) separated by a single `1px solid #3b3440` rule, never nested double borders.
- **Corner ticks:** Apply `.du-frame-ticks` on major grid containers to draw crisp `6px` corner triangles at key grid intersections.
- **Border radii:**
  - Buttons & inputs: `8px` (`rounded-lg`). Never use `rounded-full` on primary buttons or large cards.
  - Floating terminal/code windows: `12px` (`rounded-xl`).
  - Inline `<kbd>` chips and compact tags: `4px` to `6px` (`rounded` / `rounded-md`).
- **Shadows:** Keep structural grid cells completely flat (zero drop shadows). Reserve soft ambient shadow (`0 16px 48px rgba(20, 0, 51, 0.45)`) solely for `#111111` windows floating above light-ray stages.

## 5. Component Patterns

### Header Navigation

- Height `72px`, background `#16171d/90` with subtle `backdrop-filter: blur(12px)`, bottom border `1px solid #3b3440`.
- Left: Bold uppercase geometric wordmark with period (`DISCORD UTILS.`) and concise nav links.
- Right: Single `Sign in` button on the landing page; omitted on `/login` to keep the sign-in view focused.

### Primary Iridescent-Border Button

- Dark `#16171d` interior (`rounded-[7px]`) seated inside a `2px` animated iridescent violet/indigo/cyan gradient border (`rounded-[9px]`).
- Instant press feedback: `active:scale-[0.98]` over `100ms ease-out`.
- Hover: brightens the iridescent edge (`brightness(1.25)`) and shifts gently (`scale(1.015)`).

### Secondary Outline Button

- Transparent fill, `1px solid #3b3440`, `#ffffff` text, `rounded-lg`, `px-4 py-2.5`.
- Hover: flips to solid `#ffffff` background with `#16171d` text (`transition-colors duration-150`).

### Monospace Pill Links & Keycaps

- Links: `bg-[#3b3440]/65 hover:bg-[#3b3440] text-white font-mono text-xs px-3 py-1.5 rounded-md`.
- Keycaps (`<kbd>`): `border border-[#3b3440] bg-[#0c0912] px-1.5 py-0.5 rounded font-mono text-[11px] text-[#867e8e]`.

### Tabbed Stage Window

- Outer stage: grainy diagonal light-ray backdrop (`#140033` + `#6c3bff` + `#32f3e9` gradients + SVG noise overlay).
- Inner window: `#111111` surface, `border border-white/20`, `rounded-xl`, `box-shadow: 0 16px 48px rgba(20, 0, 51, 0.45)`.
- Tab bar: `bg-white/[0.03] border-b border-white/10`, active tab `bg-white/[0.08] text-white`, inactive `text-[#867e8e]`.

### Disclosures & Checklists

- Checklists use parenthesized checkmarks `(✓)` in crisp geometric SVG rather than filled colored circles or emojis.
- Disclosures use borderless rows separated only by `1px solid #3b3440` with a clean `+` / `-` indicator.

## 6. Motion & Accessibility Rules

- **Compositor-only animations:** Animate only `transform` and `opacity` (and subtle `filter` on hover). Never animate layout properties (`width`, `height`, `top`, `left`).
- **Default easing:** `cubic-bezier(0.22, 1, 0.36, 1)` (critically damped, smooth settle, no overshoot on static transitions).
- **Pointer-down feedback:** Every interactive button gives visible feedback on `:active` within `100ms`.
- **Keyboard & focus:** Visible `#b39aff` focus rings (`focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b39aff]`).
- **Media query compliance:**
  - `@media (prefers-reduced-motion: reduce)`: disables ambient ray animation and transforms, falling back to `opacity` transitions.
  - `@media (prefers-reduced-transparency: reduce)`: makes translucent headers solid `#16171d` without blur.

## 7. Copy & Content Rules

- Write plain, direct, user-facing labels in sentence case (for example, "Continue with Discord", not "Submit" or "Initiate Auth").
- Never use emojis in UI text or headings.
- Avoid filler marketing buzzwords and typographic clichés (no em dashes).
- Error and empty states should clearly explain what happened and what the user can do next.

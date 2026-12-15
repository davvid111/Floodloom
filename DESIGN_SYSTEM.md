# Floodloom Design System (`DESIGN_SYSTEM.md`)

> **Design North Star**: *Architectural & Editorial Minimalism* — combining the tactile calm and 1px hairline discipline of `en.earthboat.jp`, the full-bleed dark/light narrative cadence of `sao-tome-e-principe-turismo`, and the Swiss tabular grid precision of `topsphere-media`.

---

## 1. Anti-AI Slop Blacklist (Hard Constraints — Zero Exceptions)

1. **Zero Floating Rounded Cards**: `rounded-xl`, `rounded-2xl`, `rounded-3xl`, and `shadow-md` / `shadow-lg` / `shadow-xl` white cards are strictly forbidden. Every container uses sharp architectural corners (`0px`, or maximum `2px` on micro interactive controls) bounded by `1px solid` structural hairlines and generous editorial whitespace.
2. **Zero 3-Column Icon Boxes**: Never render three equal columns topped by circular pastel icon badges (`lucide-react` inside colored circles). Use `01 / 02 / 03` monospace-indexed asymmetric hairline rows or technical specification ledgers.
3. **Zero Pill Badges**: Never place rounded capsule tags or emojis above headings (e.g., no `🌊 Revolutionary Tech`). Section eyebrows strictly follow monospace technical indexing with a 1px rule: `02 — THE PROBLEM`.
4. **Zero Gradients, Neon Blobs, or Bouncy Springs**: No `bg-clip-text` gradient typography, no blurred radial glow orbs, no heavy frosted-glass cards, and no spring/bounce animations.
5. **Zero Lazy Full-Page Centering**: Except for calibrated full-bleed atmospheric transitions, all layout modules align strictly to a **left-aligned 12-column Swiss grid**.

---

## 2. Brand Color System (85 / 10 / 5 Ratio — Extracted from Official Floodloom Logo)

No external hues, purples, neon blues, or pure `#FFFFFF` page backgrounds may be introduced.

| Token | Value | Role & Allocation |
| :--- | :--- | :--- |
| `--bg-paper` | `#F4F3EE` | **Architectural Warm Off-White (Primary Light Canvas — ~55%)**: Used in `Problem`, `Product`, `Technology`, `SDG`, and `Team`. Overlaid with an inline SVG micro-grain (`opacity: 0.025`, `pointer-events: none`) to eliminate sterile digital flatness. |
| `--bg-navy` | `#081E2E` | **Deep Marine Navy (Immersive Dark Canvas — ~30%)**: Extracted from the Floodloom wordmark & wave ribbon. Used in `Hero (01)`, `Innovation (04)`, `Video Studio (06)`, and `Footer (08)` to establish an alternating dark/light narrative breathing rhythm, as well as primary solid buttons on light canvases. |
| `--text-ink` | `#081E2E` | **Primary Ink (on `#F4F3EE`)**: High-contrast editorial typography (~10% structural share). |
| `--text-paper` | `#F4F3EE` | **Primary Reverse Ink (on `#081E2E`)**: Crisp warm off-white text on dark marine sections. |
| `--text-muted` | `#4E5D68` | **Secondary Slate (on `#F4F3EE`)** / `rgba(244, 243, 238, 0.68)` **(on `#081E2E`)**: Captions, citations, and supporting technical notes. |
| `--line-light` | `rgba(8, 30, 46, 0.12)` | **1px Structural Hairline (Light Canvas)**: Matches architectural divider `#D9D8D0` visually while blending seamlessly with warm paper. |
| `--line-dark` | `rgba(244, 243, 238, 0.14)` | **1px Structural Hairline (Dark Canvas)**: Dividers, telemetry bars, and CAD diagram frames on `#081E2E`. |
| `--accent-teal` | `#007870` | **Logo Deep Teal (Strict ≤ 5% Micro-Accent)**: Extracted from the `f` stem of the official Floodloom mark. Reserved **exclusively** for oversized key metric numerals, active tab `2px` underline indicators, CAD active layer strokes, and button hover slide-fills. **Never used as a large section or card background.** |

### Official Logo Adaptive Presentation
- **Light Surfaces (`#F4F3EE`)**: Uses `public/assets/logo.png` (official transparent-background PNG).
- **Dark Surfaces (`#081E2E`)**: Uses `public/assets/logo-on-dark.png` (pixel-derived directly from the official PNG: the `#007870` Deep Teal `f` stem remains 100% untouched while `#081E2E` navy pixels shift cleanly to `#F4F3EE` preserving alpha anti-aliasing—avoiding CSS `filter: invert()` color distortion and forbidding simplistic SVG substitutes).

---

## 3. Typography & Mainland China Zero-CDN Packaging

All web fonts are bundled locally via npm `@fontsource/*` packages into `dist/assets/`. **Zero Google Fonts CDN or external font requests.**

- **Display Headings (English & Numerals)**:
  - Package: `@fontsource/inter-tight` (`500`, `600`, `700`) + `@fontsource/instrument-serif` (`400`, `400-italic` for restrained editorial emphasis).
  - Metrics: `letter-spacing: -0.03em`, `line-height: 1.02`, fluid display scale `clamp(2.5rem, 5.2vw, 5.25rem)` (>= 4x contrast against `1rem` body copy).
- **Engineering Telemetry, Indices & Data Tables (Monospace)**:
  - Package: `@fontsource/jetbrains-mono` (`400`, `500`, `700`).
  - Metrics: Mandatory `font-variant-numeric: tabular-nums` on all statistics, countdown simulators, chapter timestamps, and comparison matrices.
- **Bilingual Body Stack (EN / 中文)**:
  - Stack: `'Inter Tight', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif`.
  - Bilingual Typographic Tuning: When `lang === 'zh'`, headings relax tracking to `-0.01em` (`line-height: 1.18`) and body paragraphs apply `letter-spacing: 0.02em` with `line-height: 1.75`.

---

## 4. Grid Architecture, Rhythm & Judge-First Scannability

- **5-Minute Judge Rule**: Copy is concise, scannable, and surgical. Every core performance metric, disaster pain-point figure, and competitive delta is **oversized, bolded, and tabular-aligned** so a Conrad Challenge judge grasps the full engineering & commercial logic in under 90 seconds of scrolling.
- **12-Column Asymmetric Swiss Grid**:
  - Container: `max-w-[1360px] mx-auto px-6 md:px-12`.
  - **Sticky Narrative Architecture**: `Problem (02)`, `Innovation (04)`, and `Technology (05)` employ a **4-column `position: sticky` left anchor** (section index, thesis headline, source footnote) paired with an **8-column scrolling evidence ledger** on desktop (`lg:grid-cols-12`).
- **Generous Architectural Vertical Padding**: Major sections enforce `py-28 lg:py-44` vertical breathing room separated by full-bleed `1px` structural hairlines.

---

## 5. Motion & Micro-Interaction Discipline

- **Single Architectural Easing Curve**: All `framer-motion` viewport reveals lock strictly to `ease: [0.16, 1, 0.3, 1]`, duration `0.65s`, vertical displacement `y: 16 -> 0` (`viewport={{ once: true, margin: "-60px" }}`).
- **Photography Reveal & Hover**: Sharp-cornered `overflow-hidden` frames; hover scales imagery gently to `scale(1.03)` over `700ms cubic-bezier(0.16, 1, 0.3, 1)`.
- **Interactive Controls**: Rectangular `1px` bordered buttons with horizontal background slide-fill transitions (`#007870` or `#081E2E`), crisp `1px` active tab indicators, and zero layout shift during `EN / 中文` language toggling.

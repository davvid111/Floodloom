# Floodloom Official Website — Engineering & Visual Plan (`PLAN.md`)

## 1. Project Positioning & Lean Canvas Synthesis (Conrad Challenge Compliant)

Based on the uploaded **Floodloom Official Logo** and **Floodloom Lean Canvas**, this single-page responsive website presents **Floodloom（防洪毯）** — an **8 m / 10 m continuous roll-out, water-activated self-stabilizing textile flood barrier** engineered for rapid threshold protection across underground garages, commercial storefronts, industrial facilities, and residential entrances.

### Confidentiality Red-Line Audit (Strictly Enforced)
To comply with Conrad Challenge public website safety rules while preserving technical credibility from the Lean Canvas:
- **INCLUDED (Validated Non-Confidential Engineering & Benchmark Data)**:
  - **Deployment Efficiency**: `10 m` unrolled in **`20s`**, full deployment & end-sealing in **`60s`** by 2 duty staff (and **`< 3 min`** single-person residential/shopfront doorway deployment).
  - **Physical & Reuse Targets**: **`2.5 kg/m`** lightweight textile structure, **`0.5 m`** static water head held for **`4 hours`** (`≤ 0.5 L/min·m` controlled seepage), **`100+` reuse cycles** via modular replaceable ground-wear strips & compression end-seals.
  - **Authoritative Disaster & Benchmark Citations**:
    - *China Ministry of Emergency Management (MEM 2025 National Natural Disaster Report)*: **43** regional heavy rainfall processes and **RMB 166.58 Billion (`1,665.76 亿元`)** in direct flood & geological disaster economic losses in 2025; complemented by global *UNDRR / WMO / EM-DAT* urban flash-flood trends.
    - *USACE Engineering Manual (Sec. 2, p. 25)*: **~197 sandbags** required to protect a 10 m entrance at just 0.3 m height.
    - *Existing Hardware Constraints*: Rigid box barriers (*e.g., NOAQ BW52*, ~6.78 kg/m piecewise assembly) and conventional flexible dams (*e.g., Water Gate*, requiring ~2.0 m forward ground apron depth) or fixed civil flood gates.
- **EXCLUDED & HARD-BLOCKED (Commercial & Technical Secrets)**:
  - Zero mention of unit manufacturing cost, prototype cost, planned customer spend per meter, kit retail prices, variable costs, gross/contribution margins, or pilot conversion metrics.
  - Zero disclosure of proprietary lamination/coating chemical formulations, manufacturing tolerances (`加工公差`), internal water-stop sequence parameters (`止水顺序参数`), or QA inspection thresholds.

---

## 2. Tech Stack & Directory Structure

- **Core Stack**: `Vite 6` + `React 18` + `TypeScript 5` + `Tailwind CSS 3` + `Framer Motion` + `Lucide React` (strictly for minimal technical arrows/play controls—never decorative 3-column icon cards).
- **Zero-CDN Mainland China Direct Access**:
  - Local font bundling via `@fontsource/inter-tight`, `@fontsource/instrument-serif`, and `@fontsource/jetbrains-mono`.
  - All images, official adaptive PNG logos, and SVG technical diagrams packaged locally.
  - Video player uses a **zero-external-request architectural poster preview** until the user explicitly initiates playback (preventing YouTube iframe TCP timeouts in Mainland China when VPN is off).

```text
floodloom/
├── DESIGN_SYSTEM.md                # Mandatory Awwwards editorial aesthetic constraints
├── PLAN.md                         # Engineering, token, narrative & deployment blueprint
├── ASSETS_GUIDE.md                 # Documentary photography specs, replacement rules & prompts
├── DEPLOY.md                       # GitHub SSH + Cloudflare Pages + .us DNS + No-VPN checklist
├── index.html                      # Clean metadata, favicon, zero external CDN links
├── package.json                    # Dependencies & static build scripts
├── vite.config.ts                  # Pure static SPA build -> dist/ (Cloudflare Pages ready)
├── tailwind.config.js              # Locked Design Tokens (#081E2E, #007870, #F4F3EE, fonts)
├── public/
│   ├── assets/
│   │   ├── logo.png                # Official uploaded transparent Floodloom logo (for #F4F3EE)
│   │   └── logo-on-dark.png        # Pixel-derived official logo variant (for #081E2E dark chapters)
│   └── images/
│       ├── hero-flood-threshold.jpg
│       ├── product-macro-weave.jpg
│       ├── rd-01-sketch.jpg
│       ├── rd-02-fabrication.jpg
│       ├── rd-03-tanktest.jpg
│       └── rd-04-fieldtest.jpg
└── src/
    ├── main.tsx                    # Local @fontsource CSS imports + root mount
    ├── App.tsx                     # Bilingual state provider, SVG paper grain, 8-chapter flow
    ├── index.css                   # Tabular numeral rules, hairline utilities, selection styles
    ├── config/
    │   └── siteConfig.ts           # Single source of truth: brand names, metrics, videos, team, EN/ZH copy
    ├── context/
    │   └── LanguageContext.tsx     # Default 'en', instant EN / 中文 toggle + <html lang> sync
    └── components/
        ├── Navbar.tsx              # Fixed minimal hairline bar: Official Logo + 6 anchors + EN/中文
        ├── HeroSection.tsx         # 01: 100vh dark rainstorm hero + plain definition + 3-metric grid bar
        ├── ProblemSection.tsx      # 02: Sticky 4+8 layout: MEM/WMO data -> 3 legacy failures -> thesis
        ├── ProductSection.tsx      # 03: Scenario switcher + 180s deployment simulator + Swiss matrix
        ├── InnovationSection.tsx   # 04: Dark chapter: First-principles 3-step mechanics + modular core + IP
        ├── TechnologySection.tsx   # 05: Interactive 1px CAD 4-layer cross-section + 4-card 35mm R&D wall
        ├── VideoSection.tsx        # 06: Global (YouTube) / China (Bilibili) dual-route player + chapters
        ├── SdgSection.tsx          # 07: Editorial alignment with UN SDG 11, SDG 12 & SDG 13
        ├── TeamSection.tsx         # 08: Origin story, advisor slot & 5-member roster (Liu Yuhan #1)
        └── Footer.tsx              # Minimal #081E2E footer: Logo, contact, GitHub, Conrad declaration
```

---

## 3. Design Tokens (Extracted from Official Floodloom Logo)

- **Deep Marine Navy (`--bg-navy` / `--text-ink`)**: `#081E2E` (Primary typography, dark narrative chapters, primary CTA fill).
- **Logo Deep Teal (`--accent-teal`)**: `#007870` (Strictly ≤ 5% highlight: key metric figures, active tab rules, interactive CAD layer focus, hover fill).
- **Architectural Warm Off-White (`--bg-paper`)**: `#F4F3EE` (Primary light canvas with subtle `0.025` inline SVG paper grain; no `#FFFFFF` pure white blocks).
- **Secondary Slate & Hairlines**: `#4E5D68` / `#52626E` muted ink; `1px solid #D9D8D0` (`rgba(8, 30, 46, 0.12)`) on light canvas and `rgba(244, 243, 238, 0.14)` on dark canvas.
- **Motion Curve**: Single architectural easing `[0.16, 1, 0.3, 1]` (`y: 16 -> 0`, image hover `scale: 1.03` over `700ms`).

---

## 4. Narrative Rhythm & Section-by-Section Blueprint

| # | Anchor / Component | Canvas | Layout & Key Interactive Elements |
| :- | :--- | :--- | :--- |
| **Nav** | `Navbar.tsx` | Adaptive | Official `logo.png` / `logo-on-dark.png`, 6 section anchors (`Problem`, `Product`, `Innovation`, `Technology`, `SDG`, `Team`), instant `EN / 中文` switch (defaults to `EN`). |
| **01** | `Hero` (`#hero`) | `#081E2E` + Photo | `100vh` full-bleed threshold storm scene; plain-language one-sentence definition + emergency scenario ("Unroll protection before the water arrives"); bottom `1px` 3-metric bar (**`60s / 10m` Deployment**, **`2.5 kg/m` Handling Weight**, **`100+ Cycles` Modular Reuse**); CTAs: `Watch Innovation Video` & `Explore Engineering`. |
| **02** | `Problem` (`#problem`) | `#F4F3EE` | **4-col Sticky + 8-col Scroll**: (1) Oversized third-party figures (**43** regional storm events & **RMB 166.58B** 2025 flood losses — *China MEM*; global urban flash-flood data — *UNDRR/WMO*); (2) `01/02/03` breakdown of sandbags (**~197 bags / 10m**, *USACE*), rigid/apron barriers, and contaminated waste; (3) One-sentence ideal product bridge. |
| **03** | `Product` (`#product`) | `#F4F3EE` | (1) **3-Scenario Switcher** (*Commercial & Underground Garage 10m*, *Streetfront Retail*, *Residential Threshold*) with full-scene & macro weave views; (2) **Interactive 180s Flash-Flood Warning Simulator** comparing Floodloom (`100% sealed at 60s`) vs. Sandbags (`< 12% stacked at 180s`); (3) **6-Row Swiss Hairline Competitive Matrix** (`Floodloom` vs. `Traditional Sandbags` vs. `Fixed / Rigid Flood Gates`, zero pricing/cost columns). |
| **04** | `Innovation` (`#innovation`) | `#081E2E` | **4-col Sticky + 8-col Scroll**: First-principles physics without dense math (`Step 01` Continuous Roll-Out → `Step 02` Buoyant Crest Lift + Hydrostatic Ground Apron Pinning → `Step 03` Compression End-Seals & Filter-Style Modular Wear/Seal Replacement) + `Patent Pending / Proprietary Structural Design` notice. |
| **05** | `Technology` (`#technology`) | `#F4F3EE` | (1) **Interactive 1px Architectural Cross-Section SVG** of the 4 macro layers (Hydrophobic Outer Shield, Baffled Load-Transfer & Buoyancy Core, High-Friction Replaceable Ground Skirt, Compression End-Seal Interlock) with click-to-inspect specs & trade-secret boundary notice; (2) **4-Card 35mm Documentary R&D Validation Wall** (`01 CAD Geometry` → `02 Textile Fabrication` → `03 Hydrostatic Tank Test` → `04 Real Floodwater Field Iteration`). |
| **06** | `Video` (`#video`) | `#081E2E` | Widescreen `16:9` showcase with **Global Division (YouTube Unlisted)** / **China Division (Bilibili / Direct)** switch, Mainland-safe click-to-mount embed, and 4m50s clickable chapter index (`00:00 Problem`, `00:30 How It Works`, `02:30 Validation & Testing`, `03:30 Impact & Vision`). |
| **07** | `SDG` (`#sdg`) | `#F4F3EE` | Restrained Swiss editorial alignment to **SDG 11** (Urban Flood Resilience), **SDG 12** (Replacing ~197 single-use sandbags per 10m with 100+ cycle modular hardware), and **SDG 13** (Frontline Climate Adaptation). |
| **08** | `Team & Footer` (`#team`) | `#F4F3EE` → `#081E2E` | Origin story & Engineering/Testing Advisor slot; **5-member roster strictly ordered** (`1. Liu Yuhan` Captain first, followed by `2. Pan Ziou`, `3. Qin Zixi`, `4. Li Junhan`, `5. Du Yihang` with clear `siteConfig.ts` comments); minimal `#081E2E` footer with official Logo, contact email, GitHub/social slots, and Conrad Challenge declaration. |

---

## 5. Copyright-Free Documentary Visual Asset Manifest

All 6 photographic assets will be bespoke-generated via Nano Banana (`image-generator`) in unified **35mm documentary cinema realism** (cold storm atmosphere, tungsten/sodium practical reflections, natural film grain, deep `#081E2E` & `#007870` industrial fabric tones) and saved directly into `public/images/`, accompanied by `ASSETS_GUIDE.md` for seamless 1:1 filename replacement with real team photos later:

1. `public/images/hero-flood-threshold.jpg` — Low-angle 35mm night rainstorm shot outside an urban commercial/residential threshold; a deployed deep marine navy & deep teal textile flood barrier cleanly holds back渾浊/muddy street floodwater while keeping the interior floor dry.
2. `public/images/product-macro-weave.jpg` — Studio macro photography of high-denier hydrophobic industrial weave, reinforced ripstop seam stitching, deep teal baffled chamber ribs, and crisp water droplets beading on the surface.
3. `public/images/rd-01-sketch.jpg` — 35mm overhead documentary photo of an engineering desk with CAD hydrostatic cross-section blueprints, vernier calipers, and industrial textile swatch samples.
4. `public/images/rd-02-fabrication.jpg` — 35mm workshop documentary shot of cutting, heat-sealing, and stitching deep teal/navy heavy-duty waterproof membranes and tensile webbing.
5. `public/images/rd-03-tanktest.jpg` — 35mm laboratory flume / acrylic hydrostatic water-tank test showing 0.5 m water head pressing against a scaled Floodloom barrier section with dry downstream gauges.
6. `public/images/rd-04-fieldtest.jpg` — 35mm outdoor rainy driveway/garage ramp field validation test showing rapid roll-out sealing against pooling stormwater.

---

## 6. Cloudflare Pages Build & Deployment Parameters

- **Repository Name**: `floodloom` (GitHub via SSH `git@github.com:<username>/floodloom.git`)
- **Framework Preset**: `Vite`
- **Build Command**: `npm run build`
- **Build Output Directory**: `dist`
- **Node.js Version**: `20` (`NODE_VERSION = 20`)
- **Vite Base Path**: `base: '/'` (configured cleanly in `vite.config.ts` with static asset paths under `/assets/...` and `/images/...` so root and custom `.us` domains resolve with zero 404s or white screens).

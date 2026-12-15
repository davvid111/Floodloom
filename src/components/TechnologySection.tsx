import React, { useState } from 'react';
import { ArrowUpRight, Box, Lock, Unlock } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { Reveal, SectionEyebrow } from './Reveal';

export const TechnologySection: React.FC = () => {
  const { lang, t } = useLanguage();
  const { technology } = siteConfig;

  const [activeLayerIdx, setActiveLayerIdx] = useState(0);
  const [interactive3D, setInteractive3D] = useState(false);
  const activeLayer = technology.layers[activeLayerIdx];

  return (
    <section id="technology" className="bg-paper py-28 text-navy hairline-b-light lg:py-44">
      <div className="editorial-container space-y-24 lg:space-y-32">
        {/* Section Heading */}
        <Reveal>
          <div className="max-w-3xl">
            <SectionEyebrow text={t(technology.indexLabel)} />
            <h2
              className={`font-sans font-semibold text-navy ${
                lang === 'en'
                  ? 'text-[clamp(2rem,3.5vw,3.25rem)] leading-[1.06] tracking-[-0.03em]'
                  : 'text-[clamp(1.8rem,2.9vw,2.75rem)] leading-[1.18] tracking-[-0.01em]'
              }`}
            >
              {t(technology.title)}
            </h2>
          </div>
        </Reveal>

        {/* PART 1: Interactive 1px Architectural 4-Layer Macro Cross-Section */}
        <Reveal delay={0.05}>
          <div className="hairline-border-light bg-paper">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left 7 Columns: Precision 1px CAD Cross-Section Interactive SVG */}
              <div className="flex flex-col justify-between bg-paperMuted/45 p-6 md:p-9 lg:col-span-7 lg:border-r lg:border-navy/12">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 hairline-b-light">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-navy">
                    {lang === 'en'
                      ? 'CAD MACRO CROSS-SECTION · CLICK LAYER TO INSPECT'
                      : '宏观四层结构工程剖面图 · 点击图层编号查看说明'}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-teal">
                    ACTIVE: {activeLayer.code}
                  </span>
                </div>

                {/* Architectural CAD SVG Drawing */}
                <div className="my-6">
                  <svg
                    viewBox="0 0 620 330"
                    className="h-auto w-full select-none"
                    role="img"
                    aria-label="Floodloom 4-layer macro structural cross-section diagram"
                  >
                    {/* Subtle Architectural Grid Lines */}
                    {[60, 120, 180, 240].map((gy) => (
                      <line
                        key={gy}
                        x1="30"
                        y1={gy}
                        x2="590"
                        y2={gy}
                        stroke="rgba(8,30,46,0.06)"
                        strokeWidth="1"
                      />
                    ))}
                    {[120, 240, 360, 480].map((gx) => (
                      <line
                        key={gx}
                        x1={gx}
                        y1="25"
                        x2={gx}
                        y2="275"
                        stroke="rgba(8,30,46,0.06)"
                        strokeWidth="1"
                      />
                    ))}

                    {/* Concrete Pavement Baseline & Hatching */}
                    <line
                      x1="30"
                      y1="275"
                      x2="590"
                      y2="275"
                      stroke="#081E2E"
                      strokeWidth="1.5"
                    />
                    {Array.from({ length: 27 }).map((_, i) => {
                      const hx = 45 + i * 20;
                      return (
                        <line
                          key={hx}
                          x1={hx}
                          y1="275"
                          x2={hx - 12}
                          y2="292"
                          stroke="rgba(8,30,46,0.22)"
                          strokeWidth="1"
                        />
                      );
                    })}

                    {/* Upstream Static Water Profile (0.5m Head) */}
                    <path
                      d="M 40 105 L 395 105 L 352 262 L 40 262 Z"
                      fill="rgba(0,120,112,0.09)"
                    />
                    <line
                      x1="40"
                      y1="105"
                      x2="395"
                      y2="105"
                      stroke="#007870"
                      strokeWidth="1"
                      strokeDasharray="5 4"
                    />
                    <text
                      x="48"
                      y="96"
                      fill="#007870"
                      fontSize="10.5"
                      fontFamily="JetBrains Mono, monospace"
                      fontWeight="600"
                    >
                      {lang === 'en'
                        ? 'DESIGN STATIC WATER HEAD: 0.50 m (4h TARGET)'
                        : '设计静水防护水位：0.50 m（4h 保持目标）'}
                    </text>

                    {/* Vertical Dimension Scale on Left */}
                    <line
                      x1="54"
                      y1="105"
                      x2="54"
                      y2="275"
                      stroke="rgba(8,30,46,0.45)"
                      strokeWidth="1"
                    />
                    <line x1="48" y1="105" x2="60" y2="105" stroke="#081E2E" strokeWidth="1" />
                    <line x1="48" y1="275" x2="60" y2="275" stroke="#081E2E" strokeWidth="1" />
                    <text
                      x="64"
                      y="194"
                      fill="#081E2E"
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      H = 0.5 m
                    </text>

                    {/* LAYER 03: High-Friction Hydrostatic Skirt & Replaceable Bottom Wear Strip */}
                    <g
                      onClick={() => setActiveLayerIdx(2)}
                      className="cursor-pointer"
                    >
                      <rect
                        x="110"
                        y="264"
                        width="254"
                        height="11"
                        fill={activeLayerIdx === 2 ? '#007870' : '#081E2E'}
                        opacity={activeLayerIdx === 2 ? 0.95 : 0.7}
                      />
                      <line
                        x1="110"
                        y1="264"
                        x2="364"
                        y2="264"
                        stroke={activeLayerIdx === 2 ? '#007870' : '#081E2E'}
                        strokeWidth="2"
                      />
                    </g>

                    {/* LAYER 02: Buoyant Crest Chamber & Baffled Load-Transfer Webbing Core */}
                    <g
                      onClick={() => setActiveLayerIdx(1)}
                      className="cursor-pointer"
                    >
                      {/* Baffled Chamber Interior */}
                      <path
                        d="M 210 262 L 404 92 L 364 262 Z"
                        fill={
                          activeLayerIdx === 1
                            ? 'rgba(0,120,112,0.24)'
                            : 'rgba(8,30,46,0.08)'
                        }
                        stroke={activeLayerIdx === 1 ? '#007870' : 'rgba(8,30,46,0.45)'}
                        strokeWidth={activeLayerIdx === 1 ? '2' : '1'}
                      />
                      {/* Tensile Webbing Straps */}
                      <line
                        x1="210"
                        y1="262"
                        x2="396"
                        y2="104"
                        stroke={activeLayerIdx === 1 ? '#007870' : '#081E2E'}
                        strokeWidth={activeLayerIdx === 1 ? '2.5' : '1.5'}
                        strokeDasharray="6 3"
                      />
                      <line
                        x1="275"
                        y1="262"
                        x2="386"
                        y2="142"
                        stroke={activeLayerIdx === 1 ? '#007870' : 'rgba(8,30,46,0.5)'}
                        strokeWidth="1.2"
                        strokeDasharray="4 3"
                      />
                      {/* Closed-Cell Buoyant Leading Crest Cylinder */}
                      <circle
                        cx="408"
                        cy="84"
                        r="16"
                        fill={activeLayerIdx === 1 ? '#007870' : '#F4F3EE'}
                        stroke="#081E2E"
                        strokeWidth="2"
                      />
                      <circle
                        cx="408"
                        cy="84"
                        r="7"
                        fill="none"
                        stroke={activeLayerIdx === 1 ? '#F4F3EE' : '#007870'}
                        strokeWidth="1.2"
                      />
                    </g>

                    {/* LAYER 01: Abrasion-Resistant Hydrophobic Outer Woven Shield */}
                    <g
                      onClick={() => setActiveLayerIdx(0)}
                      className="cursor-pointer"
                    >
                      <path
                        d="M 110 261 L 352 261 L 394 94 C 398 76, 418 70, 424 88 L 368 264"
                        fill="none"
                        stroke={activeLayerIdx === 0 ? '#007870' : '#081E2E'}
                        strokeWidth={activeLayerIdx === 0 ? '4.5' : '3'}
                      />
                    </g>

                    {/* LAYER 04: Tension-Tight Compression End-Seal & Abutment Interlock */}
                    <g
                      onClick={() => setActiveLayerIdx(3)}
                      className="cursor-pointer"
                    >
                      <rect
                        x="472"
                        y="70"
                        width="30"
                        height="205"
                        fill={
                          activeLayerIdx === 3
                            ? 'rgba(0,120,112,0.18)'
                            : 'rgba(8,30,46,0.06)'
                        }
                        stroke={activeLayerIdx === 3 ? '#007870' : '#081E2E'}
                        strokeWidth={activeLayerIdx === 3 ? '2.2' : '1.2'}
                      />
                      {/* Compression Clamping Bolts */}
                      {[100, 155, 210, 252].map((by) => (
                        <circle
                          key={by}
                          cx="487"
                          cy={by}
                          r="3.5"
                          fill={activeLayerIdx === 3 ? '#007870' : '#081E2E'}
                        />
                      ))}
                      {/* Sidewall Projection Reference Dashed Lines */}
                      <line
                        x1="422"
                        y1="84"
                        x2="472"
                        y2="84"
                        stroke={activeLayerIdx === 3 ? '#007870' : 'rgba(8,30,46,0.35)'}
                        strokeWidth="1"
                        strokeDasharray="3 3"
                      />
                      <line
                        x1="368"
                        y1="264"
                        x2="472"
                        y2="264"
                        stroke={activeLayerIdx === 3 ? '#007870' : 'rgba(8,30,46,0.35)'}
                        strokeWidth="1"
                        strokeDasharray="3 3"
                      />
                    </g>

                    {/* Interactive Callout Number Pins (01, 02, 03, 04) */}
                    {[
                      { idx: 0, label: '01', cx: 315, cy: 158, lx: 372, ly: 192 },
                      { idx: 1, label: '02', cx: 408, cy: 44, lx: 408, ly: 68 },
                      { idx: 2, label: '03', cx: 195, cy: 308, lx: 195, ly: 275 },
                      { idx: 3, label: '04', cx: 542, cy: 158, lx: 502, ly: 158 },
                    ].map((pin) => {
                      const selected = activeLayerIdx === pin.idx;
                      return (
                        <g
                          key={pin.label}
                          onClick={() => setActiveLayerIdx(pin.idx)}
                          className="cursor-pointer"
                        >
                          <line
                            x1={pin.cx}
                            y1={pin.cy}
                            x2={pin.lx}
                            y2={pin.ly}
                            stroke={selected ? '#007870' : '#081E2E'}
                            strokeWidth="1"
                          />
                          <rect
                            x={pin.cx - 16}
                            y={pin.cy - 12}
                            width="32"
                            height="24"
                            fill={selected ? '#007870' : '#F4F3EE'}
                            stroke={selected ? '#007870' : '#081E2E'}
                            strokeWidth="1.2"
                          />
                          <text
                            x={pin.cx}
                            y={pin.cy + 4}
                            textAnchor="middle"
                            fill={selected ? '#F4F3EE' : '#081E2E'}
                            fontSize="11"
                            fontFamily="JetBrains Mono, monospace"
                            fontWeight="700"
                          >
                            {pin.label}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                {/* Mandatory Confidentiality & Trade-Secret Notice */}
                <div className="border-l-[2px] border-navy/50 pl-3.5 font-mono text-[11px] leading-relaxed text-slateMuted">
                  {t(technology.confidentialityNotice)}
                </div>
              </div>

              {/* Right 5 Columns: Layer Selector & Engineering Specification Readout */}
              <div className="flex flex-col justify-between lg:col-span-5">
                <div className="divide-y divide-navy/12 hairline-b-light">
                  {technology.layers.map((layer, idx) => {
                    const isSelected = idx === activeLayerIdx;
                    return (
                      <button
                        key={layer.id}
                        type="button"
                        onClick={() => setActiveLayerIdx(idx)}
                        className={`flex w-full items-start justify-between gap-4 px-6 py-4 text-left transition-colors ${
                          isSelected
                            ? 'bg-navy text-paper'
                            : 'bg-paper text-navy hover:bg-paperMuted/75'
                        }`}
                      >
                        <div>
                          <div
                            className={`flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] ${
                              isSelected ? 'text-paper/80' : 'text-slateMuted'
                            }`}
                          >
                            {isSelected && <span className="inline-block h-1.5 w-1.5 shrink-0 bg-teal" />}
                            <span>{layer.code} // {t(layer.roleTag)}</span>
                          </div>
                          <div className="mt-1 font-sans text-sm font-semibold md:text-[15px]">
                            {t(layer.shortName)}
                          </div>
                        </div>
                        <span
                          className={`mt-1 font-mono text-xs font-bold ${
                            isSelected ? 'text-paper' : 'text-navy/35'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Active Layer Detailed Engineering Readout */}
                <div className="p-6 md:p-8">
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-teal">
                    {activeLayer.code} · {lang === 'en' ? 'ENGINEERING BRIEF' : '结构工程说明'}
                  </div>
                  <h3 className="mt-2 font-sans text-lg font-semibold text-navy md:text-xl">
                    {t(activeLayer.shortName)}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slateMuted md:text-[15px]">
                    {t(activeLayer.description)}
                  </p>
                  <div className="mt-5 bg-paperMuted/80 px-4 py-3 font-mono text-xs font-medium text-navy hairline-border-light">
                    {t(activeLayer.engineeringSpec)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* PART 1.5: Interactive 3D WebGL 2 Simulation Stage (R12 8m Storefront) */}
        <Reveal delay={0.08}>
          <div id="simulation-3d" className="scroll-mt-24">
            <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div className="max-w-3xl">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-teal">
                  <Box className="h-3.5 w-3.5" />
                  <span>{t(technology.simulation3d.eyebrow)}</span>
                </div>
                <h3 className="mt-2 font-sans text-xl font-semibold text-navy md:text-2xl">
                  {t(technology.simulation3d.title)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slateMuted">
                  {t(technology.simulation3d.subtitle)}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 border border-navy/20 bg-paperMuted px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-navy">
                  <span className="inline-block h-1.5 w-1.5 bg-teal" />
                  {t(technology.simulation3d.rigorBadge)}
                </span>
                <a
                  href={technology.simulation3d.iframeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 bg-navy px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-paper transition-colors hover:bg-teal"
                >
                  <span>{t(technology.simulation3d.fullscreenButton)}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="hairline-border-light bg-navy text-paper">
              {/* Top Control Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 hairline-b-dark md:px-6">
                <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-paper/80">
                  <span className="inline-block h-2 w-2 bg-teal" />
                  <span>THREE.JS WEBGL 2 · ZERO-CDN LOCAL ENGINE</span>
                </div>
                <button
                  type="button"
                  onClick={() => setInteractive3D((prev) => !prev)}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                    interactive3D
                      ? 'bg-teal text-paper'
                      : 'border border-paper/30 text-paper/85 hover:border-paper hover:text-paper'
                  }`}
                >
                  {interactive3D ? (
                    <>
                      <Unlock className="h-3 w-3" />
                      <span>{t(technology.simulation3d.releaseButton)}</span>
                    </>
                  ) : (
                    <>
                      <Lock className="h-3 w-3" />
                      <span>{t(technology.simulation3d.activateButton)}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Embedded Live 3D WebGL 2 Canvas with Scroll-Trap Guard */}
              <div className="relative h-[560px] w-full bg-[#080f16] sm:h-[620px] lg:h-[700px]">
                <iframe
                  src={technology.simulation3d.iframeUrl}
                  title="Floodloom R12 8m Storefront Interactive 3D WebGL Simulation"
                  loading="lazy"
                  allowFullScreen
                  className="h-full w-full border-0"
                />

                {/* Click-to-activate guard prevents accidental mouse-wheel trapping while scrolling the main site */}
                {!interactive3D && (
                  <button
                    type="button"
                    onClick={() => setInteractive3D(true)}
                    aria-label={t(technology.simulation3d.activateButton)}
                    className="group absolute inset-0 flex items-center justify-center bg-navy/10 transition-colors hover:bg-navy/25 focus:outline-none"
                  >
                    <span className="inline-flex items-center gap-2.5 border border-paper/45 bg-navy/90 px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-paper backdrop-blur-sm transition-colors group-hover:border-teal group-hover:bg-teal">
                      <Box className="h-4 w-4" />
                      <span>{t(technology.simulation3d.activateButton)}</span>
                    </span>
                  </button>
                )}
              </div>

              {/* Bottom 3-Column 3D Simulation Specification Ledger */}
              <div className="grid grid-cols-1 divide-y divide-paper/15 hairline-t-dark md:grid-cols-3 md:divide-x md:divide-y-0">
                {technology.simulation3d.specsBar.map((item, sIdx) => (
                  <div key={sIdx} className="px-5 py-4 md:px-6">
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-paper/60">
                      0{sIdx + 1} // {t(item.label)}
                    </div>
                    <div className="mt-1 font-mono text-xs font-semibold text-paper tabular-nums">
                      {t(item.value)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* PART 2: Iteration & Validation Wall (4-Card 35mm Documentary R&D Evidence) */}
        <Reveal delay={0.1}>
          <div>
            <div className="mb-8 flex flex-col justify-between gap-3 pb-4 hairline-b-light md:flex-row md:items-end">
              <div>
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-teal">
                  {t(technology.rdWallTitle)}
                </div>
                <p className="mt-1.5 text-sm text-slateMuted">
                  {t(technology.rdWallSubtitle)}
                </p>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-slateMuted">
                STAGE 01 → STAGE 04 CLOSED LOOP
              </span>
            </div>

            <div className="grid grid-cols-1 hairline-border-light md:grid-cols-2 lg:grid-cols-4">
              {technology.rdStages.map((stage, idx) => (
                <article
                  key={stage.code}
                  className={`flex flex-col justify-between bg-paper ${
                    idx > 0 ? 'border-t border-navy/12 lg:border-l lg:border-t-0' : ''
                  } ${idx === 1 ? 'md:border-l md:border-t-0' : ''} ${
                    idx === 3 ? 'md:border-l' : ''
                  }`}
                >
                  <div>
                    <div className="group relative aspect-[4/3] w-full overflow-hidden bg-navy">
                      <img
                        src={stage.image}
                        alt={t(stage.phase)}
                        className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                      />
                      <div className="absolute left-3 top-3 bg-navy/90 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-paper hairline-border-dark">
                        {stage.code}
                      </div>
                    </div>

                    <div className="p-5 md:p-6">
                      <h3 className="font-sans text-base font-semibold leading-snug text-navy">
                        {t(stage.phase)}
                      </h3>
                      <p className="mt-2.5 text-xs leading-relaxed text-slateMuted md:text-[13px]">
                        {t(stage.summary)}
                      </p>
                    </div>
                  </div>

                  <div className="mx-5 mb-5 border-t border-navy/12 pt-3 font-mono text-[11px] font-semibold text-teal md:mx-6 md:mb-6">
                    {t(stage.metricBadge)}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { Reveal, SectionEyebrow } from './Reveal';
import { StormRainCanvas } from './StormAtmosphere';
import { TiltSurface } from './TiltSurface';

export const InnovationSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const { innovation } = siteConfig;
  const [activeStepIdx, setActiveStepIdx] = useState(1); // Start on dramatic hydrostatic lift stage

  return (
    <section
      id="innovation"
      className="storm-caustic-backdrop relative overflow-hidden py-24 text-paper hairline-b-dark lg:py-36"
    >
      <StormRainCanvas intensity="subtle" />

      <div className="editorial-container relative z-10 space-y-16 lg:space-y-20">
        {/* Top Thesis Header */}
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionEyebrow text={t(innovation.indexLabel)} dark />
              <h2
                className={`font-sans font-semibold text-paper ${
                  lang === 'en'
                    ? 'text-[clamp(1.95rem,3.3vw,3.1rem)] leading-[1.06] tracking-[-0.03em]'
                    : 'text-[clamp(1.75rem,2.8vw,2.65rem)] leading-[1.2] tracking-[-0.01em]'
                }`}
              >
                {t(innovation.title)}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-paper/75 md:text-[15px]">
                {t(innovation.thesis)}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Interactive 3-Stage Spatial Mechanics Theater */}
        <Reveal delay={0.05}>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left 6 Cols: Interactive Animated Cross-Section Viewport (Matches Real 4-Hole Wedge Geometry!) */}
            <div className="lg:col-span-6">
              <TiltSurface
                maxTilt={3}
                className="glass-marine-elevated flex h-full flex-col justify-between rounded-[3px] p-6 md:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-paper/15 pb-3.5 font-mono text-[10px] uppercase tracking-[0.14em]">
                  <span className="text-[#7FE2D4]">
                    {lang === 'en'
                      ? `STAGE 0${activeStepIdx + 1} // LIVE PHYSICAL MECHANISM`
                      : `阶段 0${activeStepIdx + 1} // 物理力学实时演化图`}
                  </span>
                  <span className="text-paper/65">R12 WEDGE + 4-HOLE DIAPHRAGM</span>
                </div>

                <div className="my-6">
                  <svg
                    viewBox="0 0 480 250"
                    className="h-auto w-full"
                    role="img"
                    aria-label="Interactive 3-stage Floodloom physical deployment and hydrostatic self-sealing mechanism"
                  >
                    {/* Subtle Spatial Grid */}
                    {[60, 110, 160].map((gy) => (
                      <line
                        key={gy}
                        x1="20"
                        y1={gy}
                        x2="460"
                        y2={gy}
                        stroke="rgba(244,243,238,0.06)"
                        strokeWidth="1"
                      />
                    ))}

                    {/* Concrete Pavement Baseline & Hatching */}
                    <line
                      x1="20"
                      y1="210"
                      x2="460"
                      y2="210"
                      stroke="rgba(244,243,238,0.5)"
                      strokeWidth="1.5"
                    />
                    {Array.from({ length: 22 }).map((_, i) => (
                      <line
                        key={i}
                        x1={32 + i * 20}
                        y1="210"
                        x2={22 + i * 20}
                        y2="222"
                        stroke="rgba(244,243,238,0.18)"
                        strokeWidth="1"
                      />
                    ))}

                    {/* STEP 01: Continuous Unrolling Along Threshold (0-20s) */}
                    {activeStepIdx === 0 && (
                      <g>
                        {/* Unrolled Flat Membrane + Ground Apron */}
                        <rect
                          x="48"
                          y="200"
                          width="275"
                          height="8"
                          fill="#EB6A3A"
                          opacity="0.92"
                        />
                        {/* Coiled Roll Advancing Rightward */}
                        <circle
                          cx="326"
                          cy="176"
                          r="28"
                          fill="#081E2E"
                          stroke="#EB6A3A"
                          strokeWidth="4"
                        />
                        <circle
                          cx="326"
                          cy="176"
                          r="19"
                          fill="none"
                          stroke="#0E9A8E"
                          strokeWidth="2.5"
                        />
                        <circle
                          cx="326"
                          cy="176"
                          r="10"
                          fill="none"
                          stroke="#F2C335"
                          strokeWidth="2"
                        />
                        {/* Motion Arrow */}
                        <line
                          x1="364"
                          y1="176"
                          x2="430"
                          y2="176"
                          stroke="#7FE2D4"
                          strokeWidth="2"
                        />
                        <polyline
                          points="421,169 431,176 421,183"
                          fill="none"
                          stroke="#7FE2D4"
                          strokeWidth="2"
                        />
                        <text
                          x="52"
                          y="145"
                          fill="#7FE2D4"
                          fontSize="11"
                          fontFamily="JetBrains Mono, monospace"
                          fontWeight="600"
                        >
                          {lang === 'en'
                            ? '00s–20s: SINGLE 8m/10m CONTINUOUS UNROLL'
                            : '00–20s：单卷 8m/10m 主防线一气呵成平铺'}
                        </text>
                        <text
                          x="52"
                          y="165"
                          fill="rgba(244,243,238,0.72)"
                          fontSize="10"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {lang === 'en'
                            ? 'Zero middle joints · Flat storage -> Ready position'
                            : '消除传统挡板数十处中段拼缝 · 省去逐块搬运'}
                        </text>
                      </g>
                    )}

                    {/* STEP 02: Incoming Floodwater, Buoyant Lift & 4-Hole Elliptical Diaphragm Tensioning */}
                    {activeStepIdx === 1 && (
                      <g>
                        {/* Incoming Floodwater Body (Left Upstream -> Inside Wedge Chamber) */}
                        <path
                          d="M 24 88 L 368 88 L 395 206 L 24 206 Z"
                          fill="rgba(14, 154, 142, 0.22)"
                        />
                        <line
                          x1="24"
                          y1="88"
                          x2="368"
                          y2="88"
                          stroke="#7FE2D4"
                          strokeWidth="1.5"
                          strokeDasharray="5 4"
                        />

                        {/* Sculpted 4-Hole Elliptical Internal Diaphragm (Teal) */}
                        <path
                          d="M 132 204 L 352 204 L 340 104 L 154 78 Z"
                          fill="rgba(0, 120, 112, 0.72)"
                          stroke="#7FE2D4"
                          strokeWidth="1.4"
                        />
                        {/* 4 Elliptical Holes H1-H4 */}
                        {[172, 222, 272, 316].map((cx, hi) => (
                          <ellipse
                            key={hi}
                            cx={cx}
                            cy={146 + hi * 3}
                            rx="14"
                            ry="34"
                            fill="#081E2E"
                            stroke="#7FE2D4"
                            strokeWidth="1"
                          />
                        ))}

                        {/* Outer Membrane Roof + Rear Foot + Ground Apron */}
                        <polyline
                          points="78,206 392,206 340,104 152,76"
                          fill="none"
                          stroke="#EB6A3A"
                          strokeWidth="4.5"
                          strokeLinejoin="round"
                        />

                        {/* Leading-Edge Cylindrical Buoyant Crest Float (Point A) */}
                        <circle
                          cx="148"
                          cy="74"
                          r="11"
                          fill="#F2C335"
                          stroke="#081E2E"
                          strokeWidth="1.5"
                        />

                        {/* Upward Buoyancy Vector at Point A */}
                        <line x1="148" y1="58" x2="148" y2="34" stroke="#F2C335" strokeWidth="1.8" />
                        <polyline points="143,41 148,32 153,41" fill="none" stroke="#F2C335" strokeWidth="1.8" />

                        {/* Downward Hydrostatic Pinning Vectors onto Ground Apron */}
                        {[98, 132, 200, 268].map((vx) => (
                          <g key={vx}>
                            <line x1={vx} y1="168" x2={vx} y2="198" stroke="#7FE2D4" strokeWidth="1.5" />
                            <polyline points={`${vx - 4},192 ${vx},199 ${vx + 4},192`} fill="none" stroke="#7FE2D4" strokeWidth="1.5" />
                          </g>
                        ))}

                        <text x="28" y="78" fill="#7FE2D4" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">
                          {lang === 'en' ? '50 cm SURGE' : '50 cm 水位'}
                        </text>
                        <text x="166" y="46" fill="#F2C335" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">
                          {lang === 'en' ? 'POINT A BUOYANT LIFT' : 'A 点浮条自动抬升'}
                        </text>
                        <text x="396" y="192" fill="rgba(244,243,238,0.85)" fontSize="10" fontFamily="JetBrains Mono, monospace">
                          {lang === 'en' ? 'DRY SIDE' : '室内干侧'}
                        </text>
                      </g>
                    )}

                    {/* STEP 03: Post-Storm Modular Replaceable Bottom Wear Strip & End-Seal Renewal */}
                    {activeStepIdx === 2 && (
                      <g>
                        {/* Main Structural Textile Body (Preserved 100+ Cycles) */}
                        <rect
                          x="70"
                          y="108"
                          width="340"
                          height="34"
                          fill="#0D2C42"
                          stroke="#7FE2D4"
                          strokeWidth="1.8"
                        />
                        <text
                          x="240"
                          y="129"
                          textAnchor="middle"
                          fill="#F4F3EE"
                          fontSize="11"
                          fontFamily="JetBrains Mono, monospace"
                          fontWeight="600"
                        >
                          {lang === 'en'
                            ? 'MAIN STRUCTURAL BODY (100+ CYCLES TARGET)'
                            : '主体高强织物与四孔隔片（100+ 次复用目标）'}
                        </text>

                        {/* Detach Arrows */}
                        {[150, 240, 330].map((dx) => (
                          <g key={dx}>
                            <line x1={dx} y1="146" x2={dx} y2="174" stroke="#7FE2D4" strokeWidth="1.5" strokeDasharray="3 3" />
                            <polyline points={`${dx - 4},168 ${dx},175 ${dx + 4},168`} fill="none" stroke="#7FE2D4" strokeWidth="1.5" />
                          </g>
                        ))}

                        {/* Modular Detachable Bottom Ground-Wear Strip */}
                        <rect
                          x="70"
                          y="180"
                          width="340"
                          height="24"
                          fill="rgba(14, 154, 142, 0.25)"
                          stroke="#0E9A8E"
                          strokeWidth="2"
                        />
                        <text
                          x="240"
                          y="196"
                          textAnchor="middle"
                          fill="#7FE2D4"
                          fontSize="10.5"
                          fontFamily="JetBrains Mono, monospace"
                          fontWeight="700"
                        >
                          {lang === 'en'
                            ? 'SWAP-IN WEAR SKIRT & END GASKET (FILTER-STYLE RENEWAL)'
                            : '独立快拆底部磨损止水条与端封胶垫（类滤芯替换）'}
                        </text>
                      </g>
                    )}
                  </svg>
                </div>

                {/* Quick Stage Switcher Dots */}
                <div className="flex items-center justify-between border-t border-paper/15 pt-4 font-mono text-[11px]">
                  <span className="text-paper/65">
                    {lang === 'en' ? 'Click any step on the right to animate' : '点击右侧步骤卡片切换力学阶段'}
                  </span>
                  <div className="flex gap-2">
                    {[0, 1, 2].map((i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setActiveStepIdx(i)}
                        className={`h-2.5 w-7 transition-colors ${
                          activeStepIdx === i ? 'bg-[#0E9A8E]' : 'bg-paper/20 hover:bg-paper/45'
                        }`}
                        aria-label={`Select Step ${i + 1}`}
                      />
                    ))}
                  </div>
                </div>
              </TiltSurface>
            </div>

            {/* Right 6 Cols: Interactive 3-Step Selector Cards */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-6">
              {innovation.steps.map((s, idx) => {
                const isActive = idx === activeStepIdx;
                return (
                  <button
                    key={s.step}
                    type="button"
                    onClick={() => setActiveStepIdx(idx)}
                    className={`w-full rounded-[3px] p-6 text-left transition-all duration-300 ${
                      isActive
                        ? 'glass-marine-elevated translate-x-0 md:translate-x-1'
                        : 'border border-paper/12 bg-[#092031]/70 hover:border-paper/30 hover:bg-[#0C293E]/85'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span
                          className={`font-mono text-xs font-bold tracking-[0.14em] ${
                            isActive ? 'text-[#7FE2D4]' : 'text-paper/55'
                          }`}
                        >
                          {s.step}
                        </span>
                        <span className="h-[1px] w-5 bg-paper/25" />
                        <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-paper/65">
                          {t(s.timing)}
                        </span>
                      </div>
                      <span className="border border-paper/20 bg-navy/80 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#7FE2D4] tabular-nums">
                        {t(s.keyMetric)}
                      </span>
                    </div>

                    <h3 className="mt-3 font-sans text-lg font-semibold text-paper md:text-xl">
                      {t(s.title)}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-paper/75 md:text-sm">
                      {t(s.mechanism)}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Modular Replaceable Consumable Core & IP Protection Consciousness */}
        <Reveal delay={0.1}>
          <div>
            <div className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7FE2D4]">
              {t(innovation.modularSpotlight.eyebrow)}
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <TiltSurface maxTilt={3.5} className="glass-marine rounded-[3px] p-7 md:p-8">
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-paper/60">
                  01 // CIRCULAR HARDWARE LIFECYCLE
                </div>
                <h3 className="mt-2 font-sans text-lg font-semibold text-paper">
                  {t(innovation.modularSpotlight.modularTitle)}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-paper/75">
                  {t(innovation.modularSpotlight.modularBody)}
                </p>
              </TiltSurface>

              <TiltSurface maxTilt={3.5} className="glass-marine rounded-[3px] p-7 md:p-8">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#7FE2D4]">
                  <span className="h-1.5 w-1.5 bg-[#0E9A8E]" />
                  <span>02 // INTELLECTUAL PROPERTY & SECRECY</span>
                </div>
                <h3 className="mt-2 font-sans text-lg font-semibold text-paper">
                  {t(innovation.modularSpotlight.ipTitle)}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-paper/75">
                  {t(innovation.modularSpotlight.ipBody)}
                </p>
              </TiltSurface>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

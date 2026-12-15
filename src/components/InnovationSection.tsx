import React from 'react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { Reveal, SectionEyebrow } from './Reveal';

export const InnovationSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const { innovation } = siteConfig;

  return (
    <section id="innovation" className="bg-navy py-28 text-paper hairline-b-dark lg:py-44">
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left 4 Columns: Sticky First-Principles Thesis + Architectural Force Diagram */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionEyebrow text={t(innovation.indexLabel)} dark />
              <h2
                className={`font-sans font-semibold text-paper ${
                  lang === 'en'
                    ? 'text-[clamp(1.95rem,3.2vw,3rem)] leading-[1.06] tracking-[-0.03em]'
                    : 'text-[clamp(1.75rem,2.7vw,2.55rem)] leading-[1.2] tracking-[-0.01em]'
                }`}
              >
                {t(innovation.title)}
              </h2>
              <p className="mt-6 text-sm leading-relaxed text-paper/72 md:text-[15px]">
                {t(innovation.thesis)}
              </p>

              {/* 1px Precision First-Principles Force-Conversion Schematic (Zero Dense Formulas) */}
              <div className="mt-8 hairline-border-dark bg-navy p-5">
                <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-paper/60">
                  <span>
                    {lang === 'en'
                      ? 'FIG. 01 — HYDROSTATIC SELF-SEALING PRINCIPLE'
                      : '图 01 — 水压自密封第一性原理示意'}
                  </span>
                  <span className="text-teal">L-PROFILE</span>
                </div>
                <svg
                  viewBox="0 0 320 155"
                  className="h-auto w-full"
                  role="img"
                  aria-label="First-principles hydrostatic ground apron and buoyant crest force vector diagram"
                >
                  {/* Ground Baseline & Hatching */}
                  <line
                    x1="16"
                    y1="128"
                    x2="304"
                    y2="128"
                    stroke="rgba(244,243,238,0.4)"
                    strokeWidth="1"
                  />
                  {[28, 48, 68, 88, 108, 128, 148, 168, 188, 208, 228, 248, 268, 288].map(
                    (x) => (
                      <line
                        key={x}
                        x1={x}
                        y1="128"
                        x2={x - 8}
                        y2="138"
                        stroke="rgba(244,243,238,0.18)"
                        strokeWidth="1"
                      />
                    )
                  )}

                  {/* Incoming Water Body Shading (Upstream Left) */}
                  <path
                    d="M 20 62 L 208 62 L 194 124 L 20 124 Z"
                    fill="rgba(0, 120, 112, 0.16)"
                  />
                  <line
                    x1="20"
                    y1="62"
                    x2="208"
                    y2="62"
                    stroke="#007870"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />

                  {/* Floodloom Barrier Profile: Flat Ground Apron + Angled Membrane + Buoyant Crest */}
                  <path
                    d="M 52 124 L 194 124 L 214 44"
                    fill="none"
                    stroke="#F4F3EE"
                    strokeWidth="2.5"
                  />
                  {/* Tension Webbing Baffle Strap */}
                  <line
                    x1="118"
                    y1="124"
                    x2="210"
                    y2="56"
                    stroke="#007870"
                    strokeWidth="1.5"
                    strokeDasharray="4 2"
                  />
                  {/* Buoyant Crest Cylinder */}
                  <circle
                    cx="215"
                    cy="42"
                    r="7"
                    fill="#081E2E"
                    stroke="#007870"
                    strokeWidth="2"
                  />

                  {/* Vertical Hydrostatic Pinning Vectors (Downward onto Ground Apron) */}
                  {[80, 115, 150, 180].map((vx) => (
                    <g key={vx}>
                      <line
                        x1={vx}
                        y1="82"
                        x2={vx}
                        y2="117"
                        stroke="#007870"
                        strokeWidth="1.2"
                      />
                      <polyline
                        points={`${vx - 3.5},112 ${vx},118 ${vx + 3.5},112`}
                        fill="none"
                        stroke="#007870"
                        strokeWidth="1.2"
                      />
                    </g>
                  ))}

                  {/* Upward Buoyancy Lift Arrow at Crest */}
                  <line
                    x1="215"
                    y1="30"
                    x2="215"
                    y2="15"
                    stroke="#F4F3EE"
                    strokeWidth="1.2"
                  />
                  <polyline
                    points="211.5,20 215,14 218.5,20"
                    fill="none"
                    stroke="#F4F3EE"
                    strokeWidth="1.2"
                  />

                  {/* Labels */}
                  <text
                    x="24"
                    y="54"
                    fill="#007870"
                    fontSize="8.5"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {lang === 'en' ? '0.5m WATER HEAD' : '0.5m 静水压'}
                  </text>
                  <text
                    x="60"
                    y="76"
                    fill="rgba(244,243,238,0.8)"
                    fontSize="8"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {lang === 'en' ? 'WATER WEIGHT PINS APRON' : '水重垂直压紧底裙'}
                  </text>
                  <text
                    x="232"
                    y="45"
                    fill="#F4F3EE"
                    fontSize="8"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {lang === 'en' ? 'BUOYANT LIFT' : '浮力自抬升'}
                  </text>
                  <text
                    x="232"
                    y="116"
                    fill="rgba(244,243,238,0.65)"
                    fontSize="8"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {lang === 'en' ? 'DRY INTERIOR' : '室内侧干燥'}
                  </text>
                </svg>
              </div>
            </div>
          </div>

          {/* Right 8 Columns: Step 1 -> Step 2 -> Step 3 Flow + Modular Core & IP */}
          <div className="space-y-16 lg:col-span-8 lg:pl-6">
            {/* 3-Step Sequential Flow */}
            <div className="divide-y divide-paper/15 hairline-t-dark hairline-b-dark">
              {innovation.steps.map((s, idx) => (
                <Reveal key={s.step} delay={idx * 0.06}>
                  <div className="py-9 md:py-11">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-bold tracking-[0.14em] text-teal">
                          {s.step}
                        </span>
                        <span className="h-[1px] w-6 bg-paper/25" />
                        <span className="font-mono text-xs uppercase tracking-[0.1em] text-paper/65">
                          {t(s.timing)}
                        </span>
                      </div>
                      <span className="hairline-border-dark px-2.5 py-1 font-mono text-[11px] font-semibold text-paper tabular-nums">
                        {t(s.keyMetric)}
                      </span>
                    </div>

                    <h3 className="mt-4 font-sans text-xl font-semibold text-paper md:text-2xl">
                      {t(s.title)}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-paper/75 md:text-[15px]">
                      {t(s.mechanism)}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Modular Replaceable Consumable Core & IP Protection Consciousness */}
            <Reveal delay={0.12}>
              <div className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-teal">
                {t(innovation.modularSpotlight.eyebrow)}
              </div>
              <div className="grid grid-cols-1 divide-y divide-paper/15 hairline-border-dark md:grid-cols-2 md:divide-x md:divide-y-0">
                <div className="p-6 md:p-8">
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-paper/55">
                    01 // CIRCULAR HARDWARE LIFECYCLE
                  </div>
                  <h3 className="mt-2 font-sans text-lg font-semibold text-paper">
                    {t(innovation.modularSpotlight.modularTitle)}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-paper/72">
                    {t(innovation.modularSpotlight.modularBody)}
                  </p>
                </div>

                <div className="p-6 md:p-8">
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-teal">
                    02 // INTELLECTUAL PROPERTY & SECRECY
                  </div>
                  <h3 className="mt-2 font-sans text-lg font-semibold text-paper">
                    {t(innovation.modularSpotlight.ipTitle)}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-paper/72">
                    {t(innovation.modularSpotlight.ipBody)}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

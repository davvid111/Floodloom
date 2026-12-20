import React, { useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';

/**
 * InnovationSection — Single-Focus Interactive Cross-Section Diagram
 * -----------------------------------------------------------------------------
 * Open, high-clarity warm-white composition (not another dark stacked card wall).
 * One large architectural cross-section on the left (~60%) responds to whichever
 * single principle is selected on the right (~40%), emphasizing only one force
 * or structural layer at a time.
 */
export const InnovationSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const { innovation } = siteConfig;
  const [activeIdx, setActiveIdx] = useState(0);

  const active = innovation.mechanisms[activeIdx];
  const activeId = active.id;

  return (
    <section
      id="innovation"
      data-nav-theme="light"
      className="border-t border-[#041A28]/10 bg-[#FFFFFF] py-20 text-[#041A28] md:py-32"
    >
      <div className="editorial-container">
        {/* Open Section Heading */}
        <div className="max-w-3xl">
          <h2
            className={`font-display font-semibold text-[#041A28] ${
              lang === 'en'
                ? 'text-[clamp(2rem,3.6vw,3.4rem)] leading-[1.06] tracking-[-0.03em]'
                : 'text-[clamp(1.8rem,3.1vw,2.95rem)] leading-[1.16] tracking-[-0.015em]'
            }`}
          >
            {t(innovation.title)}
          </h2>
          <p className="mt-4 text-[16px] leading-[1.7] text-[#4E5D68] md:text-[18px]">
            {t(innovation.lead)}
          </p>
        </div>

        {/* 60:40 Asymmetric Interactive Cross-Section + Single-Principle Selector */}
        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-14">
          {/* Left 7 Cols: Large Clean Engineering Cross-Section */}
          <div className="lg:col-span-7">
            <div className="rounded-[24px] bg-[#F6F3EB] p-6 sm:p-8 md:p-10">
              <svg
                viewBox="0 0 640 340"
                className="h-auto w-full"
                role="img"
                aria-label={t(active.title)}
              >
                {/* Concrete Pavement Baseline */}
                <line
                  x1="28"
                  y1="278"
                  x2="612"
                  y2="278"
                  stroke="#041A28"
                  strokeOpacity="0.28"
                  strokeWidth="2"
                />

                {/* Incoming Floodwater Body (Upstream Left into Wedge Chamber) */}
                <path
                  d="M 28 118 L 474 118 L 510 274 L 28 274 Z"
                  fill={activeId === 'pinning' ? 'rgba(164, 123, 86, 0.24)' : 'rgba(164, 123, 86, 0.14)'}
                  className="transition-all duration-300"
                />
                <line
                  x1="28"
                  y1="118"
                  x2="474"
                  y2="118"
                  stroke="#A47B56"
                  strokeWidth="2"
                  strokeOpacity="0.65"
                />

                {/* Internal 4-Hole Elliptical Diaphragm (Highlighted on 'diaphragm') */}
                <g
                  opacity={activeId === 'diaphragm' ? 1 : 0.42}
                  className="transition-opacity duration-300"
                >
                  <path
                    d="M 184 272 L 456 272 L 438 140 L 210 104 Z"
                    fill="#007870"
                    fillOpacity={activeId === 'diaphragm' ? 0.85 : 0.45}
                    stroke="#007870"
                    strokeWidth="2"
                  />
                  {[234, 294, 354, 410].map((cx, hi) => (
                    <ellipse
                      key={hi}
                      cx={cx}
                      cy={192 + hi * 4}
                      rx="18"
                      ry="44"
                      fill="#F6F3EB"
                      stroke="#007870"
                      strokeWidth="1.5"
                    />
                  ))}
                </g>

                {/* Outer Membrane Roof + Rear Slope + Ground Apron */}
                <polyline
                  points="102,274 510,274 438,140 206,102"
                  fill="none"
                  stroke="#D85B2D"
                  strokeWidth={activeId === 'pinning' ? 6 : 4.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-all duration-300"
                />

                {/* Sacrificial Bottom Wear Layer (Highlighted on 'wear') */}
                <line
                  x1="102"
                  y1="282"
                  x2="510"
                  y2="282"
                  stroke={activeId === 'wear' ? '#007870' : '#041A28'}
                  strokeOpacity={activeId === 'wear' ? 1 : 0.2}
                  strokeWidth={activeId === 'wear' ? 7 : 3}
                  strokeDasharray={activeId === 'wear' ? '14 8' : undefined}
                  strokeLinecap="round"
                  className="transition-all duration-300"
                />

                {/* Leading-Edge Cylindrical Buoyant Float (Point A — Highlighted on 'buoyancy') */}
                <g>
                  <circle
                    cx="202"
                    cy="98"
                    r={activeId === 'buoyancy' ? 17 : 14}
                    fill="#EAB308"
                    stroke="#041A28"
                    strokeWidth="2"
                    className="transition-all duration-300"
                  />
                  {activeId === 'buoyancy' && (
                    <g>
                      <line x1="202" y1="74" x2="202" y2="38" stroke="#041A28" strokeWidth="2.5" strokeLinecap="round" />
                      <polyline points="194,48 202,36 210,48" fill="none" stroke="#041A28" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </g>
                  )}
                </g>

                {/* Downward Hydrostatic Pinning Force Arrows (Shown ONLY on 'pinning') */}
                {activeId === 'pinning' && (
                  <g>
                    {[138, 224, 314, 404].map((vx) => (
                      <g key={vx}>
                        <line x1={vx} y1="216" x2={vx} y2="262" stroke="#041A28" strokeWidth="2.4" strokeLinecap="round" />
                        <polyline points={`${vx - 6},254 ${vx},264 ${vx + 6},254`} fill="none" stroke="#041A28" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                      </g>
                    ))}
                  </g>
                )}

                {/* End-Seal Wall Compression Bracket Indicator (Shown ONLY on 'endseal') */}
                {activeId === 'endseal' && (
                  <g>
                    <rect x="498" y="132" width="18" height="146" rx="4" fill="#041A28" fillOpacity="0.16" stroke="#041A28" strokeWidth="2" />
                    <rect x="518" y="120" width="22" height="158" rx="4" fill="#007870" fillOpacity="0.85" />
                    <line x1="464" y1="205" x2="512" y2="205" stroke="#041A28" strokeWidth="2.5" strokeLinecap="round" />
                    <polyline points="502,198 512,205 502,212" fill="none" stroke="#041A28" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                )}

                {/* Replaceable Wear Layer Detach Arrows (Shown ONLY on 'wear') */}
                {activeId === 'wear' && (
                  <g>
                    {[180, 306, 432].map((dx) => (
                      <g key={dx}>
                        <line x1={dx} y1="292" x2={dx} y2="318" stroke="#007870" strokeWidth="2.2" strokeLinecap="round" />
                        <polyline points={`${dx - 6},310 ${dx},319 ${dx + 6},310`} fill="none" stroke="#007870" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                      </g>
                    ))}
                  </g>
                )}

                {/* Minimal Clean Labels — Flood Side vs Dry Interior */}
                <text x="32" y="102" fill="#4E5D68" fontSize="13" fontFamily="DM Sans, PingFang SC, sans-serif" fontWeight="500">
                  {lang === 'en' ? 'Floodwater (50 cm)' : '迎水侧来水（50 cm）'}
                </text>
                <text x="536" y="262" fill="#4E5D68" fontSize="13" fontFamily="DM Sans, PingFang SC, sans-serif" fontWeight="500">
                  {lang === 'en' ? 'Dry side' : '干侧'}
                </text>
              </svg>

              {/* Single Active Metric & Explanation Directly Below Diagram */}
              <div className="mt-6 border-t border-[#041A28]/10 pt-5">
                <div className="text-[14px] font-medium text-[#007870] tabular-nums">
                  {t(active.metric)}
                </div>
                <p className="mt-2 text-[15px] leading-[1.72] text-[#041A28] md:text-[16px]">
                  {t(active.body)}
                </p>
              </div>
            </div>
          </div>

          {/* Right 5 Cols: Clean Vertical Mechanism List (Zero Stacked Dark Boxes) */}
          <div className="divide-y divide-[#041A28]/10 lg:col-span-5" role="tablist" aria-label={t(innovation.title)}>
            {innovation.mechanisms.map((item, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIdx(idx)}
                  className="group flex w-full items-start justify-between gap-4 py-5 text-left transition-colors focus:outline-none"
                >
                  <div>
                    <div
                      className={`font-display text-[19px] font-semibold transition-colors md:text-[21px] ${
                        isSelected
                          ? 'text-[#041A28]'
                          : 'text-[#4E5D68] group-hover:text-[#041A28]'
                      }`}
                    >
                      {t(item.title)}
                    </div>
                    <div className="mt-1 text-[14px] text-[#4E5D68] tabular-nums">
                      {t(item.metric)}
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full transition-colors ${
                      isSelected ? 'bg-[#007870]' : 'bg-[#041A28]/15 group-hover:bg-[#041A28]/35'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

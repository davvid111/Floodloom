import React from 'react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { Reveal, SectionEyebrow } from './Reveal';
import { TiltSurface } from './TiltSurface';

export const ProblemSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const { problem } = siteConfig;

  return (
    <section
      id="problem"
      className="storm-caustic-backdrop relative overflow-hidden py-24 text-paper hairline-b-dark lg:py-36"
    >
      {/* Subtle Top Rising Wave Horizon Divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 opacity-35"
      >
        <svg viewBox="0 0 1440 96" preserveAspectRatio="none" className="h-full w-full">
          <path
            d="M0 32 C 280 76, 560 4, 840 44 C 1100 80, 1280 20, 1440 42 L 1440 0 L 0 0 Z"
            fill="rgba(0, 120, 112, 0.22)"
          />
        </svg>
      </div>

      <div className="editorial-container relative z-10 space-y-20 lg:space-y-28">
        {/* PART 0: PROJECT BACKGROUND — APPROACHING SUPER EL NIÑO */}
        <Reveal>
          <div className="glass-marine-elevated relative overflow-hidden rounded-[2px] p-7 md:p-11 lg:p-14">
            {/* Background Atmospheric Ocean-Warming Contour Lines */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1200 360"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
            >
              {[70, 130, 190, 250, 310].map((y, idx) => (
                <path
                  key={y}
                  d={`M0 ${y} Q 300 ${y - 36 + idx * 5}, 600 ${y} T 1200 ${y}`}
                  fill="none"
                  stroke={idx % 2 === 0 ? '#0E9A8E' : '#F4F3EE'}
                  strokeWidth="1"
                />
              ))}
            </svg>

            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="h-2 w-2 bg-[#0E9A8E] animate-storm-beacon" />
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7FE2D4]">
                    {t(problem.elNino.eyebrow)}
                  </span>
                </div>
                <span className="border border-paper/20 bg-navy/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-paper/75">
                  ENSO TELECONNECTION · EXTREME RAINFALL
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-6">
                  <h2
                    className={`font-sans font-semibold text-paper ${
                      lang === 'en'
                        ? 'text-[clamp(1.85rem,3.1vw,2.9rem)] leading-[1.07] tracking-[-0.03em]'
                        : 'text-[clamp(1.65rem,2.6vw,2.5rem)] leading-[1.2] tracking-[-0.01em]'
                    }`}
                  >
                    {t(problem.elNino.headline)}
                  </h2>
                </div>
                <div className="lg:col-span-6">
                  <p className="text-sm leading-relaxed text-paper/80 md:text-[15px]">
                    {t(problem.elNino.narrative)}
                  </p>
                </div>
              </div>

              {/* 3 Spatial 3D-Tilting Climate Signal Cards */}
              <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
                {problem.elNino.signals.map((sig) => (
                  <TiltSurface
                    key={sig.code}
                    maxTilt={4}
                    className="rounded-[2px] border border-paper/15 bg-[#061724]/85 p-5 shadow-[0_18px_40px_-16px_rgba(0,0,0,0.6)] md:p-6"
                  >
                    <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-paper/55">
                      {sig.code}
                    </div>
                    <div className="mt-2 font-mono text-2xl font-bold tracking-tight text-[#7FE2D4] tabular-nums">
                      {t(sig.metric)}
                    </div>
                    <h3 className="mt-2 font-sans text-sm font-semibold text-paper md:text-base">
                      {t(sig.title)}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-paper/70">
                      {t(sig.detail)}
                    </p>
                  </TiltSurface>
                ))}
              </div>

              <p className="mt-6 font-mono text-[11px] text-paper/55">
                {t(problem.elNino.sourceNote)}
              </p>
            </div>
          </div>
        </Reveal>

        {/* PART I + II + III: Asymmetric Spatial Layout */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left 4 Cols: Sticky Problem Thesis + Mass Ratio Sculpture */}
          <div className="lg:col-span-4">
            <div className="space-y-8 lg:sticky lg:top-28">
              <div>
                <SectionEyebrow text={t(problem.indexLabel)} dark />
                <h2
                  className={`font-sans font-semibold text-paper ${
                    lang === 'en'
                      ? 'text-[clamp(1.9rem,3vw,2.85rem)] leading-[1.07] tracking-[-0.03em]'
                      : 'text-[clamp(1.7rem,2.6vw,2.45rem)] leading-[1.2] tracking-[-0.01em]'
                  }`}
                >
                  {t(problem.title)}
                </h2>
                <p className="mt-5 text-sm leading-relaxed text-paper/72 md:text-[15px]">
                  {t(problem.lead)}
                </p>
              </div>

              {/* Sculptural Physical Mass Contrast Widget (3,000+ kg Sandbags vs 25 kg Floodloom) */}
              <TiltSurface
                maxTilt={4}
                className="glass-marine rounded-[2px] p-5"
              >
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#7FE2D4]">
                  {lang === 'en'
                    ? 'PHYSICAL MASS RATIO (10 M ENTRANCE)'
                    : '10 米入口物理搬运重量对比'}
                </div>

                <div className="mt-4 space-y-4">
                  <div>
                    <div className="flex items-baseline justify-between font-mono text-xs">
                      <span className="text-paper/75">
                        {lang === 'en' ? '~197 Filled Sandbags' : '~197 袋灌装沙袋'}
                      </span>
                      <span className="font-bold text-paper tabular-nums">~3,000+ kg</span>
                    </div>
                    <div className="mt-1.5 h-3 w-full bg-paper/10">
                      <div className="h-full w-full bg-paper/45" />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between font-mono text-xs">
                      <span className="font-semibold text-[#7FE2D4]">
                        {lang === 'en' ? '1 Floodloom 10 m Roll' : '1 卷 10 米 Floodloom'}
                      </span>
                      <span className="font-bold text-[#7FE2D4] tabular-nums">~25 kg</span>
                    </div>
                    <div className="mt-1.5 h-3 w-full bg-paper/10">
                      <div className="h-full w-[3%] min-w-[10px] bg-[#0E9A8E] shadow-[0_0_12px_rgba(14,154,142,0.85)]" />
                    </div>
                  </div>
                </div>

                <div className="mt-4 border-t border-paper/12 pt-3 font-mono text-[11px] text-paper/65">
                  {lang === 'en'
                    ? '≈ 99% reduction in human-hauled dead mass per 10 m threshold.'
                    : '单条 10 米入口所需人工搬运死重降低约 99%。'}
                </div>
              </TiltSurface>
            </div>
          </div>

          {/* Right 8 Cols: Elevated Glass Evidence Blocks */}
          <div className="space-y-14 lg:col-span-8 lg:pl-4">
            {/* PART I: Authoritative Third-Party Data */}
            <Reveal>
              <div className="mb-5 flex items-center justify-between border-b border-paper/15 pb-3">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-paper/90">
                  {t(problem.part1Title)}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7FE2D4]">
                  MEM · USACE · WMO
                </span>
              </div>

              <div className="space-y-4">
                {problem.stats.map((stat) => (
                  <TiltSurface
                    key={stat.id}
                    maxTilt={2.5}
                    className="glass-marine rounded-[2px] p-6 md:p-7"
                  >
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-baseline">
                      <div className="md:col-span-5">
                        <div className="font-mono text-4xl font-bold tracking-tight text-[#7FE2D4] tabular-nums md:text-[2.6rem]">
                          {t(stat.figure)}
                        </div>
                        <div className="mt-2 font-mono text-xs font-semibold leading-snug text-paper">
                          {t(stat.subFigure)}
                        </div>
                      </div>
                      <div className="md:col-span-7">
                        <p className="text-sm leading-relaxed text-paper/82 md:text-[15px]">
                          {t(stat.description)}
                        </p>
                        <p className="mt-2.5 font-mono text-[11px] leading-normal text-paper/52">
                          {t(stat.source)}
                        </p>
                      </div>
                    </div>
                  </TiltSurface>
                ))}
              </div>
            </Reveal>

            {/* PART II: Three Legacy Failures */}
            <Reveal delay={0.06}>
              <div className="mb-5 flex items-center justify-between border-b border-paper/15 pb-3">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-paper/90">
                  {t(problem.part2Title)}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-paper/55">
                  01 — 03
                </span>
              </div>

              <div className="space-y-3.5">
                {problem.legacyPainPoints.map((item) => (
                  <div
                    key={item.index}
                    className="rounded-[2px] border border-paper/12 bg-[#0A2234]/75 p-5 shadow-[0_14px_34px_-16px_rgba(0,0,0,0.6)] transition-all duration-300 hover:border-[#0E9A8E]/50 hover:bg-[#0D2B40]/90 md:p-6"
                  >
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:gap-5">
                      <div className="font-mono text-sm font-bold tracking-[0.14em] text-[#7FE2D4] md:col-span-2">
                        {item.index} //
                      </div>
                      <div className="md:col-span-10">
                        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                          <h3 className="font-sans text-lg font-semibold text-paper">
                            {t(item.title)}
                          </h3>
                          <span className="font-mono text-xs font-semibold text-[#7FE2D4]">
                            {t(item.metricHighlight)}
                          </span>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-paper/72">
                          {t(item.description)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* PART III: Ideal Solution Manifesto */}
            <Reveal delay={0.1}>
              <div className="glass-marine-elevated rounded-[2px] border-l-[4px] border-l-[#0E9A8E] px-6 py-8 md:px-9 md:py-10">
                <div className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7FE2D4]">
                  {t(problem.part3Label)}
                </div>
                <p
                  className={`font-sans font-medium text-paper ${
                    lang === 'en'
                      ? 'text-xl leading-[1.38] tracking-[-0.015em] md:text-2xl'
                      : 'text-lg leading-[1.6] md:text-[22px]'
                  }`}
                >
                  {t(problem.idealStatementPrefix)}
                  {lang === 'en' ? (
                    <span className="font-serif italic font-normal text-[#7FE2D4]">
                      {t(problem.idealStatementItalic)}
                    </span>
                  ) : (
                    <span className="font-semibold text-[#7FE2D4]">
                      {t(problem.idealStatementItalic)}
                    </span>
                  )}
                  {t(problem.idealStatementSuffix)}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

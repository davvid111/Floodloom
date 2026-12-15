import React from 'react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { Reveal, SectionEyebrow } from './Reveal';

export const ProblemSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const { problem } = siteConfig;

  return (
    <section id="problem" className="bg-paper py-28 text-navy hairline-b-light lg:py-44">
      <div className="editorial-container">
        {/* Asymmetric 12-Column Grid with 4-Column Sticky Narrative Anchor */}
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left 4 Columns: Sticky Thesis */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionEyebrow text={t(problem.indexLabel)} />
              <h2
                className={`font-sans font-semibold text-navy ${
                  lang === 'en'
                    ? 'text-[clamp(2rem,3.3vw,3.1rem)] leading-[1.06] tracking-[-0.03em]'
                    : 'text-[clamp(1.75rem,2.8vw,2.6rem)] leading-[1.2] tracking-[-0.01em]'
                }`}
              >
                {t(problem.title)}
              </h2>
              <p className="mt-6 text-sm leading-relaxed text-slateMuted md:text-[15px]">
                {t(problem.lead)}
              </p>
            </div>
          </div>

          {/* Right 8 Columns: 3-Stage Evidence Ledger */}
          <div className="space-y-20 lg:col-span-8 lg:pl-6">
            {/* PART I: Authoritative Third-Party Data (Dual Currency USD/RMB + USACE + WMO/UNDRR) */}
            <Reveal>
              <div className="mb-6 flex items-center justify-between pb-3 hairline-b-light">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-navy">
                  {t(problem.part1Title)}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-slateMuted">
                  MEM · USACE · WMO / UNDRR
                </span>
              </div>

              <div className="divide-y divide-navy/12 hairline-b-light">
                {problem.stats.map((stat) => (
                  <div key={stat.id} className="py-8 first:pt-4">
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-baseline">
                      <div className="md:col-span-5">
                        <div className="font-mono text-4xl font-bold tracking-tight text-teal tabular-nums md:text-[2.65rem]">
                          {t(stat.figure)}
                        </div>
                        <div className="mt-2 font-mono text-xs font-semibold leading-snug text-navy">
                          {t(stat.subFigure)}
                        </div>
                      </div>
                      <div className="md:col-span-7">
                        <p className="text-sm leading-relaxed text-navy/85 md:text-[15px]">
                          {t(stat.description)}
                        </p>
                        <p className="mt-2.5 font-mono text-[11px] leading-normal text-slateMuted">
                          {t(stat.source)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* PART II: Three Structural Failures of Legacy Flood Defenses (No 3-Column Icon Cards!) */}
            <Reveal delay={0.05}>
              <div className="mb-6 flex items-center justify-between pb-3 hairline-b-light">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-navy">
                  {t(problem.part2Title)}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-slateMuted">
                  01 — 03
                </span>
              </div>

              <div className="divide-y divide-navy/12 hairline-b-light">
                {problem.legacyPainPoints.map((item) => (
                  <div
                    key={item.index}
                    className="grid grid-cols-1 gap-3 py-7 md:grid-cols-12 md:gap-6"
                  >
                    <div className="font-mono text-xs font-bold tracking-[0.14em] text-teal md:col-span-2">
                      {item.index} /
                    </div>
                    <div className="md:col-span-10">
                      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                        <h3 className="font-sans text-lg font-semibold text-navy">
                          {t(item.title)}
                        </h3>
                        <span className="font-mono text-xs font-semibold text-navy underline decoration-teal/60 decoration-1 underline-offset-4">
                          {t(item.metricHighlight)}
                        </span>
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-slateMuted md:text-[15px]">
                        {t(item.description)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* PART III: One-Sentence Market Imperative Bridging to Floodloom */}
            <Reveal delay={0.1}>
              <div className="border-l-[2px] border-teal bg-paperMuted/70 px-6 py-8 hairline-t-light hairline-b-light md:px-9 md:py-10">
                <div className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-teal">
                  {t(problem.part3Label)}
                </div>
                <p
                  className={`font-sans font-medium text-navy ${
                    lang === 'en'
                      ? 'text-xl leading-[1.38] tracking-[-0.015em] md:text-2xl'
                      : 'text-lg leading-[1.6] md:text-[22px]'
                  }`}
                >
                  {t(problem.idealStatementPrefix)}
                  {lang === 'en' ? (
                    <span className="font-serif italic font-normal text-teal">
                      {t(problem.idealStatementItalic)}
                    </span>
                  ) : (
                    <span className="font-semibold text-teal">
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

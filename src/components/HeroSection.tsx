import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Play } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { ARCHITECTURAL_EASE } from './Reveal';

export const HeroSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const { hero } = siteConfig;

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-navy pt-20 text-paper"
    >
      {/* Full-bleed 35mm Documentary Rainstorm Threshold Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-flood-threshold.jpg"
          alt="Floodloom matte marine-navy textile flood barrier blocking muddy storm runoff outside a concrete doorway threshold"
          className="h-full w-full object-cover object-[62%_center] opacity-80"
        />
        {/* Calibrated architectural dark marine vignette for uncompromised left-grid legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(8,30,46,0.95) 0%, rgba(8,30,46,0.84) 44%, rgba(8,30,46,0.42) 76%, rgba(8,30,46,0.68) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(8,30,46,0.55) 0%, rgba(8,30,46,0.08) 40%, rgba(8,30,46,0.92) 92%, rgba(8,30,46,1) 100%)',
          }}
        />
      </div>

      {/* Main Left-Aligned Swiss 12-Column Hero Narrative */}
      <div className="editorial-container relative z-10 my-auto py-10 md:py-12 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-9 xl:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: ARCHITECTURAL_EASE }}
              className="mb-6 flex items-center gap-4"
            >
              <span className="h-[1px] w-8 bg-teal" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-paper/80">
                {t(hero.eyebrow)}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: ARCHITECTURAL_EASE }}
              className={`font-sans font-semibold text-paper ${
                lang === 'en'
                  ? 'text-[clamp(2.35rem,4.9vw,4.75rem)] leading-[1.03] tracking-[-0.03em]'
                  : 'text-[clamp(2.1rem,4.3vw,4.1rem)] leading-[1.16] tracking-[-0.01em]'
              }`}
            >
              {t(hero.headlinePrefix)}
              {lang === 'en' ? (
                <span className="font-serif italic font-normal text-paper underline decoration-teal decoration-[2px] underline-offset-[8px]">
                  {t(hero.headlineItalicAccent)}
                </span>
              ) : (
                <span className="text-paper underline decoration-teal decoration-[2px] underline-offset-[8px]">
                  {t(hero.headlineItalicAccent)}
                </span>
              )}
              {t(hero.headlineSuffix)}
            </motion.h1>

            {/* Plain-Spoken Product Definition + Vivid Storm Scenario */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: ARCHITECTURAL_EASE }}
              className="mt-8 max-w-2xl space-y-3 border-l-[2px] border-teal pl-5"
            >
              <p className="text-base font-medium leading-relaxed text-paper md:text-lg">
                {t(hero.definition)}
              </p>
              <p className="text-sm leading-relaxed text-paper/75 md:text-[15px]">
                {t(hero.scenario)}
              </p>
            </motion.div>

            {/* Dual Architectural Slide-Fill CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: ARCHITECTURAL_EASE }}
              className="mt-10 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <a href="#video" className="btn-architectural-primary">
                <span className="relative z-10">{t(hero.ctaPrimary)}</span>
                <Play className="relative z-10 h-3.5 w-3.5 fill-current" />
              </a>
              <a href="#technology" className="btn-architectural-ghost-dark">
                <span className="relative z-10">{t(hero.ctaSecondary)}</span>
                <ArrowDownRight className="relative z-10 h-4 w-4" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom 1px Hairline 3-Metric Engineering Telemetry Bar */}
      <div className="relative z-10 bg-navy/90 hairline-t-dark backdrop-blur-sm">
        <div className="editorial-container">
          <div className="grid grid-cols-1 divide-y divide-paper/15 md:grid-cols-3 md:divide-x md:divide-y-0">
            {hero.metrics.map((metric, idx) => (
              <div
                key={metric.id}
                className={`py-5 md:py-5.5 ${
                  idx === 0 ? 'md:pr-8' : idx === 1 ? 'md:px-8' : 'md:pl-8'
                }`}
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper/60">
                    0{idx + 1} / {t(metric.label)}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-paper/70">
                    <span
                      className={`inline-block h-1.5 w-1.5 ${
                        metric.statusType === 'verified' ? 'bg-teal' : 'border border-paper/60'
                      }`}
                    />
                    {t(metric.statusLabel)}
                  </span>
                </div>
                <div className="font-mono text-2xl font-bold tracking-tight text-paper tabular-nums lg:text-3xl">
                  <span className="text-teal">{t(metric.value).split(' ')[0]}</span>{' '}
                  <span>{t(metric.value).split(' ').slice(1).join(' ')}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-paper/68">
                  {t(metric.detail)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

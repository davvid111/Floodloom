import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, Box } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { ARCHITECTURAL_EASE } from './Reveal';
import { StormRainCanvas } from './StormAtmosphere';
import { TiltSurface } from './TiltSurface';

export const HeroSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const { hero } = siteConfig;

  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Subtle physical parallax depth on the impending floodstorm backdrop
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#05131E] pt-20 text-paper"
    >
      {/* Full-bleed Impending Floodstorm Cinematography + Scroll Parallax */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0 z-0"
      >
        <img
          src="/images/hero-storm-atmosphere.jpg"
          alt="Dark surging monsoon stormwater cresting toward an unprotected urban ramp and storefront entrance"
          className="h-full w-full object-cover object-center"
        />
        {/* Calibrated directional storm atmosphere gradient — keeps surging floodwater vivid */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(100deg, rgba(5,19,30,0.92) 0%, rgba(8,30,46,0.74) 45%, rgba(8,30,46,0.28) 78%, rgba(5,19,30,0.58) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(5,19,30,0.55) 0%, rgba(5,19,30,0.08) 38%, rgba(5,19,30,0.62) 78%, rgba(5,19,30,0.98) 100%)',
          }}
        />
      </motion.div>

      {/* Live 60fps Diagonal Rainstorm & Floodwater Impact Ripples */}
      <StormRainCanvas intensity="high" />

      {/* Main Spatial 12-Column Foreground Stage */}
      <div className="editorial-container relative z-10 my-auto py-10 md:py-12 lg:py-14">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left 7 Cols: Urgent Headline & Dual Spatial CTAs */}
          <div className="lg:col-span-7 xl:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: ARCHITECTURAL_EASE }}
              className="mb-5 inline-flex items-center gap-3 rounded-[2px] border border-paper/20 bg-navy/70 px-3.5 py-1.5 backdrop-blur-md"
            >
              <span className="h-2 w-2 bg-[#0E9A8E] animate-storm-beacon" />
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-paper/90">
                {t(hero.alertTag)}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: ARCHITECTURAL_EASE }}
              className={`font-sans font-semibold text-paper drop-shadow-[0_6px_24px_rgba(0,0,0,0.55)] ${
                lang === 'en'
                  ? 'text-[clamp(2.3rem,4.6vw,4.55rem)] leading-[1.03] tracking-[-0.03em]'
                  : 'text-[clamp(2.05rem,4.1vw,3.95rem)] leading-[1.15] tracking-[-0.01em]'
              }`}
            >
              {t(hero.headlinePrefix)}
              {lang === 'en' ? (
                <span className="font-serif italic font-normal text-[#7FE2D4] underline decoration-[#0E9A8E] decoration-[2px] underline-offset-[8px]">
                  {t(hero.headlineItalicAccent)}
                </span>
              ) : (
                <span className="text-[#7FE2D4] underline decoration-[#0E9A8E] decoration-[2px] underline-offset-[8px]">
                  {t(hero.headlineItalicAccent)}
                </span>
              )}
              {t(hero.headlineSuffix)}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: ARCHITECTURAL_EASE }}
              className="mt-7 max-w-2xl space-y-2.5 border-l-[3px] border-[#0E9A8E] bg-navy/45 px-5 py-4 backdrop-blur-md"
            >
              <p className="text-sm font-medium leading-relaxed text-paper md:text-base">
                {t(hero.definition)}
              </p>
              <p className="text-xs leading-relaxed text-paper/78 md:text-sm">
                {t(hero.scenario)}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: ARCHITECTURAL_EASE }}
              className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <a href="#simulation-3d" className="btn-architectural-primary">
                <span className="relative z-10">{t(hero.ctaPrimary)}</span>
                <Box className="relative z-10 h-4 w-4" />
              </a>
              <a href="#technology" className="btn-architectural-ghost-dark">
                <span className="relative z-10">{t(hero.ctaSecondary)}</span>
                <ArrowDownRight className="relative z-10 h-4 w-4" />
              </a>
            </motion.div>
          </div>

          {/* Right 5 Cols: Floating 3D-Tilted Storm Telemetry Deck */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: ARCHITECTURAL_EASE }}
            className="hidden lg:col-span-5 lg:block xl:col-span-4"
          >
            <TiltSurface maxTilt={5} className="glass-marine-elevated rounded-[2px] p-6">
              <div className="flex items-center justify-between border-b border-paper/15 pb-3">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-paper/80">
                  {t(hero.liveAlertCard.header)}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#7FE2D4]">
                  <span className="h-1.5 w-1.5 bg-[#0E9A8E] animate-storm-beacon" />
                  {t(hero.liveAlertCard.status)}
                </span>
              </div>

              <div className="mt-4 divide-y divide-paper/10">
                {hero.liveAlertCard.lines.map((row, idx) => (
                  <div key={idx} className="flex items-baseline justify-between gap-3 py-2.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-paper/55">
                      {t(row.label)}
                    </span>
                    <span className="text-right font-mono text-xs font-semibold text-paper tabular-nums">
                      {t(row.value)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Animated Rising Surge Horizon Mini-Wave */}
              <div className="relative mt-4 h-11 overflow-hidden border border-paper/15 bg-[#05131E]/90">
                <svg
                  viewBox="0 0 600 44"
                  preserveAspectRatio="none"
                  className="animate-storm-wave absolute inset-y-0 left-0 h-full w-[200%]"
                >
                  <path
                    d="M0 31 Q 37.5 24, 75 31 T 150 31 T 225 31 T 300 31 T 375 31 T 450 31 T 525 31 T 600 31 L 600 44 L 0 44 Z"
                    fill="rgba(14, 154, 142, 0.38)"
                  />
                  <path
                    d="M0 31 Q 37.5 24, 75 31 T 150 31 T 225 31 T 300 31 T 375 31 T 450 31 T 525 31 T 600 31"
                    fill="none"
                    stroke="#7FE2D4"
                    strokeWidth="1.5"
                  />
                </svg>
                <div className="relative z-10 flex items-start justify-between px-3 pt-2 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-paper/90">
                  <span>SURGE THRESHOLD: 50 CM</span>
                  <span className="text-[#7FE2D4]">R12 ACTIVE</span>
                </div>
              </div>
            </TiltSurface>
          </motion.div>
        </div>
      </div>

      {/* Bottom Elevated 3-Column Spatial Glass Telemetry Dock */}
      <div className="relative z-10 pb-5 md:pb-7">
        <div className="editorial-container">
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
            {hero.metrics.map((metric, idx) => (
              <TiltSurface
                key={metric.id}
                maxTilt={3.5}
                className="glass-marine rounded-[2px] px-5 py-4 md:px-6 md:py-5"
              >
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-paper/65">
                    0{idx + 1} / {t(metric.label)}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-paper/80">
                    <span
                      className={`inline-block h-1.5 w-1.5 ${
                        metric.statusType === 'verified'
                          ? 'bg-[#0E9A8E]'
                          : 'border border-paper/65'
                      }`}
                    />
                    {t(metric.statusLabel)}
                  </span>
                </div>
                <div className="font-mono text-2xl font-bold tracking-tight text-paper tabular-nums lg:text-[1.75rem]">
                  <span className="text-[#7FE2D4]">{t(metric.value).split(' ')[0]}</span>{' '}
                  <span>{t(metric.value).split(' ').slice(1).join(' ')}</span>
                </div>
                <p className="mt-1.5 text-[11px] leading-relaxed text-paper/70 md:text-xs">
                  {t(metric.detail)}
                </p>
              </TiltSurface>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

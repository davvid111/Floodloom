import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Play, RotateCcw } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';

/**
 * ProductSection — Warm-White Architectural Product & Interactive 3D Showcase
 * -----------------------------------------------------------------------------
 * 1. Heroic R12 8m Storefront Interactive WebGL 2 Stage (clean 28px rounded surface,
 *    zero heavy dark wrapper chrome, click-to-interact prevents mobile/desktop scroll hijack).
 * 2. Asymmetric 65:35 R12 Anatomy with Interactive Hotspots (only the selected component
 *    is highlighted and explained — no wall of simultaneous part descriptions).
 * 3. Quiet 3-Minute Deployment Comparison & Clean Operational Matrix (no dark command box).
 */
export const ProductSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const { product } = siteConfig;

  const [interactive3D, setInteractive3D] = useState(false);
  const [activePartIdx, setActivePartIdx] = useState(0);

  const [checkpointIdx, setCheckpointIdx] = useState(1);
  const [isPlayingSim, setIsPlayingSim] = useState(false);

  useEffect(() => {
    if (!isPlayingSim) return;
    const timer = window.setInterval(() => {
      setCheckpointIdx((prev) => {
        if (prev >= product.deployment.checkpoints.length - 1) {
          setIsPlayingSim(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1700);
    return () => window.clearInterval(timer);
  }, [isPlayingSim, product.deployment.checkpoints.length]);

  const activePart = product.parts[activePartIdx];
  const activeCheckpoint = product.deployment.checkpoints[checkpointIdx];

  const handleToggleSim = () => {
    if (isPlayingSim) {
      setIsPlayingSim(false);
      return;
    }
    setCheckpointIdx(0);
    setIsPlayingSim(true);
  };

  return (
    <section
      id="product"
      data-nav-theme="light"
      className="bg-[#F6F3EB] py-20 text-[#041A28] md:py-32"
    >
      <div className="editorial-container space-y-24 md:space-y-36">
        {/* PART 1: HEROIC INTERACTIVE 3D R12 MODEL */}
        <div id="simulation-3d" className="scroll-mt-24">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h2
                className={`font-display font-semibold text-[#041A28] ${
                  lang === 'en'
                    ? 'text-[clamp(2rem,3.6vw,3.5rem)] leading-[1.06] tracking-[-0.03em]'
                    : 'text-[clamp(1.8rem,3.2vw,3rem)] leading-[1.16] tracking-[-0.015em]'
                }`}
              >
                {t(product.title)}
              </h2>
              <p className="mt-4 text-[16px] leading-[1.7] text-[#4E5D68] md:text-[18px]">
                {t(product.lead)}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {interactive3D && (
                <button
                  type="button"
                  onClick={() => setInteractive3D(false)}
                  className="inline-flex min-h-[44px] items-center rounded-[12px] bg-[#041A28] px-4 py-2 text-[14px] font-medium text-white transition-colors hover:bg-[#0B2635]"
                >
                  {t(product.simulation3d.releaseButton)}
                </button>
              )}
              <a
                href={product.simulation3d.iframeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-[14px] font-semibold text-[#041A28] transition-colors hover:text-[#007870]"
              >
                <span>{t(product.simulation3d.fullscreenButton)}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Clean Full-Width 28px Rounded 3D Viewport — Zero Heavy Chrome Around Model */}
          <div className="relative mt-8 overflow-hidden rounded-[24px] bg-[#0B1C26] shadow-[0_24px_60px_-28px_rgba(4,26,40,0.32)] md:mt-10 md:rounded-[28px]">
            <div className="relative h-[480px] w-full sm:h-[580px] lg:h-[700px]">
              <iframe
                src={product.simulation3d.iframeUrl}
                title="Floodloom R12 8m Storefront Interactive 3D Model"
                loading="lazy"
                allowFullScreen
                className="h-full w-full border-0"
              />

              {/* Scroll-Safe Interaction Gate: Positioned clear of the internal playback bar */}
              {!interactive3D && (
                <button
                  type="button"
                  onClick={() => setInteractive3D(true)}
                  className="group absolute inset-0 flex items-center justify-center bg-[#041A28]/15 transition-colors hover:bg-[#041A28]/25"
                >
                  <span className="inline-flex min-h-[48px] items-center gap-2.5 rounded-[14px] bg-[#9BD9C9] px-6 py-3 text-[15px] font-semibold text-[#041A28] shadow-[0_14px_32px_-10px_rgba(4,26,40,0.5)] transition-transform duration-200 group-hover:-translate-y-0.5">
                    {t(product.simulation3d.activateButton)}
                  </span>
                </button>
              )}
            </div>
          </div>

          <p className="mt-4 max-w-4xl text-[13px] leading-relaxed text-[#4E5D68] md:text-[14px]">
            {t(product.simulation3d.disclaimer)}
          </p>
        </div>

        {/* PART 2: ASYMMETRIC 65:35 R12 ANATOMY WITH INTERACTIVE HOTSPOTS */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 8 Cols (~67%): Clean Studio Cutout + Interactive Numbered Hotspots */}
          <div className="lg:col-span-8">
            <div className="relative mx-auto w-full max-w-[820px]">
              <img
                src="/images/r12-studio-clean.png"
                alt={t(siteConfig.hero.unrolled.productAlt)}
                className="h-auto w-full object-contain"
              />

              {product.parts.map((part, idx) => {
                const isSelected = idx === activePartIdx;
                return (
                  <button
                    key={part.id}
                    type="button"
                    onClick={() => setActivePartIdx(idx)}
                    aria-label={t(part.name)}
                    aria-pressed={isSelected}
                    style={{ left: `${part.x}%`, top: `${part.y}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full font-mono text-[13px] font-semibold transition-all duration-200 ${
                      isSelected
                        ? 'scale-110 bg-[#041A28] text-[#9BD9C9] shadow-[0_8px_22px_-4px_rgba(4,26,40,0.45)] ring-4 ring-[#9BD9C9]/70'
                        : 'bg-white/95 text-[#041A28] shadow-[0_6px_16px_-4px_rgba(4,26,40,0.28)] hover:scale-105 hover:bg-[#9BD9C9]'
                    }`}
                  >
                    {part.number}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 4 Cols (~33%): Quiet Single-Part Explanation Panel */}
          <div className="lg:col-span-4">
            <h3 className="font-display text-[26px] font-semibold leading-tight tracking-[-0.02em] text-[#041A28] md:text-[32px]">
              {t(product.hotspotsTitle)}
            </h3>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#4E5D68]">
              {t(product.hotspotsLead)}
            </p>

            {/* Compact Part Selector Pills (Real Clickable Controls, 10px Rounded) */}
            <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label={t(product.hotspotsTitle)}>
              {product.parts.map((part, idx) => {
                const isSelected = idx === activePartIdx;
                return (
                  <button
                    key={part.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActivePartIdx(idx)}
                    className={`inline-flex min-h-[40px] items-center gap-2 rounded-[10px] px-3.5 py-2 text-[14px] font-medium transition-colors ${
                      isSelected
                        ? 'bg-[#041A28] text-white'
                        : 'bg-[#041A28]/[0.06] text-[#041A28] hover:bg-[#041A28]/[0.12]'
                    }`}
                  >
                    <span className="font-mono text-[12px] opacity-75">{part.number}</span>
                    <span>{t(part.name).split('（')[0].split('(')[0].trim()}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Part Description Only */}
            <div className="mt-7 border-t border-[#041A28]/15 pt-6">
              <h4 className="font-display text-[19px] font-semibold text-[#041A28]">
                {t(activePart.name)}
              </h4>
              <p className="mt-3 text-[15px] leading-[1.72] text-[#4E5D68] md:text-[16px]">
                {t(activePart.summary)}
              </p>
            </div>
          </div>
        </div>

        {/* PART 3: CLEAN 3-MINUTE DEPLOYMENT COMPARISON (OPEN LAYOUT ON WARM WHITE) */}
        <div className="grid grid-cols-1 gap-10 border-t border-[#041A28]/10 pt-16 lg:grid-cols-12 lg:gap-14 lg:pt-24">
          <div className="lg:col-span-5">
            <h3 className="font-display text-[26px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#041A28] md:text-[34px]">
              {t(product.deployment.title)}
            </h3>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#4E5D68] md:text-[16px]">
              {t(product.deployment.subtitle)}
            </p>

            {/* Checkpoint Selector + Play */}
            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              {product.deployment.checkpoints.map((cp, idx) => (
                <button
                  key={cp.seconds}
                  type="button"
                  onClick={() => {
                    setIsPlayingSim(false);
                    setCheckpointIdx(idx);
                  }}
                  className={`min-h-[44px] rounded-[12px] px-4 py-2 font-mono text-[14px] font-medium tabular-nums transition-colors ${
                    checkpointIdx === idx
                      ? 'bg-[#041A28] text-white'
                      : 'bg-[#041A28]/[0.07] text-[#041A28] hover:bg-[#041A28]/[0.13]'
                  }`}
                >
                  {t(cp.label)}
                </button>
              ))}
              <button
                type="button"
                onClick={handleToggleSim}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[12px] bg-[#9BD9C9] px-4 py-2 text-[14px] font-semibold text-[#041A28] transition-colors hover:bg-[#86CFBD]"
              >
                {isPlayingSim ? (
                  <>
                    <RotateCcw className="h-4 w-4" />
                    <span>{lang === 'en' ? 'Stop' : '停止'}</span>
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 fill-current" />
                    <span>{lang === 'en' ? 'Play sequence' : '播放推演'}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="space-y-8 lg:col-span-7 lg:pt-2">
            {/* Floodloom Bar */}
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-display text-[17px] font-semibold text-[#041A28]">
                  Floodloom · {lang === 'en' ? '1–2 staff' : '1–2 名值班员'}
                </span>
                <span className="font-mono text-[24px] font-semibold text-[#007870] tabular-nums">
                  {activeCheckpoint.floodloomPct}%
                </span>
              </div>
              <div className="mt-2.5 h-3 w-full overflow-hidden rounded-full bg-[#041A28]/10">
                <div
                  className="h-full rounded-full bg-[#007870] transition-all duration-500 ease-out"
                  style={{ width: `${activeCheckpoint.floodloomPct}%` }}
                />
              </div>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[#4E5D68] md:text-[15px]">
                {t(activeCheckpoint.floodloomNote)}
              </p>
            </div>

            {/* Sandbags Bar */}
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-display text-[17px] font-medium text-[#4E5D68]">
                  {lang === 'en' ? 'Traditional sandbags · 4–6 crew' : '传统沙袋 · 4–6 人搬运'}
                </span>
                <span className="font-mono text-[24px] font-medium text-[#4E5D68] tabular-nums">
                  {activeCheckpoint.sandbagPct}%
                </span>
              </div>
              <div className="mt-2.5 h-3 w-full overflow-hidden rounded-full bg-[#041A28]/10">
                <div
                  className="h-full rounded-full bg-[#A47B56] transition-all duration-500 ease-out"
                  style={{ width: `${activeCheckpoint.sandbagPct}%` }}
                />
              </div>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[#4E5D68] md:text-[15px]">
                {t(activeCheckpoint.sandbagNote)}
              </p>
            </div>
          </div>
        </div>

        {/* PART 4: CLEAN OPERATIONAL COMPARISON TABLE (NO BOXED GRID WALL) */}
        <div className="border-t border-[#041A28]/10 pt-16 lg:pt-20">
          <div className="flex flex-col justify-between gap-2 md:flex-row md:items-baseline">
            <h3 className="font-display text-[24px] font-semibold tracking-[-0.02em] text-[#041A28] md:text-[30px]">
              {t(product.comparison.title)}
            </h3>
            <p className="text-[13px] text-[#4E5D68] md:text-[14px]">
              {t(product.comparison.note)}
            </p>
          </div>

          {/* Desktop Open Typographic Table */}
          <div className="mt-8 hidden overflow-x-auto md:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[#041A28]/15 text-[14px] font-semibold text-[#4E5D68]">
                  <th className="w-[22%] py-4 pr-6 font-medium">
                    {t(product.comparison.columns.dimension)}
                  </th>
                  <th className="w-[30%] py-4 px-5 text-[#041A28]">
                    {t(product.comparison.columns.floodloom)}
                  </th>
                  <th className="w-[24%] py-4 px-5 font-medium">
                    {t(product.comparison.columns.sandbags)}
                  </th>
                  <th className="w-[24%] py-4 pl-5 font-medium">
                    {t(product.comparison.columns.rigid)}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#041A28]/10 text-[15px] leading-relaxed">
                {product.comparison.rows.map((row, idx) => (
                  <tr key={idx} className="align-top">
                    <td className="py-5 pr-6 font-medium text-[#041A28]">
                      {t(row.dimension)}
                    </td>
                    <td className="py-5 px-5 font-medium text-[#041A28]">
                      {t(row.floodloom)}
                    </td>
                    <td className="py-5 px-5 text-[#4E5D68]">
                      {t(row.sandbags)}
                    </td>
                    <td className="py-5 pl-5 text-[#4E5D68]">
                      {t(row.rigid)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Readable Rows */}
          <div className="mt-6 divide-y divide-[#041A28]/15 md:hidden">
            {product.comparison.rows.map((row, idx) => (
              <div key={idx} className="py-5">
                <div className="font-display text-[16px] font-semibold text-[#041A28]">
                  {t(row.dimension)}
                </div>
                <p className="mt-2 text-[15px] font-medium leading-relaxed text-[#007870]">
                  Floodloom: {t(row.floodloom)}
                </p>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#4E5D68]">
                  {t(product.comparison.columns.sandbags)}: {t(row.sandbags)}
                </p>
                <p className="mt-1 text-[14px] leading-relaxed text-[#4E5D68]">
                  {t(product.comparison.columns.rigid)}: {t(row.rigid)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

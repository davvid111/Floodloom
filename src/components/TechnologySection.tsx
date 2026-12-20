import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';

/**
 * TechnologySection — Deep Ocean Navy FEA Validation Chapter
 * -----------------------------------------------------------------------------
 * Replaces the old 3-card percentage grid + 4-card layer grid with one clear
 * visual narrative:
 * 1. Single primary engineering conclusion (-82.3%, 8.43 -> 1.493) + clean inline deltas
 * 2. Interactive R04 -> R12 Stress Convergence Curve (click any node to inspect)
 * 3. High-resolution authentic FEA comparison sheet viewer (R04->R05 through R11->R12)
 *    with fullscreen lightbox and honest scientific boundary & colorbar disclosure
 */
export const TechnologySection: React.FC = () => {
  const { lang, t } = useLanguage();
  const { technology } = siteConfig;

  const [activeStageIdx, setActiveStageIdx] = useState(5); // Default to final R11 -> R12 sheet
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activeStage = technology.feaRevisions[activeStageIdx];

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') {
        setActiveStageIdx((prev) => (prev + 1) % technology.feaRevisions.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveStageIdx(
          (prev) => (prev - 1 + technology.feaRevisions.length) % technology.feaRevisions.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen, technology.feaRevisions.length]);

  // Convergence Curve SVG geometry (R04 -> R12)
  const curveW = 720;
  const curveH = 240;
  const padL = 44;
  const padR = 28;
  const padT = 26;
  const padB = 36;
  const maxVal = 13.5;

  const getX = (idx: number) =>
    padL + (idx / (technology.feaCurvePoints.length - 1)) * (curveW - padL - padR);
  const getY = (val: number) =>
    padT + (1 - val / maxVal) * (curveH - padT - padB);

  const verticalPath = technology.feaCurvePoints
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${getX(i).toFixed(1)} ${getY(pt.vertical).toFixed(1)}`)
    .join(' ');
  const pullPath = technology.feaCurvePoints
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${getX(i).toFixed(1)} ${getY(pt.pull).toFixed(1)}`)
    .join(' ');

  return (
    <section
      id="technology"
      data-nav-theme="dark"
      className="bg-[#041A28] py-20 text-white md:py-32"
    >
      <div className="editorial-container space-y-16 md:space-y-24">
        {/* PART 1: SINGLE HEROIC CONCLUSION + CONVERGENCE CURVE */}
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2
              className={`font-display font-semibold text-white ${
                lang === 'en'
                  ? 'text-[clamp(2rem,3.6vw,3.45rem)] leading-[1.06] tracking-[-0.03em]'
                  : 'text-[clamp(1.8rem,3.1vw,3rem)] leading-[1.16] tracking-[-0.015em]'
              }`}
            >
              {t(technology.title)}
            </h2>
            <p className="mt-5 text-[16px] leading-[1.7] text-[#B9C8CD] md:text-[17px]">
              {t(technology.lead)}
            </p>

            {/* Clean Typographic Delta Ledger — Zero Three Identical Cards */}
            <dl className="mt-8 divide-y divide-white/10 border-t border-white/10">
              {technology.headlineMetrics.map((m, idx) => (
                <div key={idx} className="flex items-baseline justify-between gap-4 py-4">
                  <dt className="text-[14px] text-[#B9C8CD] md:text-[15px]">{t(m.label)}</dt>
                  <dd className="flex shrink-0 items-baseline gap-3 font-mono whitespace-nowrap tabular-nums">
                    <span className="text-[13px] text-[#B9C8CD]">
                      {m.before} → {m.after}
                    </span>
                    <span className="text-[17px] font-semibold text-[#9BD9C9]">{m.delta}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right 7 Cols: Interactive Stress Convergence Curve */}
          <div className="lg:col-span-7">
            <div className="rounded-[24px] bg-[#0B2635] p-5 sm:p-7 md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="font-display text-[17px] font-semibold text-white">
                    {lang === 'en'
                      ? 'Peak stress ratio convergence (R04 → R12)'
                      : '隔片峰值应力比收敛曲线（R04 → R12）'}
                  </div>
                  <p className="mt-1 text-[13px] text-[#B9C8CD]">
                    {lang === 'en'
                      ? 'Select any revision node to inspect its FEA stress sheet below.'
                      : '点击任意迭代节点，切换下方对应的真实有限元应力云图。'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-[13px]">
                  <span className="inline-flex items-center gap-2 text-[#E8EEF0]">
                    <span className="h-[2.5px] w-4 rounded-full bg-[#EB6A3A]" />
                    {lang === 'en' ? '+25% upstream pull' : '+25% 斜拉工况'}
                  </span>
                  <span className="inline-flex items-center gap-2 text-[#9BD9C9]">
                    <span className="h-[2.5px] w-4 rounded-full bg-[#9BD9C9]" />
                    {lang === 'en' ? 'Vertical tension' : '均匀竖向受拉'}
                  </span>
                </div>
              </div>

              <div className="mt-5 overflow-x-auto">
                <svg
                  viewBox={`0 0 ${curveW} ${curveH}`}
                  className="h-auto min-w-[520px] w-full select-none"
                  role="img"
                  aria-label="FEA diaphragm stress ratio convergence chart from R04 to R12"
                >
                  {[0, 3, 6, 9, 12].map((val) => {
                    const y = getY(val);
                    return (
                      <g key={val}>
                        <line
                          x1={padL}
                          y1={y}
                          x2={curveW - padR}
                          y2={y}
                          stroke="rgba(255,255,255,0.08)"
                          strokeWidth="1"
                        />
                        <text
                          x={padL - 10}
                          y={y + 4}
                          textAnchor="end"
                          fill="#B9C8CD"
                          fontSize="11"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {val}
                        </text>
                      </g>
                    );
                  })}

                  <line
                    x1={padL}
                    y1={getY(1.0)}
                    x2={curveW - padR}
                    y2={getY(1.0)}
                    stroke="rgba(155,217,201,0.35)"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />

                  <path d={pullPath} fill="none" stroke="#EB6A3A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                  <path d={verticalPath} fill="none" stroke="#9BD9C9" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />

                  {technology.feaCurvePoints.map((pt, i) => {
                    const cx = getX(i);
                    const cyV = getY(pt.vertical);
                    const cyP = getY(pt.pull);
                    const isHighlighted = pt.stageIdx === activeStageIdx;

                    return (
                      <g
                        key={pt.rev}
                        onClick={() => setActiveStageIdx(pt.stageIdx)}
                        className="cursor-pointer"
                      >
                        {isHighlighted && (
                          <line
                            x1={cx}
                            y1={padT}
                            x2={cx}
                            y2={curveH - padB}
                            stroke="rgba(155,217,201,0.3)"
                            strokeWidth="1.5"
                            strokeDasharray="3 3"
                          />
                        )}
                        <circle
                          cx={cx}
                          cy={cyP}
                          r={isHighlighted ? 5.5 : 4}
                          fill={isHighlighted ? '#EB6A3A' : '#0B2635'}
                          stroke="#EB6A3A"
                          strokeWidth="2"
                        />
                        <circle
                          cx={cx}
                          cy={cyV}
                          r={isHighlighted ? 6 : 4.2}
                          fill={isHighlighted ? '#9BD9C9' : '#0B2635'}
                          stroke="#9BD9C9"
                          strokeWidth="2"
                        />
                        <text
                          x={cx}
                          y={curveH - 12}
                          textAnchor="middle"
                          fill={isHighlighted ? '#9BD9C9' : '#B9C8CD'}
                          fontSize="11"
                          fontWeight={isHighlighted ? '600' : '400'}
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {pt.rev}
                        </text>
                        {(pt.rev === 'R04' || pt.rev === 'R12' || isHighlighted) && (
                          <>
                            <text
                              x={cx}
                              y={cyP - 10}
                              textAnchor="middle"
                              fill="#F5A482"
                              fontSize="10"
                              fontFamily="JetBrains Mono, monospace"
                              fontWeight="600"
                            >
                              {pt.pull}
                            </text>
                            <text
                              x={cx}
                              y={cyV + 18}
                              textAnchor="middle"
                              fill="#9BD9C9"
                              fontSize="10"
                              fontFamily="JetBrains Mono, monospace"
                              fontWeight="600"
                            >
                              {pt.vertical}
                            </text>
                          </>
                        )}
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* PART 2: AUTHENTIC FEA COMPARISON SHEET VIEWER (R04 -> R12 TIMELINE) */}
        <div className="space-y-6">
          {/* Clean Horizontal Revision Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="FEA Revision Comparisons">
              {technology.feaRevisions.map((rev, idx) => {
                const isSelected = idx === activeStageIdx;
                return (
                  <button
                    key={rev.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveStageIdx(idx)}
                    className={`min-h-[42px] rounded-[10px] px-3.5 py-2 font-mono text-[13px] font-medium tabular-nums transition-colors ${
                      isSelected
                        ? 'bg-[#9BD9C9] text-[#041A28]'
                        : 'bg-[#0B2635] text-[#B9C8CD] hover:bg-[#113548] hover:text-white'
                    }`}
                  >
                    {rev.fromRev} → {rev.toRev}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveStageIdx(
                    (prev) =>
                      (prev - 1 + technology.feaRevisions.length) %
                      technology.feaRevisions.length
                  )
                }
                aria-label={lang === 'en' ? 'Previous revision' : '上一版对比'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#0B2635] text-white transition-colors hover:bg-[#133A50]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveStageIdx((prev) => (prev + 1) % technology.feaRevisions.length)
                }
                aria-label={lang === 'en' ? 'Next revision' : '下一版对比'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#0B2635] text-white transition-colors hover:bg-[#133A50]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* 68:32 Asymmetric FEA Sheet + Concise Engineering Finding */}
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8">
              <div className="group relative overflow-hidden rounded-[22px] bg-white p-2 sm:p-3">
                <img
                  src={activeStage.image}
                  alt={t(activeStage.title)}
                  onClick={() => setLightboxOpen(true)}
                  className="h-auto w-full cursor-zoom-in rounded-[16px] object-contain"
                />
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label={lang === 'en' ? 'Expand FEA sheet' : '放大查看应力云图'}
                  className="absolute bottom-5 right-5 inline-flex min-h-[40px] items-center gap-2 rounded-[10px] bg-[#041A28]/85 px-3.5 py-2 text-[13px] font-medium text-white backdrop-blur-sm transition-colors hover:bg-[#041A28]"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  <span>{lang === 'en' ? 'Expand' : '放大查看'}</span>
                </button>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-4 lg:pt-2">
              <div>
                <div className="font-mono text-[13px] text-[#9BD9C9]">
                  {activeStage.meshSize}
                </div>
                <h3 className="mt-2 font-display text-[22px] font-semibold leading-snug text-white">
                  {t(activeStage.title)}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.72] text-[#B9C8CD]">
                  {t(activeStage.insight)}
                </p>
              </div>

              <dl className="divide-y divide-white/10 border-t border-white/10 text-[14px]">
                <div className="flex justify-between gap-3 py-3">
                  <dt className="text-[#B9C8CD]">
                    {lang === 'en' ? 'Vertical tension' : '竖向受拉峰值'}
                  </dt>
                  <dd className="font-mono font-medium text-white tabular-nums">
                    {activeStage.verticalChange}
                  </dd>
                </div>
                <div className="flex justify-between gap-3 py-3">
                  <dt className="text-[#B9C8CD]">
                    {lang === 'en' ? '+25% upstream pull' : '+25% 斜拉峰值'}
                  </dt>
                  <dd className="font-mono font-medium text-white tabular-nums">
                    {activeStage.pullChange}
                  </dd>
                </div>
                <div className="flex justify-between gap-3 py-3">
                  <dt className="text-[#B9C8CD]">
                    {lang === 'en' ? 'Lower weld end E' : '下焊缝末端 E'}
                  </dt>
                  <dd className="font-mono font-medium text-[#9BD9C9] tabular-nums">
                    {activeStage.weldEndChange}
                  </dd>
                </div>
              </dl>

              {activeStage.gradedNote && (
                <p className="text-[14px] leading-relaxed text-[#9BD9C9]">
                  {t(activeStage.gradedNote)}
                </p>
              )}
            </div>
          </div>

          <p className="max-w-4xl border-t border-white/10 pt-6 text-[13px] leading-[1.7] text-[#B9C8CD] md:text-[14px]">
            {t(technology.methodologyNote)}
          </p>
        </div>
      </div>

      {/* Fullscreen FEA Lightbox */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="FEA Stress Comparison Lightbox"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#041A28]/92 p-4 backdrop-blur-md md:p-10"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-6xl overflow-hidden rounded-[22px] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between bg-[#041A28] px-5 py-3.5 text-white">
              <div className="text-[14px] font-medium text-[#E3ECEF]">
                {t(activeStage.title)} · {activeStage.meshSize}
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] bg-white/10 text-white transition-colors hover:bg-white/20"
                aria-label="Close fullscreen view"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-[80vh] overflow-auto p-3 md:p-5">
              <img
                src={activeStage.image}
                alt={t(activeStage.title)}
                className="mx-auto h-auto max-h-[74vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

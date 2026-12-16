import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { Reveal, SectionEyebrow } from './Reveal';
import { TiltSurface } from './TiltSurface';

export const TechnologySection: React.FC = () => {
  const { lang, t } = useLanguage();
  const { technology } = siteConfig;

  // Default to the final R11 -> R12 breakthrough comparison (index 5) or let judges explore R04 -> R12
  const [activeStageIdx, setActiveStageIdx] = useState(5);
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
        setActiveStageIdx((prev) =>
          (prev - 1 + technology.feaRevisions.length) % technology.feaRevisions.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen, technology.feaRevisions.length]);

  // SVG Stress Convergence Curve coordinate helpers (R04 -> R12)
  const curveW = 640;
  const curveH = 210;
  const padL = 44;
  const padR = 26;
  const padT = 22;
  const padB = 34;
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
      className="relative bg-gradient-to-b from-[#EAE7DE] via-paper to-[#E9E6DC] py-24 text-navy hairline-b-light lg:py-36"
    >
      <div className="editorial-container space-y-16 lg:space-y-20">
        {/* Header */}
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionEyebrow text={t(technology.indexLabel)} />
              <h2
                className={`font-sans font-semibold text-navy ${
                  lang === 'en'
                    ? 'text-[clamp(2rem,3.5vw,3.25rem)] leading-[1.05] tracking-[-0.03em]'
                    : 'text-[clamp(1.75rem,2.9vw,2.75rem)] leading-[1.18] tracking-[-0.01em]'
                }`}
              >
                {t(technology.title)}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-slateMuted md:text-[15px]">
                {t(technology.subtitle)}
              </p>
            </div>
          </div>
        </Reveal>

        {/* PART 1: 3 Volumetric FEA Breakthrough KPI Blocks */}
        <Reveal delay={0.04}>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {technology.feaSummaryKpis.map((kpi, idx) => (
              <TiltSurface
                key={idx}
                maxTilt={4}
                className="glass-marine-elevated rounded-[3px] p-6 text-paper md:p-7"
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-paper/65">
                  0{idx + 1} // {t(kpi.label)}
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-2">
                  <span className="font-mono text-3xl font-bold tracking-tight text-[#7FE2D4] tabular-nums md:text-4xl">
                    {kpi.delta}
                  </span>
                  <span className="rounded-[2px] border border-paper/20 bg-navy/80 px-2.5 py-1 font-mono text-xs font-semibold text-paper tabular-nums">
                    {kpi.before} → {kpi.after}
                  </span>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-paper/75">
                  {t(kpi.note)}
                </p>
              </TiltSurface>
            ))}
          </div>
        </Reveal>

        {/* PART 2: Interactive Stress Convergence Curve (R04 -> R12) */}
        <Reveal delay={0.06}>
          <div className="glass-marine overflow-hidden rounded-[3px] p-6 text-paper md:p-8">
            <div className="flex flex-col justify-between gap-3 border-b border-paper/15 pb-4 sm:flex-row sm:items-center">
              <div>
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7FE2D4]">
                  {lang === 'en'
                    ? 'STRESS RATIO CONVERGENCE CURVE · CLICK ANY REVISION NODE (R04 → R12)'
                    : '有限元峰值应力比收敛曲线 · 点击任意迭代版本查看对应应力云图'}
                </div>
                <div className="mt-1 font-mono text-[11px] text-paper/60">
                  {lang === 'en'
                    ? 'Dimensionless principal tensile stress / nominal tensile stress (lower is stronger)'
                    : '无量纲最大主拉应力 / 名义拉应力（数值越低，结构应力集中越小）'}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-4 font-mono text-[11px]">
                <span className="inline-flex items-center gap-2 text-paper/85">
                  <span className="h-[2px] w-4 bg-[#EB6A3A]" />
                  {lang === 'en' ? '+25% Upstream Pull' : '斜拉工况 (+25% 上游拉拽)'}
                </span>
                <span className="inline-flex items-center gap-2 text-[#7FE2D4]">
                  <span className="h-[2px] w-4 bg-[#7FE2D4]" />
                  {lang === 'en' ? 'Uniform Vertical Tension' : '均匀竖向受拉'}
                </span>
              </div>
            </div>

            <div className="mt-5 overflow-x-auto">
              <svg
                viewBox={`0 0 ${curveW} ${curveH}`}
                className="h-auto min-w-[540px] w-full select-none"
                role="img"
                aria-label="FEA diaphragm stress ratio convergence chart from R04 to R12"
              >
                {/* Horizontal Reference Grid Lines */}
                {[0, 3, 6, 9, 12].map((val) => {
                  const y = getY(val);
                  return (
                    <g key={val}>
                      <line
                        x1={padL}
                        y1={y}
                        x2={curveW - padR}
                        y2={y}
                        stroke="rgba(244,243,238,0.1)"
                        strokeWidth="1"
                      />
                      <text
                        x={padL - 8}
                        y={y + 3}
                        textAnchor="end"
                        fill="rgba(244,243,238,0.5)"
                        fontSize="9.5"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {val}
                      </text>
                    </g>
                  );
                })}

                {/* Nominal Stress 1.0 Reference Dashed Line */}
                <line
                  x1={padL}
                  y1={getY(1.0)}
                  x2={curveW - padR}
                  y2={getY(1.0)}
                  stroke="rgba(127,226,212,0.45)"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />

                {/* Pull Curve (Orange) */}
                <path
                  d={pullPath}
                  fill="none"
                  stroke="#EB6A3A"
                  strokeWidth="2.2"
                />

                {/* Vertical Tension Curve (Teal Bright) */}
                <path
                  d={verticalPath}
                  fill="none"
                  stroke="#7FE2D4"
                  strokeWidth="2.5"
                />

                {/* Interactive Revision Nodes */}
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
                          stroke="rgba(127,226,212,0.35)"
                          strokeWidth="1.5"
                          strokeDasharray="3 3"
                        />
                      )}
                      <circle
                        cx={cx}
                        cy={cyP}
                        r={isHighlighted ? 5.5 : 3.8}
                        fill={isHighlighted ? '#EB6A3A' : '#081E2E'}
                        stroke="#EB6A3A"
                        strokeWidth="2"
                      />
                      <circle
                        cx={cx}
                        cy={cyV}
                        r={isHighlighted ? 6 : 4}
                        fill={isHighlighted ? '#7FE2D4' : '#081E2E'}
                        stroke="#7FE2D4"
                        strokeWidth="2"
                      />
                      <text
                        x={cx}
                        y={curveH - 12}
                        textAnchor="middle"
                        fill={isHighlighted ? '#7FE2D4' : 'rgba(244,243,238,0.68)'}
                        fontSize="10"
                        fontWeight={isHighlighted ? '700' : '400'}
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {pt.rev}
                      </text>
                      {/* Key Peak Callouts on Start (R04) and Final (R12) */}
                      {(pt.rev === 'R04' || pt.rev === 'R12' || isHighlighted) && (
                        <>
                          <text
                            x={cx}
                            y={cyP - 10}
                            textAnchor="middle"
                            fill="#F7A180"
                            fontSize="9"
                            fontFamily="JetBrains Mono, monospace"
                            fontWeight="600"
                          >
                            {pt.pull}
                          </text>
                          <text
                            x={cx}
                            y={cyV + 16}
                            textAnchor="middle"
                            fill="#7FE2D4"
                            fontSize="9"
                            fontFamily="JetBrains Mono, monospace"
                            fontWeight="700"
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
        </Reveal>

        {/* PART 3: INTERACTIVE 6-STAGE REAL FEA HEATMAP STAGE (R04 -> R12) */}
        <Reveal delay={0.08}>
          <div className="plate-ivory overflow-hidden rounded-[3px]">
            {/* 6-Stage Revision Stepper Bar */}
            <div className="grid grid-cols-2 divide-x divide-y divide-navy/10 border-b border-navy/10 sm:grid-cols-3 lg:grid-cols-6 lg:divide-y-0">
              {technology.feaRevisions.map((rev, idx) => {
                const isSelected = idx === activeStageIdx;
                return (
                  <button
                    key={rev.id}
                    type="button"
                    onClick={() => setActiveStageIdx(idx)}
                    className={`relative px-4 py-4 text-left transition-all ${
                      isSelected
                        ? 'bg-navy text-paper'
                        : 'bg-transparent text-navy hover:bg-navy/[0.04]'
                    }`}
                  >
                    <div
                      className={`font-mono text-[10px] uppercase tracking-[0.12em] ${
                        isSelected ? 'text-[#7FE2D4]' : 'text-slateMuted'
                      }`}
                    >
                      {rev.code}
                    </div>
                    <div className="mt-1 font-mono text-sm font-bold tabular-nums">
                      {rev.fromRev} → {rev.toRev}
                    </div>
                    <div
                      className={`mt-1 font-mono text-[10px] ${
                        isSelected ? 'text-paper/75' : 'text-slateMuted'
                      }`}
                    >
                      {rev.meshSize.split(' ')[0]} {rev.meshSize.split(' ')[1]}
                    </div>
                    {isSelected && (
                      <span className="absolute inset-x-0 bottom-0 h-[3px] bg-[#0E9A8E]" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Active FEA Heatmap Inspection Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left 8 Cols: Museum-Framed High-Res Real FEA Stress Heatmap */}
              <div className="bg-[#F6F8F9] p-5 md:p-8 lg:col-span-8 lg:border-r lg:border-navy/10">
                <div className="group relative overflow-hidden rounded-[2px] border border-navy/12 bg-white shadow-[0_24px_56px_-20px_rgba(8,30,46,0.25)]">
                  <img
                    src={activeStage.image}
                    alt={t(activeStage.title)}
                    onClick={() => setLightboxOpen(true)}
                    className="h-auto w-full cursor-zoom-in object-contain transition-transform duration-500 group-hover:scale-[1.015]"
                  />
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-[2px] bg-navy/90 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-paper shadow-lg backdrop-blur-sm transition-colors hover:bg-teal"
                  >
                    <Maximize2 className="h-3 w-3" />
                    <span>{lang === 'en' ? 'Inspect Fullscreen' : '点击放大查看云图'}</span>
                  </button>
                </div>

                {/* 6-Thumbnail Strip for Rapid Visual Jumping */}
                <div className="mt-5 grid grid-cols-3 gap-2.5 sm:grid-cols-6">
                  {technology.feaRevisions.map((rev, idx) => (
                    <button
                      key={rev.id}
                      type="button"
                      onClick={() => setActiveStageIdx(idx)}
                      className={`overflow-hidden rounded-[2px] border bg-white p-1 transition-all ${
                        idx === activeStageIdx
                          ? 'border-teal ring-2 ring-teal/35'
                          : 'border-navy/15 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={rev.image}
                        alt={`${rev.fromRev} to ${rev.toRev} thumbnail`}
                        className="aspect-[16/10] w-full object-cover"
                      />
                      <div className="mt-1 text-center font-mono text-[9px] font-bold text-navy">
                        {rev.fromRev}→{rev.toRev}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Right 4 Cols: Engineering Insight & Quantitative Deltas */}
              <div className="flex flex-col justify-between p-6 md:p-8 lg:col-span-4">
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-teal">
                    <span>{activeStage.code}</span>
                    <span>{activeStage.meshSize}</span>
                  </div>
                  <h3 className="mt-2 font-sans text-lg font-semibold leading-snug text-navy md:text-xl">
                    {t(activeStage.title)}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-slateMuted">
                    {t(activeStage.insight)}
                  </p>

                  {/* Quantitative Stress Metrics */}
                  <div className="mt-6 space-y-2.5">
                    <div className="rounded-[2px] border border-navy/12 bg-white px-4 py-3">
                      <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-slateMuted">
                        {lang === 'en' ? '01 Vertical Tension Peak' : '01 竖向受拉峰值应力比'}
                      </div>
                      <div className="mt-1 font-mono text-sm font-bold text-navy tabular-nums">
                        {activeStage.verticalChange}
                      </div>
                    </div>

                    <div className="rounded-[2px] border border-navy/12 bg-white px-4 py-3">
                      <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-slateMuted">
                        {lang === 'en' ? '02 +25% Upstream Pull Peak' : '02 +25% 上游斜拉峰值'}
                      </div>
                      <div className="mt-1 font-mono text-sm font-bold text-navy tabular-nums">
                        {activeStage.pullChange}
                      </div>
                    </div>

                    <div className="rounded-[2px] border-l-[3px] border-teal bg-navy px-4 py-3 text-paper">
                      <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#7FE2D4]">
                        {lang === 'en' ? 'Lower Weld End E Relief' : '下焊缝末端 E 应力改善'}
                      </div>
                      <div className="mt-1 font-mono text-sm font-bold text-paper tabular-nums">
                        {activeStage.weldEndChange}
                      </div>
                    </div>

                    {activeStage.gradedNote && (
                      <div className="rounded-[2px] border border-teal/35 bg-teal/10 px-4 py-3 font-mono text-[11px] font-semibold leading-relaxed text-navy">
                        {t(activeStage.gradedNote)}
                      </div>
                    )}
                  </div>
                </div>

                {/* Prev / Next Controls */}
                <div className="mt-6 flex items-center justify-between gap-2 border-t border-navy/10 pt-5">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveStageIdx(
                        (prev) =>
                          (prev - 1 + technology.feaRevisions.length) %
                          technology.feaRevisions.length
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-[2px] border border-navy/20 px-3.5 py-2 font-mono text-[11px] font-semibold uppercase text-navy transition-colors hover:bg-navy hover:text-paper"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    <span>{lang === 'en' ? 'Prev' : '上一版'}</span>
                  </button>
                  <span className="font-mono text-[11px] text-slateMuted tabular-nums">
                    0{activeStageIdx + 1} / 0{technology.feaRevisions.length}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveStageIdx((prev) => (prev + 1) % technology.feaRevisions.length)
                    }
                    className="inline-flex items-center gap-1.5 rounded-[2px] bg-navy px-3.5 py-2 font-mono text-[11px] font-semibold uppercase text-paper transition-colors hover:bg-teal"
                  >
                    <span>{lang === 'en' ? 'Next' : '下一版'}</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* PART 4: 4-Layer Macro Summary + Confidentiality Disclosure */}
        <Reveal delay={0.1}>
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {technology.macroLayers.map((layer) => (
                <div
                  key={layer.code}
                  className="plate-ivory rounded-[2px] p-5 transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-teal">
                    {layer.code}
                  </div>
                  <h4 className="mt-1.5 font-sans text-sm font-semibold text-navy">
                    {t(layer.name)}
                  </h4>
                  <p className="mt-2 font-mono text-[11px] leading-relaxed text-slateMuted">
                    {t(layer.spec)}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-l-[3px] border-navy bg-navy/[0.04] px-5 py-4 font-mono text-[11px] leading-relaxed text-slateMuted">
              {t(technology.confidentialityNotice)}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Fullscreen High-Resolution FEA Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="FEA Stress Comparison Lightbox"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#05131E]/95 p-4 backdrop-blur-md md:p-10"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-6xl overflow-hidden rounded-[3px] border border-paper/20 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between bg-navy px-5 py-3 text-paper">
              <div className="font-mono text-xs font-semibold text-[#7FE2D4]">
                {activeStage.code} · {t(activeStage.title)} ({activeStage.meshSize})
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="inline-flex h-8 w-8 items-center justify-center border border-paper/25 text-paper hover:bg-teal"
                aria-label="Close Fullscreen FEA View"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-[78vh] overflow-auto bg-white p-3 md:p-5">
              <img
                src={activeStage.image}
                alt={t(activeStage.title)}
                className="mx-auto h-auto max-h-[72vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

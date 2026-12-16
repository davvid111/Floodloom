import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Box, Layers, Lock, Play, RotateCcw, Unlock } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { Reveal, SectionEyebrow } from './Reveal';
import { TiltSurface } from './TiltSurface';

export const ProductSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const { product } = siteConfig;

  const [interactive3D, setInteractive3D] = useState(false);
  const [activePartIdx, setActivePartIdx] = useState(1); // Highlight 4-Hole Diaphragms first

  // 180s Interactive Storm Warning Deployment Simulator state
  const [checkpointIdx, setCheckpointIdx] = useState(1);
  const [isPlayingSim, setIsPlayingSim] = useState(false);

  useEffect(() => {
    if (!isPlayingSim) return;
    const timer = window.setInterval(() => {
      setCheckpointIdx((prev) => {
        if (prev >= product.simulator.checkpoints.length - 1) {
          setIsPlayingSim(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1800);
    return () => window.clearInterval(timer);
  }, [isPlayingSim, product.simulator.checkpoints.length]);

  const handleStartSimulation = () => {
    if (isPlayingSim) {
      setIsPlayingSim(false);
      return;
    }
    setCheckpointIdx(0);
    setIsPlayingSim(true);
  };

  const activePart = product.cadShowcase.parts[activePartIdx];
  const activeCheckpoint = product.simulator.checkpoints[checkpointIdx];

  return (
    <section
      id="product"
      className="relative bg-gradient-to-b from-[#ECEAE1] via-paper to-[#EAE7DE] py-24 text-navy hairline-b-light lg:py-36"
    >
      <div className="editorial-container space-y-24 lg:space-y-28">
        {/* Section Intro */}
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionEyebrow text={t(product.indexLabel)} />
              <h2
                className={`font-sans font-semibold text-navy ${
                  lang === 'en'
                    ? 'text-[clamp(2rem,3.5vw,3.3rem)] leading-[1.05] tracking-[-0.03em]'
                    : 'text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.18] tracking-[-0.01em]'
                }`}
              >
                {t(product.title)}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-slateMuted md:text-[15px]">
                {t(product.subtitle)}
              </p>
            </div>
          </div>
        </Reveal>

        {/* PART 1: SHOWSTOPPER LIVE 3D WEBGL 2 STAGE (R12 8m Storefront) */}
        <Reveal delay={0.04}>
          <div id="simulation-3d" className="scroll-mt-24">
            <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div className="max-w-3xl">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-teal">
                  <Box className="h-3.5 w-3.5" />
                  <span>{t(product.simulation3d.eyebrow)}</span>
                </div>
                <h3 className="mt-2 font-sans text-xl font-semibold text-navy md:text-2xl">
                  {t(product.simulation3d.title)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slateMuted">
                  {t(product.simulation3d.subtitle)}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 border border-navy/20 bg-white/80 px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-navy shadow-sm">
                  <span className="inline-block h-1.5 w-1.5 bg-teal" />
                  {t(product.simulation3d.rigorBadge)}
                </span>
                <a
                  href={product.simulation3d.iframeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-[2px] bg-navy px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-paper shadow-[0_12px_28px_-10px_rgba(8,30,46,0.6)] transition-all hover:-translate-y-0.5 hover:bg-teal"
                >
                  <span>{t(product.simulation3d.fullscreenButton)}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Deeply Recessed Spatial 3D Theater Chassis */}
            <div className="overflow-hidden rounded-[3px] border border-navy/25 bg-[#061520] text-paper shadow-[0_38px_85px_-24px_rgba(8,30,46,0.55)]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-paper/15 bg-navy/95 px-4 py-3 md:px-6">
                <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-paper/85">
                  <span className="h-2 w-2 bg-[#0E9A8E] animate-storm-beacon" />
                  <span>THREE.JS WEBGL 2 · INTERACTIVE 3D R12 ENGINE</span>
                </div>
                <button
                  type="button"
                  onClick={() => setInteractive3D((prev) => !prev)}
                  className={`inline-flex items-center gap-2 rounded-[2px] px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                    interactive3D
                      ? 'bg-teal text-paper'
                      : 'border border-paper/30 bg-paper/5 text-paper/90 hover:border-[#0E9A8E] hover:bg-teal'
                  }`}
                >
                  {interactive3D ? (
                    <>
                      <Unlock className="h-3 w-3" />
                      <span>{t(product.simulation3d.releaseButton)}</span>
                    </>
                  ) : (
                    <>
                      <Lock className="h-3 w-3" />
                      <span>{t(product.simulation3d.activateButton)}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="relative h-[540px] w-full bg-[#080f16] sm:h-[620px] lg:h-[700px]">
                <iframe
                  src={product.simulation3d.iframeUrl}
                  title="Floodloom R12 8m Storefront Interactive 3D WebGL Simulation"
                  loading="lazy"
                  allowFullScreen
                  className="h-full w-full border-0"
                />

                {!interactive3D && (
                  <button
                    type="button"
                    onClick={() => setInteractive3D(true)}
                    aria-label={t(product.simulation3d.activateButton)}
                    className="group absolute inset-0 flex items-center justify-center bg-[#05131E]/15 transition-colors hover:bg-[#05131E]/30 focus:outline-none"
                  >
                    <span className="glass-marine-elevated inline-flex items-center gap-2.5 rounded-[2px] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-paper transition-transform duration-300 group-hover:scale-105">
                      <Box className="h-4 w-4 text-[#7FE2D4]" />
                      <span>{t(product.simulation3d.activateButton)}</span>
                    </span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 divide-y divide-paper/15 border-t border-paper/15 bg-navy/90 md:grid-cols-3 md:divide-x md:divide-y-0">
                {product.simulation3d.specsBar.map((item, sIdx) => (
                  <div key={sIdx} className="px-5 py-4 md:px-6">
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-paper/60">
                      0{sIdx + 1} // {t(item.label)}
                    </div>
                    <div className="mt-1 font-mono text-xs font-semibold text-[#7FE2D4] tabular-nums">
                      {t(item.value)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* PART 2: AUTHENTIC 3D CAD STRUCTURAL ASSEMBLY SHOWCASE (Replaces old fake photos) */}
        <Reveal delay={0.06}>
          <div className="plate-ivory overflow-hidden rounded-[3px]">
            <div className="border-b border-navy/10 bg-navy px-6 py-5 text-paper md:px-9 md:py-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7FE2D4]">
                  <Layers className="h-3.5 w-3.5" />
                  <span>{t(product.cadShowcase.eyebrow)}</span>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-paper/65">
                  R12 ISOMETRIC CAD · 4 CORE ASSEMBLIES
                </span>
              </div>
              <h3 className="mt-2 font-sans text-xl font-semibold text-paper md:text-2xl">
                {t(product.cadShowcase.title)}
              </h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left 7 Cols: Elevated 3D-Tilting Real CAD Model Viewport */}
              <div className="flex flex-col justify-between bg-[#F7F8F9] p-6 md:p-8 lg:col-span-7 lg:border-r lg:border-navy/10">
                <TiltSurface
                  maxTilt={3.5}
                  glare={false}
                  className="overflow-hidden rounded-[2px] border border-navy/10 bg-white shadow-[0_22px_50px_-20px_rgba(8,30,46,0.22)]"
                >
                  <img
                    src={product.cadShowcase.image}
                    alt="Floodloom real 3D CAD isometric model showing outer orange membrane, yellow buoyant crest float, and sculpted teal 4-hole internal diaphragm baffles"
                    className="aspect-[16/8.6] w-full object-cover object-[center_36%]"
                  />
                </TiltSurface>

                {/* Color Legend Matching Authentic CAD Render */}
                <div className="mt-5 flex flex-wrap items-center gap-4 font-mono text-[11px] text-slateMuted">
                  <span className="inline-flex items-center gap-2">
                    <span className="h-2.5 w-2.5 bg-[#F2C335]" />
                    {lang === 'en' ? 'Yellow: Leading Buoyant Float' : '黄色：前缘自浮圆柱浮条'}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="h-2.5 w-2.5 bg-[#007870]" />
                    {lang === 'en' ? 'Teal: 4-Hole Sculpted Diaphragms' : '青绿：四孔一体加强隔片'}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="h-2.5 w-2.5 bg-[#EB6A3A]" />
                    {lang === 'en' ? 'Orange: Outer Membrane & Apron' : '橙色：防水主膜与水压底裙'}
                  </span>
                </div>
              </div>

              {/* Right 5 Cols: Interactive 4-Part Structural Inspector */}
              <div className="flex flex-col justify-between lg:col-span-5">
                <div className="divide-y divide-navy/10 border-b border-navy/10">
                  {product.cadShowcase.parts.map((part, idx) => {
                    const isSelected = idx === activePartIdx;
                    return (
                      <button
                        key={part.id}
                        type="button"
                        onClick={() => setActivePartIdx(idx)}
                        className={`flex w-full items-start justify-between gap-4 px-6 py-4 text-left transition-all ${
                          isSelected
                            ? 'bg-navy text-paper shadow-[inset_4px_0_0_#0E9A8E]'
                            : 'bg-transparent text-navy hover:bg-navy/[0.04]'
                        }`}
                      >
                        <div>
                          <div
                            className={`flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] ${
                              isSelected ? 'text-[#7FE2D4]' : 'text-slateMuted'
                            }`}
                          >
                            <span>{part.code}</span>
                            <span>//</span>
                            <span>{t(part.tag)}</span>
                          </div>
                          <div className="mt-1 font-sans text-sm font-semibold md:text-[15px]">
                            {t(part.name)}
                          </div>
                        </div>
                        <span
                          className={`font-mono text-xs font-bold ${
                            isSelected ? 'text-[#7FE2D4]' : 'text-navy/35'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="p-6 md:p-8">
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-teal">
                    {activePart.code} · {lang === 'en' ? 'COMPONENT ARCHITECTURE' : '组件结构详解'}
                  </div>
                  <h4 className="mt-2 font-sans text-lg font-semibold text-navy">
                    {t(activePart.name)}
                  </h4>
                  <p className="mt-3 text-sm leading-relaxed text-slateMuted">
                    {t(activePart.desc)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* PART 3: RECESSED DARK COMMAND CONSOLE — 180s FLASH-FLOOD SIMULATOR */}
        <Reveal delay={0.08}>
          <div className="glass-marine-elevated overflow-hidden rounded-[3px] p-6 text-paper md:p-10">
            <div className="flex flex-col justify-between gap-6 border-b border-paper/15 pb-8 lg:flex-row lg:items-end">
              <div>
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7FE2D4]">
                  {t(product.simulator.eyebrow)}
                </div>
                <h3 className="mt-2 font-sans text-xl font-semibold text-paper md:text-2xl">
                  {t(product.simulator.title)}
                </h3>
                <p className="mt-1.5 text-xs text-paper/70 md:text-sm">
                  {t(product.simulator.note)}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {product.simulator.checkpoints.map((cp, idx) => (
                  <button
                    key={cp.seconds}
                    type="button"
                    onClick={() => {
                      setIsPlayingSim(false);
                      setCheckpointIdx(idx);
                    }}
                    className={`rounded-[2px] px-3.5 py-2 font-mono text-xs font-semibold uppercase tracking-[0.1em] tabular-nums transition-all ${
                      checkpointIdx === idx
                        ? 'bg-[#0E9A8E] text-[#05131E] shadow-[0_0_20px_rgba(14,154,142,0.45)]'
                        : 'border border-paper/25 bg-navy/60 text-paper hover:border-[#7FE2D4]'
                    }`}
                  >
                    T+{cp.seconds}s
                  </button>
                ))}
                <button
                  type="button"
                  onClick={handleStartSimulation}
                  className="inline-flex items-center gap-2 rounded-[2px] border border-paper/40 bg-paper px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.1em] text-navy transition-colors hover:bg-[#7FE2D4]"
                >
                  {isPlayingSim ? (
                    <>
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>{lang === 'en' ? 'Stop' : '停止'}</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 fill-current" />
                      <span>{lang === 'en' ? 'Simulate 180s' : '播放 180s 推演'}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              {/* Left 3 Cols: Dynamic Rising Waterline Depth Cylinder */}
              <div className="rounded-[2px] border border-paper/15 bg-[#05131E]/85 p-5 lg:col-span-3">
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-paper/60">
                  {lang === 'en' ? 'ONCOMING SURGE DEPTH' : '街侧逼近水深'}
                </div>
                <div className="mt-1 font-mono text-3xl font-bold text-[#7FE2D4] tabular-nums">
                  {activeCheckpoint.waterCm} <span className="text-sm font-normal text-paper/60">cm</span>
                </div>
                <div className="relative mt-4 h-28 w-full overflow-hidden border border-paper/20 bg-navy/70">
                  <div
                    className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-teal/80 via-[#0E9A8E]/70 to-[#7FE2D4]/55 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{ height: `${(activeCheckpoint.waterCm / 55) * 100}%` }}
                  />
                  <div className="absolute inset-x-0 top-[9%] border-t border-dashed border-paper/60 px-2 pt-0.5 font-mono text-[9px] text-paper/80">
                    50 CM CREST
                  </div>
                </div>
              </div>

              {/* Right 9 Cols: 10-Meter Threshold Sealing Progress Comparison */}
              <div className="space-y-7 lg:col-span-9">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs uppercase tracking-[0.12em]">
                  <span className="font-semibold text-[#7FE2D4]">{t(activeCheckpoint.label)}</span>
                  <span className="text-paper/60">
                    {lang === 'en' ? 'ENTRANCE SPAN: 10.0 METERS' : '测试门幅：10.0 米宽入口'}
                  </span>
                </div>

                {/* Track A: Floodloom */}
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-block h-2.5 w-2.5 bg-[#0E9A8E] shadow-[0_0_8px_#0E9A8E]" />
                      <span className="font-sans text-sm font-bold text-paper md:text-base">
                        Floodloom (1–2 {lang === 'en' ? 'Duty Staff' : '名值班人员'})
                      </span>
                    </div>
                    <span className="font-mono text-xl font-bold text-[#7FE2D4] tabular-nums">
                      {activeCheckpoint.floodloomPct}%{' '}
                      <span className="text-xs font-normal uppercase text-paper/65">
                        {lang === 'en' ? 'Threshold Sealed' : '入口封堵进度'}
                      </span>
                    </span>
                  </div>
                  <div className="relative h-7 w-full overflow-hidden border border-paper/20 bg-[#05131E]">
                    <div
                      className="h-full bg-gradient-to-r from-teal to-[#0E9A8E] shadow-[0_0_24px_rgba(14,154,142,0.55)] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                      style={{ width: `${activeCheckpoint.floodloomPct}%` }}
                    />
                    <div className="pointer-events-none absolute inset-0 grid grid-cols-10 divide-x divide-paper/15" />
                  </div>
                  <p className="font-mono text-xs leading-relaxed text-paper/85">
                    {t(activeCheckpoint.floodloomStatus)}
                  </p>
                </div>

                {/* Track B: Sandbags */}
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-block h-2.5 w-2.5 bg-paper/40" />
                      <span className="font-sans text-sm font-semibold text-paper/75 md:text-base">
                        {lang === 'en'
                          ? 'Traditional Sandbags (~197 Bags · 4–6 Crew)'
                          : '传统防汛沙袋（约 197 袋 · 4–6 人搬运）'}
                      </span>
                    </div>
                    <span className="font-mono text-xl font-bold text-paper/65 tabular-nums">
                      {activeCheckpoint.sandbagPct}%{' '}
                      <span className="text-xs font-normal uppercase text-paper/50">
                        {lang === 'en' ? 'Threshold Sealed' : '入口封堵进度'}
                      </span>
                    </span>
                  </div>
                  <div className="relative h-7 w-full overflow-hidden border border-paper/15 bg-[#05131E]">
                    <div
                      className="h-full bg-paper/35 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                      style={{ width: `${activeCheckpoint.sandbagPct}%` }}
                    />
                    <div className="pointer-events-none absolute inset-0 grid grid-cols-10 divide-x divide-paper/15" />
                  </div>
                  <p className="font-mono text-xs leading-relaxed text-paper/60">
                    {t(activeCheckpoint.sandbagStatus)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* PART 4: SCULPTURAL ELEVATED COMPETITIVE ADVANTAGE MATRIX */}
        <Reveal delay={0.1}>
          <div>
            <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-navy">
                {t(product.matrix.eyebrow)}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-slateMuted">
                {lang === 'en'
                  ? 'CONFIDENTIALITY COMPLIANT · OPERATIONAL METRICS ONLY'
                  : '符合赛事公开规范 · 仅对比工程与运维效率维度'}
              </span>
            </div>

            {/* Desktop Elevated Architectural Matrix */}
            <div className="plate-ivory hidden overflow-hidden rounded-[3px] md:block">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="bg-navy text-paper">
                    <th className="w-[22%] px-5 py-5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-paper/75">
                      {t(product.matrix.columns.dimension)}
                    </th>
                    <th className="w-[29%] border-l border-[#0E9A8E]/40 bg-[#0B2B3F] px-5 py-5 font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#7FE2D4]">
                      <span className="mr-2 inline-block h-2 w-2 bg-[#0E9A8E]" />
                      {t(product.matrix.columns.floodloom)}
                    </th>
                    <th className="w-[24.5%] border-l border-paper/15 px-5 py-5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-paper/75">
                      {t(product.matrix.columns.sandbags)}
                    </th>
                    <th className="w-[24.5%] border-l border-paper/15 px-5 py-5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-paper/75">
                      {t(product.matrix.columns.fixedOrRigid)}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy/10">
                  {product.matrix.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="align-top transition-colors hover:bg-navy/[0.02]">
                      <td className="px-5 py-4 font-mono text-xs font-semibold text-navy">
                        0{rIdx + 1} · {t(row.dimension)}
                      </td>
                      <td className="border-l border-[#0E9A8E]/25 bg-[#081E2E]/[0.05] px-5 py-4 text-sm font-semibold leading-relaxed text-navy">
                        <span className="mr-1.5 font-mono text-teal">■</span>
                        {t(row.floodloom)}
                      </td>
                      <td className="border-l border-navy/10 px-5 py-4 text-sm leading-relaxed text-slateMuted">
                        {t(row.sandbags)}
                      </td>
                      <td className="border-l border-navy/10 px-5 py-4 text-sm leading-relaxed text-slateMuted">
                        {t(row.fixedOrRigid)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile (375px) Elevated Card Ledger */}
            <div className="space-y-3.5 md:hidden">
              {product.matrix.rows.map((row, rIdx) => (
                <div key={rIdx} className="plate-ivory rounded-[2px] p-5">
                  <div className="font-mono text-xs font-bold uppercase tracking-[0.1em] text-navy">
                    0{rIdx + 1} — {t(row.dimension)}
                  </div>
                  <div className="mt-3 rounded-[2px] border-l-[3px] border-teal bg-navy p-3.5 text-paper">
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#7FE2D4]">
                      {t(product.matrix.columns.floodloom)}
                    </div>
                    <div className="mt-1 text-sm font-semibold text-paper">
                      {t(row.floodloom)}
                    </div>
                  </div>
                  <div className="mt-3 space-y-2 text-xs">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-slateMuted">
                        {t(product.matrix.columns.sandbags)}:{' '}
                      </span>
                      <span className="text-navy/85">{t(row.sandbags)}</span>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-slateMuted">
                        {t(product.matrix.columns.fixedOrRigid)}:{' '}
                      </span>
                      <span className="text-navy/85">{t(row.fixedOrRigid)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

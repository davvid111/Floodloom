import React, { useEffect, useState } from 'react';
import { ArrowDownRight, Play, RotateCcw } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { Reveal, SectionEyebrow } from './Reveal';

export const ProductSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const { product } = siteConfig;

  const [activeScenarioIdx, setActiveScenarioIdx] = useState(0);
  const [showMacroOverlay, setShowMacroOverlay] = useState(false);

  // 180s Interactive Storm Warning Deployment Simulator state
  const [checkpointIdx, setCheckpointIdx] = useState(1); // Default to 60s full seal highlight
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

  const activeScenario = product.scenarios[activeScenarioIdx];
  const activeCheckpoint = product.simulator.checkpoints[checkpointIdx];

  const displayedImage = showMacroOverlay
    ? '/images/product-macro-weave.jpg'
    : activeScenario.image;

  const displayedCaption = showMacroOverlay
    ? lang === 'en'
      ? '85mm Macro Inspection: Matte #081E2E hydrophobic industrial weave, #007870 double-stitched load-transfer webbing, and replaceable elastomer ground-wear strip.'
      : '85mm 微距材质实拍：哑光深海蓝 (#081E2E) 高密疏水防撕裂编织表层、深青绿 (#007870) 承力隔舱缝线及底部可替换弹性止水磨损层。'
    : t(activeScenario.caption);

  return (
    <section id="product" className="bg-paper py-28 text-navy hairline-b-light lg:py-44">
      <div className="editorial-container space-y-24 lg:space-y-32">
        {/* Header */}
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionEyebrow text={t(product.indexLabel)} />
              <h2
                className={`font-sans font-semibold text-navy ${
                  lang === 'en'
                    ? 'text-[clamp(2rem,3.6vw,3.35rem)] leading-[1.05] tracking-[-0.03em]'
                    : 'text-[clamp(1.8rem,3vw,2.85rem)] leading-[1.18] tracking-[-0.01em]'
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

        {/* PART 1: Interactive Application Scenario & Macro Material Showcase */}
        <Reveal delay={0.05}>
          <div className="hairline-border-light bg-paper">
            {/* Top Architectural Scenario Tabs */}
            <div className="grid grid-cols-1 divide-y divide-navy/12 hairline-b-light md:grid-cols-3 md:divide-x md:divide-y-0">
              {product.scenarios.map((scenario, idx) => {
                const isActive = idx === activeScenarioIdx;
                return (
                  <button
                    key={scenario.id}
                    type="button"
                    onClick={() => {
                      setActiveScenarioIdx(idx);
                      setShowMacroOverlay(false);
                    }}
                    className={`relative px-6 py-5 text-left transition-colors ${
                      isActive
                        ? 'bg-navy text-paper'
                        : 'bg-paper text-navy hover:bg-paperMuted/80'
                    }`}
                  >
                    <div
                      className={`flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.15em] ${
                        isActive ? 'text-paper/80' : 'text-slateMuted'
                      }`}
                    >
                      {isActive && <span className="inline-block h-1.5 w-1.5 bg-teal" />}
                      <span>{scenario.code}</span>
                    </div>
                    <div className="mt-1 font-sans text-sm font-semibold md:text-[15px]">
                      {t(scenario.tabLabel)}
                    </div>
                    {isActive && (
                      <span className="absolute inset-x-0 bottom-0 h-[2px] bg-teal" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Scenario Content Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left 7 Cols: High-Realism Photography + View Mode Switch */}
              <div className=" hair-right lg:col-span-7 lg:border-r lg:border-navy/12">
                <div className="group relative aspect-[16/10] w-full overflow-hidden bg-navy">
                  <img
                    src={displayedImage}
                    alt={t(activeScenario.title)}
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  />
                  {/* Subtle View Toggle in Corner: Scene View vs Macro Material Weave */}
                  <div className="absolute right-4 top-4 flex bg-navy/85 hairline-border-dark backdrop-blur-sm">
                    <button
                      type="button"
                      onClick={() => setShowMacroOverlay(false)}
                      className={`px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                        !showMacroOverlay
                          ? 'bg-teal font-semibold text-paper'
                          : 'text-paper/75 hover:text-paper'
                      }`}
                    >
                      {lang === 'en' ? 'Scene View' : '实景应用'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowMacroOverlay(true)}
                      className={`px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                        showMacroOverlay
                          ? 'bg-teal font-semibold text-paper'
                          : 'text-paper/75 hover:text-paper'
                      }`}
                    >
                      {lang === 'en' ? 'Macro Weave' : '微距织物'}
                    </button>
                  </div>
                </div>
                <div className="px-6 py-3.5 font-mono text-[11px] leading-relaxed text-slateMuted hairline-t-light">
                  {displayedCaption}
                </div>
              </div>

              {/* Right 5 Cols: Technical Specs & Operational Summary */}
              <div className="flex flex-col justify-between p-6 md:p-9 lg:col-span-5">
                <div>
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-teal">
                    {activeScenario.code} // {t(activeScenario.tabLabel)}
                  </div>
                  <h3 className="mt-2 font-sans text-xl font-semibold leading-snug text-navy md:text-2xl">
                    {t(activeScenario.title)}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-slateMuted md:text-[15px]">
                    {t(activeScenario.summary)}
                  </p>
                </div>

                <div className="mt-8 divide-y divide-navy/12 hairline-t-light hairline-b-light">
                  {activeScenario.specs.map((spec, sIdx) => (
                    <div
                      key={sIdx}
                      className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-baseline"
                    >
                      <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-slateMuted">
                        {t(spec.label)}
                      </span>
                      <span className="font-mono text-xs font-semibold text-navy tabular-nums">
                        {t(spec.value)}
                      </span>
                    </div>
                  ))}
                </div>

                <a
                  href="#simulation-3d"
                  className="mt-6 inline-flex items-center justify-between gap-3 border border-navy/20 bg-paperMuted/70 px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-navy transition-colors hover:border-teal hover:bg-navy hover:text-paper"
                >
                  <span>
                    {lang === 'en'
                      ? 'Launch Live 3D R12 8m Storefront Simulation'
                      : '体验实时 3D R12 8 米街铺防洪演示'}
                  </span>
                  <ArrowDownRight className="h-4 w-4 text-teal" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* PART 2: Interactive 180-Second Flash-Flood Deployment Efficiency Simulator */}
        <Reveal delay={0.08}>
          <div className="hairline-border-light bg-paperMuted/55 p-6 md:p-10">
            <div className="flex flex-col justify-between gap-6 pb-8 hairline-b-light lg:flex-row lg:items-end">
              <div>
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-teal">
                  {t(product.simulator.eyebrow)}
                </div>
                <h3 className="mt-2 font-sans text-xl font-semibold text-navy md:text-2xl">
                  {t(product.simulator.title)}
                </h3>
                <p className="mt-1.5 text-xs text-slateMuted md:text-sm">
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
                    className={`px-3.5 py-2 font-mono text-xs font-medium uppercase tracking-[0.1em] tabular-nums transition-colors ${
                      checkpointIdx === idx
                        ? 'bg-navy text-paper'
                        : 'bg-paper text-navy hairline-border-light hover:border-navy'
                    }`}
                  >
                    T+{cp.seconds}s
                  </button>
                ))}
                <button
                  type="button"
                  onClick={handleStartSimulation}
                  className="inline-flex items-center gap-2 bg-teal px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-paper transition-colors hover:bg-navy"
                >
                  {isPlayingSim ? (
                    <>
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>{lang === 'en' ? 'Stop' : '停止'}</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 fill-current" />
                      <span>{lang === 'en' ? 'Simulate 180s' : '演示 180s 推演'}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Side-by-Side 10m Progress Bars */}
            <div className="mt-8 space-y-8">
              <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.12em] text-navy">
                <span className="font-semibold">{t(activeCheckpoint.label)}</span>
                <span className="text-slateMuted">
                  {lang === 'en' ? 'SPAN: 10.0 METERS' : '测试门幅：10.0 米宽入口'}
                </span>
              </div>

              {/* Track A: Floodloom */}
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-block h-2.5 w-2.5 bg-teal" />
                    <span className="font-sans text-sm font-bold text-navy md:text-base">
                      Floodloom (1–2 {lang === 'en' ? 'Duty Staff' : '名值班人员'})
                    </span>
                  </div>
                  <span className="font-mono text-lg font-bold text-teal tabular-nums md:text-xl">
                    {activeCheckpoint.floodloomPct}%{' '}
                    <span className="text-xs font-normal uppercase text-navy/70">
                      {lang === 'en' ? 'Threshold Sealed' : '入口封堵进度'}
                    </span>
                  </span>
                </div>
                {/* 10-Meter Segmented Architectural Scale */}
                <div className="relative h-6 w-full bg-paper hairline-border-light">
                  <div
                    className="h-full bg-teal transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{ width: `${activeCheckpoint.floodloomPct}%` }}
                  />
                  <div className="pointer-events-none absolute inset-0 grid grid-cols-10 divide-x divide-navy/15" />
                </div>
                <p className="font-mono text-xs leading-relaxed text-navy">
                  {t(activeCheckpoint.floodloomStatus)}
                </p>
              </div>

              {/* Track B: Traditional Sandbags */}
              <div className="space-y-2.5 pt-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-block h-2.5 w-2.5 bg-navy/35" />
                    <span className="font-sans text-sm font-semibold text-slateMuted md:text-base">
                      {lang === 'en'
                        ? 'Traditional Sandbags (~197 Bags · 4–6 Crew)'
                        : '传统防汛沙袋（约 197 袋 · 4–6 人搬运）'}
                    </span>
                  </div>
                  <span className="font-mono text-lg font-bold text-navy/65 tabular-nums md:text-xl">
                    {activeCheckpoint.sandbagPct}%{' '}
                    <span className="text-xs font-normal uppercase text-slateMuted">
                      {lang === 'en' ? 'Threshold Sealed' : '入口封堵进度'}
                    </span>
                  </span>
                </div>
                <div className="relative h-6 w-full bg-paper hairline-border-light">
                  <div
                    className="h-full bg-navy/40 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{ width: `${activeCheckpoint.sandbagPct}%` }}
                  />
                  <div className="pointer-events-none absolute inset-0 grid grid-cols-10 divide-x divide-navy/15" />
                </div>
                <p className="font-mono text-xs leading-relaxed text-slateMuted">
                  {t(activeCheckpoint.sandbagStatus)}
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* PART 3: Swiss Hairline Competitive Advantage Matrix (Zero Pricing or Cost Columns!) */}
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

            {/* Desktop Swiss Grid Table */}
            <div className="hidden hairline-border-light md:block">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="bg-navy text-paper">
                    <th className="w-[22%] px-5 py-4 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-paper/75">
                      {t(product.matrix.columns.dimension)}
                    </th>
                    <th className="w-[28%] border-l border-paper/15 bg-navy px-5 py-4 font-mono text-xs font-bold uppercase tracking-[0.12em] text-paper">
                      <span className="mr-2 inline-block h-2 w-2 bg-teal" />
                      {t(product.matrix.columns.floodloom)}
                    </th>
                    <th className="w-[25%] border-l border-paper/15 px-5 py-4 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-paper/75">
                      {t(product.matrix.columns.sandbags)}
                    </th>
                    <th className="w-[25%] border-l border-paper/15 px-5 py-4 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-paper/75">
                      {t(product.matrix.columns.fixedOrRigid)}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy/12">
                  {product.matrix.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="align-top">
                      <td className="px-5 py-4 font-mono text-xs font-semibold text-navy">
                        0{rIdx + 1} · {t(row.dimension)}
                      </td>
                      <td className="border-l border-navy/12 bg-paperMuted/70 px-5 py-4 text-sm font-semibold leading-relaxed text-navy">
                        <span className="mr-1.5 font-mono text-teal">■</span>
                        {t(row.floodloom)}
                      </td>
                      <td className="border-l border-navy/12 px-5 py-4 text-sm leading-relaxed text-slateMuted">
                        {t(row.sandbags)}
                      </td>
                      <td className="border-l border-navy/12 px-5 py-4 text-sm leading-relaxed text-slateMuted">
                        {t(row.fixedOrRigid)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile (375px) Stacked Architectural Ledger — Guarantees Zero Horizontal Scroll */}
            <div className="divide-y divide-navy/15 hairline-border-light md:hidden">
              {product.matrix.rows.map((row, rIdx) => (
                <div key={rIdx} className="p-5">
                  <div className="font-mono text-xs font-bold uppercase tracking-[0.1em] text-navy">
                    0{rIdx + 1} — {t(row.dimension)}
                  </div>
                  <div className="mt-3 border-l-[2px] border-teal bg-paperMuted/75 p-3.5">
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-teal">
                      {t(product.matrix.columns.floodloom)}
                    </div>
                    <div className="mt-1 text-sm font-semibold text-navy">
                      {t(row.floodloom)}
                    </div>
                  </div>
                  <div className="mt-3 grid grid-cols-1 gap-2.5 text-xs">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-slateMuted">
                        {t(product.matrix.columns.sandbags)}:{' '}
                      </span>
                      <span className="text-navy/80">{t(row.sandbags)}</span>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-slateMuted">
                        {t(product.matrix.columns.fixedOrRigid)}:{' '}
                      </span>
                      <span className="text-navy/80">{t(row.fixedOrRigid)}</span>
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

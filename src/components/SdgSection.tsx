import React from 'react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { Reveal, SectionEyebrow } from './Reveal';
import { TiltSurface } from './TiltSurface';

export const SdgSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const { sdg } = siteConfig;

  return (
    <section
      id="sdg"
      className="bg-gradient-to-b from-[#ECEAE1] via-paper to-[#EAE7DE] py-24 text-navy hairline-b-light lg:py-36"
    >
      <div className="editorial-container">
        <Reveal>
          <div className="max-w-3xl">
            <SectionEyebrow text={t(sdg.indexLabel)} />
            <h2
              className={`font-sans font-semibold text-navy ${
                lang === 'en'
                  ? 'text-[clamp(2rem,3.4vw,3.2rem)] leading-[1.06] tracking-[-0.03em]'
                  : 'text-[clamp(1.75rem,2.9vw,2.7rem)] leading-[1.18] tracking-[-0.01em]'
              }`}
            >
              {t(sdg.title)}
            </h2>
          </div>
        </Reveal>

        {/* Sculptural 3-Column Architectural Monolith Triptych (Zero Circular Icon Cards) */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-3">
          {sdg.goals.map((goal, idx) => (
            <Reveal key={goal.number} delay={idx * 0.06}>
              <TiltSurface
                maxTilt={4}
                className="plate-ivory group relative flex h-full flex-col justify-between overflow-hidden rounded-[3px] border-t-[3px] border-t-teal p-7 md:p-8"
              >
                {/* Monumental Architectural Watermark Numeral */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-2 -top-6 select-none font-mono text-[8.5rem] font-bold leading-none text-navy/[0.045] transition-colors duration-500 group-hover:text-teal/[0.08]"
                >
                  {goal.numeral}
                </span>

                <div className="relative z-10">
                  <div className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-teal">
                    {goal.number}
                  </div>
                  <h3 className="mt-3 font-sans text-xl font-semibold text-navy md:text-2xl">
                    {t(goal.title)}
                  </h3>
                  <div className="mt-4 inline-block border-l-[3px] border-teal bg-navy/[0.04] px-3 py-1.5 font-mono text-xs font-semibold text-navy">
                    {t(goal.metric)}
                  </div>
                  <p className="mt-5 text-sm leading-relaxed text-slateMuted">
                    {t(goal.description)}
                  </p>
                </div>

                <div className="relative z-10 mt-8 flex items-center justify-between border-t border-navy/10 pt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-slateMuted">
                  <span>UNITED NATIONS 2030 AGENDA</span>
                  <span className="font-bold text-teal">0{idx + 1}</span>
                </div>
              </TiltSurface>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

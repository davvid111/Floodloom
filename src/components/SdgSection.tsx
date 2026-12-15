import React from 'react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { Reveal, SectionEyebrow } from './Reveal';

export const SdgSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const { sdg } = siteConfig;

  return (
    <section id="sdg" className="bg-paper py-28 text-navy hairline-b-light lg:py-44">
      <div className="editorial-container">
        <Reveal>
          <div className="max-w-3xl">
            <SectionEyebrow text={t(sdg.indexLabel)} />
            <h2
              className={`font-sans font-semibold text-navy ${
                lang === 'en'
                  ? 'text-[clamp(2rem,3.4vw,3.2rem)] leading-[1.06] tracking-[-0.03em]'
                  : 'text-[clamp(1.8rem,2.9vw,2.7rem)] leading-[1.18] tracking-[-0.01em]'
              }`}
            >
              {t(sdg.title)}
            </h2>
          </div>
        </Reveal>

        {/* Swiss Editorial Horizontal SDG Ledger (No Icon Badges or Rainbow Blocks) */}
        <div className="mt-14 divide-y divide-navy/12 hairline-t-light hairline-b-light lg:mt-20">
          {sdg.goals.map((goal, idx) => (
            <Reveal key={goal.number} delay={idx * 0.06}>
              <div className="grid grid-cols-1 gap-6 py-10 md:grid-cols-12 md:items-baseline md:py-12">
                <div className="md:col-span-3">
                  <div className="font-mono text-3xl font-bold tracking-tight text-navy tabular-nums md:text-4xl">
                    {goal.number}
                  </div>
                </div>

                <div className="md:col-span-4">
                  <h3 className="font-sans text-xl font-semibold text-navy">
                    {t(goal.title)}
                  </h3>
                  <div className="mt-2 inline-block border-l-[2px] border-teal pl-2.5 font-mono text-xs font-semibold text-teal">
                    {t(goal.metric)}
                  </div>
                </div>

                <div className="md:col-span-5">
                  <p className="text-sm leading-relaxed text-slateMuted md:text-[15px]">
                    {t(goal.description)}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

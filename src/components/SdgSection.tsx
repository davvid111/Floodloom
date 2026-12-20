import React from 'react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';

/**
 * SdgSection — Open Editorial Sustainability Chapter
 * -----------------------------------------------------------------------------
 * Replaces the old 3-column equal-height card wall with generous open rows
 * grounded directly on warm #F6F3EB.
 */
export const SdgSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const { sdg } = siteConfig;

  return (
    <section
      id="sdg"
      data-nav-theme="light"
      className="bg-[#F6F3EB] py-20 text-[#041A28] md:py-32"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <h2
              className={`font-display font-semibold text-[#041A28] ${
                lang === 'en'
                  ? 'text-[clamp(1.95rem,3.2vw,3.1rem)] leading-[1.08] tracking-[-0.03em]'
                  : 'text-[clamp(1.75rem,2.9vw,2.75rem)] leading-[1.18] tracking-[-0.015em]'
              }`}
            >
              {t(sdg.title)}
            </h2>
          </div>

          <div className="divide-y divide-[#041A28]/15 lg:col-span-8">
            {sdg.goals.map((goal) => (
              <div
                key={goal.code}
                className="grid grid-cols-1 gap-3 py-7 first:pt-0 last:pb-0 sm:grid-cols-12 sm:gap-6"
              >
                <div className="sm:col-span-3">
                  <span className="font-mono text-[15px] font-semibold text-[#007870]">
                    {goal.code}
                  </span>
                </div>
                <div className="sm:col-span-9">
                  <h3 className="font-display text-[20px] font-semibold text-[#041A28] md:text-[22px]">
                    {t(goal.title)}
                  </h3>
                  <div className="mt-1.5 text-[14px] font-medium text-[#007870]">
                    {t(goal.impact)}
                  </div>
                  <p className="mt-2.5 text-[15px] leading-[1.72] text-[#4E5D68] md:text-[16px]">
                    {t(goal.description)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

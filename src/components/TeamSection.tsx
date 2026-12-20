import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';

/**
 * TeamSection — Authentic Human Origin Story & Clean Typographic Roster
 * -----------------------------------------------------------------------------
 * Zero identical dark cards, zero placeholder advisor copy, zero developer strings.
 * Captain #1 Liu Yuhan remains first in strict roster order.
 */
export const TeamSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const { team } = siteConfig;

  return (
    <section
      id="team"
      data-nav-theme="light"
      className="border-t border-[#041A28]/10 bg-[#F6F3EB] py-20 text-[#041A28] md:py-32"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left 5 Cols: Origin Story */}
          <div className="lg:col-span-5">
            <h2
              className={`font-display font-semibold text-[#041A28] ${
                lang === 'en'
                  ? 'text-[clamp(1.95rem,3.2vw,3.05rem)] leading-[1.08] tracking-[-0.03em]'
                  : 'text-[clamp(1.75rem,2.9vw,2.7rem)] leading-[1.18] tracking-[-0.015em]'
              }`}
            >
              {t(team.title)}
            </h2>
            <p className="mt-6 text-[16px] leading-[1.75] text-[#4E5D68] md:text-[17px]">
              {t(team.originStory)}
            </p>
          </div>

          {/* Right 7 Cols: Open Editorial Team Roster (Captain #1 First) */}
          <div className="divide-y divide-[#041A28]/15 lg:col-span-7">
            {team.members.map((member) => (
              <div
                key={member.id}
                className="flex flex-col justify-between gap-4 py-6 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline"
              >
                <div className="max-w-lg">
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <h3 className="font-display text-[19px] font-semibold text-[#041A28] md:text-[21px]">
                      {lang === 'en'
                        ? `${member.nameEn} (${member.nameZh})`
                        : `${member.nameZh}（${member.nameEn}）`}
                    </h3>
                    {member.isCaptain && (
                      <span className="text-[13px] font-semibold text-[#007870]">
                        {lang === 'en' ? 'Team Captain' : '队长'}
                      </span>
                    )}
                  </div>
                  <div className="mt-1 text-[15px] font-medium text-[#041A28]/85">
                    {t(member.role)}
                  </div>
                  <p className="mt-1.5 text-[14px] leading-[1.68] text-[#4E5D68]">
                    {t(member.focus)}
                  </p>
                </div>

                <a
                  href={`mailto:${member.email}`}
                  className="group inline-flex shrink-0 items-center gap-1 text-[14px] font-medium text-[#041A28] transition-colors hover:text-[#007870]"
                >
                  <span>{member.email}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

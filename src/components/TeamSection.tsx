import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';

/**
 * TeamSection — Authentic Human Origin Story & Editorial Portrait Showcase
 * -----------------------------------------------------------------------------
 * Open, borderless portrait gallery on warm architectural off-white (#F6F3EB).
 * Strict roster order with Team Captain Liu Yuhan (#01) leading first.
 * Members without a portrait yet render seamlessly in a clean typographic row
 * below without fake avatars or placeholder boxes.
 */
export const TeamSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const { team } = siteConfig;

  const photographedMembers = team.members.filter((m) => Boolean(m.photo));
  const textOnlyMembers = team.members.filter((m) => !m.photo);

  return (
    <section
      id="team"
      data-nav-theme="light"
      className="border-t border-[#041A28]/10 bg-[#F6F3EB] py-20 text-[#041A28] md:py-32"
    >
      <div className="editorial-container">
        {/* Top Editorial Header: Title + Origin Story */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-14">
          <div className="lg:col-span-6">
            <h2
              className={`text-balance font-display font-semibold text-[#041A28] ${
                lang === 'en'
                  ? 'text-[clamp(1.95rem,3.3vw,3.1rem)] leading-[1.08] tracking-[-0.03em]'
                  : 'text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.18] tracking-[-0.015em]'
              }`}
            >
              {t(team.title)}
            </h2>
          </div>

          <div className="lg:col-span-6">
            <p className="text-[16px] leading-[1.75] text-[#4E5D68] md:text-[17px]">
              {t(team.originStory)}
            </p>
          </div>
        </div>

        {/* Open Portrait Gallery (Captain #01 First) */}
        {photographedMembers.length > 0 && (
          <div
            className={`mt-14 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:mt-20 md:grid-cols-3 md:gap-y-12 ${
              photographedMembers.length >= 5
                ? 'lg:grid-cols-5 lg:gap-x-5 xl:gap-x-6'
                : 'lg:grid-cols-4 lg:gap-x-7'
            }`}
          >
            {photographedMembers.map((member) => (
              <article key={member.id} className="group flex flex-col">
                <div className="overflow-hidden rounded-[20px] bg-[#EAE6DC] ring-1 ring-[#041A28]/[0.07] sm:rounded-[24px]">
                  <img
                    src={member.photo}
                    alt={
                      lang === 'en'
                        ? `${member.nameEn} — ${member.role.en}`
                        : `${member.nameZh} — ${member.role.zh}`
                    }
                    loading="lazy"
                    decoding="async"
                    className="aspect-square w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                </div>

                <div className="mt-4 flex flex-1 flex-col sm:mt-5">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <h3 className="font-display text-[17px] font-semibold leading-[1.3] text-[#041A28] sm:text-[19px] md:text-[20px]">
                      {lang === 'en'
                        ? `${member.nameEn} (${member.nameZh})`
                        : `${member.nameZh}（${member.nameEn}）`}
                    </h3>
                    {member.isCaptain && (
                      <span className="text-[12.5px] font-semibold text-[#007870] sm:text-[13px]">
                        {lang === 'en' ? 'Team Captain' : '队长'}
                      </span>
                    )}
                  </div>

                  <div className="mt-1 text-[13.5px] font-medium leading-[1.45] text-[#041A28]/88 sm:text-[14.5px]">
                    {t(member.role)}
                  </div>

                  <p className="mt-1.5 text-[13px] leading-[1.62] text-[#4E5D68] sm:text-[13.5px]">
                    {t(member.focus)}
                  </p>

                  <div className="mt-auto pt-3">
                    <a
                      href={`mailto:${member.email}`}
                      className="group/mail inline-flex max-w-full items-center gap-1 text-[12.5px] font-medium text-[#041A28]/80 transition-colors hover:text-[#007870] sm:text-[13.5px]"
                    >
                      <span className="truncate">{member.email}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover/mail:-translate-y-0.5 group-hover/mail:translate-x-0.5" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Remaining Roster Members Without Portrait Yet (Clean Open Editorial Row) */}
        {textOnlyMembers.length > 0 && (
          <div className="mt-12 divide-y divide-[#041A28]/12 border-t border-[#041A28]/12">
            {textOnlyMembers.map((member) => (
              <div
                key={member.id}
                className="flex flex-col justify-between gap-4 py-6 last:pb-0 sm:flex-row sm:items-baseline"
              >
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <h3 className="font-display text-[18px] font-semibold text-[#041A28] md:text-[20px]">
                      {lang === 'en'
                        ? `${member.nameEn} (${member.nameZh})`
                        : `${member.nameZh}（${member.nameEn}）`}
                    </h3>
                    <span className="text-[14px] font-medium text-[#041A28]/85 md:text-[15px]">
                      {t(member.role)}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[13.5px] leading-[1.65] text-[#4E5D68] md:text-[14px]">
                    {t(member.focus)}
                  </p>
                </div>

                <a
                  href={`mailto:${member.email}`}
                  className="group inline-flex shrink-0 items-center gap-1 text-[13.5px] font-medium text-[#041A28]/85 transition-colors hover:text-[#007870] md:text-[14px]"
                >
                  <span>{member.email}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

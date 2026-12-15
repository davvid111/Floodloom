import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { Reveal, SectionEyebrow } from './Reveal';

export const TeamSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const { team } = siteConfig;

  return (
    <section id="team" className="bg-paper py-28 text-navy lg:py-44">
      <div className="editorial-container space-y-20 lg:space-y-24">
        {/* Part 1: Brand Origin Story & Engineering Advisor Slot */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionEyebrow text={t(team.indexLabel)} />
              <h2
                className={`font-sans font-semibold text-navy ${
                  lang === 'en'
                    ? 'text-[clamp(2rem,3.3vw,3.1rem)] leading-[1.06] tracking-[-0.03em]'
                    : 'text-[clamp(1.8rem,2.8vw,2.65rem)] leading-[1.2] tracking-[-0.01em]'
                }`}
              >
                {t(team.title)}
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:pl-6">
            <Reveal delay={0.05}>
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-teal">
                {t(team.originTitle)}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-navy/85 md:text-base">
                {t(team.originStory)}
              </p>

              {/* External Engineering & Testing Advisor Configurable Slot */}
              <div className="mt-8 bg-paperMuted/70 p-5 hairline-border-light md:p-6">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-slateMuted">
                  {t(team.advisorSlot.label)}
                </div>
                <p className="mt-2 font-mono text-xs leading-relaxed text-navy">
                  {t(team.advisorSlot.value)}
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Part 2: Team Roster (Strict Locked Order: #1 Captain Liu Yuhan First) */}
        <Reveal delay={0.08}>
          <div>
            <div className="mb-4 flex items-center justify-between pb-3 hairline-b-light">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-navy">
                {lang === 'en'
                  ? 'FLOODLOOM CORE INNOVATION ROSTER (01 — 05)'
                  : 'FLOODLOOM 核心团队成员名录 (01 — 05)'}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-slateMuted">
                CONRAD CHALLENGE TEAM
              </span>
            </div>

            <div className="divide-y divide-navy/12 hairline-b-light">
              {team.members.map((member) => (
                <div
                  key={member.id}
                  className={`grid grid-cols-1 gap-4 py-7 transition-colors md:grid-cols-12 md:items-baseline ${
                    member.isCaptain ? 'bg-paperMuted/55 px-4 md:px-6' : 'px-1 md:px-2'
                  }`}
                >
                  {/* Order Index + Name */}
                  <div className="md:col-span-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono text-xs font-bold text-teal tabular-nums">
                        {member.order}
                      </span>
                      <h3 className="font-sans text-lg font-semibold text-navy">
                        {lang === 'en'
                          ? `${member.nameEn} (${member.nameZh})`
                          : `${member.nameZh} (${member.nameEn})`}
                      </h3>
                      {member.isCaptain && (
                        <span className="border border-teal bg-teal/10 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-teal">
                          {lang === 'en' ? 'CAPTAIN' : '队长'}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Role & Engineering Responsibility */}
                  <div className="md:col-span-5">
                    <div className="font-sans text-sm font-semibold text-navy">
                      {t(member.role)}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slateMuted md:text-[13px]">
                      {t(member.focus)}
                    </p>
                  </div>

                  {/* Direct Contact Email */}
                  <div className="md:col-span-3 md:text-right">
                    <a
                      href={`mailto:${member.email}`}
                      className="group inline-flex items-center gap-1.5 font-mono text-xs text-navy/85 underline decoration-navy/25 underline-offset-4 transition-colors hover:text-teal hover:decoration-teal"
                    >
                      <span>{member.email}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-teal transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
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

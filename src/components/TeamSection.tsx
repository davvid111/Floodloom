import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { Reveal, SectionEyebrow } from './Reveal';
import { TiltSurface } from './TiltSurface';

export const TeamSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const { team } = siteConfig;

  const captain = team.members[0];
  const otherMembers = team.members.slice(1);

  return (
    <section id="team" className="bg-paper py-24 text-navy lg:py-36">
      <div className="editorial-container space-y-16 lg:space-y-20">
        {/* Part 1: Brand Origin Story & Engineering Advisor Card */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionEyebrow text={t(team.indexLabel)} />
              <h2
                className={`font-sans font-semibold text-navy ${
                  lang === 'en'
                    ? 'text-[clamp(1.95rem,3.3vw,3.05rem)] leading-[1.06] tracking-[-0.03em]'
                    : 'text-[clamp(1.75rem,2.8vw,2.6rem)] leading-[1.2] tracking-[-0.01em]'
                }`}
              >
                {t(team.title)}
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.05}>
              <div className="plate-ivory rounded-[3px] p-6 md:p-8">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-teal">
                  {t(team.originTitle)}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-navy/85 md:text-base">
                  {t(team.originStory)}
                </p>

                <div className="mt-6 rounded-[2px] border-l-[3px] border-teal bg-navy/[0.04] p-4 md:p-5">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-slateMuted">
                    {t(team.advisorSlot.label)}
                  </div>
                  <p className="mt-1.5 font-mono text-xs leading-relaxed text-navy">
                    {t(team.advisorSlot.value)}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Part 2: Spatial Team Roster (Captain #1 Featured Deck + #02–#05 Dimensional Grid) */}
        <Reveal delay={0.08}>
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-navy/12 pb-3">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-navy">
                {lang === 'en'
                  ? 'FLOODLOOM CORE INNOVATION ROSTER (01 — 05)'
                  : 'FLOODLOOM 核心团队成员名录 (01 — 05)'}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-slateMuted">
                CONRAD CHALLENGE TEAM
              </span>
            </div>

            {/* #01 Team Captain Featured Elevated Deck */}
            <TiltSurface
              maxTilt={2.5}
              className="glass-marine-elevated rounded-[3px] p-6 text-paper md:p-8"
            >
              <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-center">
                <div className="md:col-span-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-sm font-bold text-[#7FE2D4] tabular-nums">
                      {captain.order}
                    </span>
                    <h3 className="font-sans text-xl font-semibold text-paper">
                      {lang === 'en'
                        ? `${captain.nameEn} (${captain.nameZh})`
                        : `${captain.nameZh} (${captain.nameEn})`}
                    </h3>
                    <span className="border border-[#0E9A8E] bg-[#0E9A8E]/20 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#7FE2D4]">
                      {lang === 'en' ? 'TEAM CAPTAIN' : '队长'}
                    </span>
                  </div>
                </div>

                <div className="md:col-span-5">
                  <div className="font-sans text-sm font-semibold text-paper">
                    {t(captain.role)}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-paper/75">
                    {t(captain.focus)}
                  </p>
                </div>

                <div className="md:col-span-3 md:text-right">
                  <a
                    href={`mailto:${captain.email}`}
                    className="group inline-flex items-center gap-1.5 font-mono text-xs text-[#7FE2D4] underline decoration-[#7FE2D4]/40 underline-offset-4 transition-colors hover:text-paper"
                  >
                    <span>{captain.email}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </div>
              </div>
            </TiltSurface>

            {/* #02–#05 Dimensional 2x2 Architectural Member Cards */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {otherMembers.map((member) => (
                <TiltSurface
                  key={member.id}
                  maxTilt={3}
                  className="plate-ivory flex flex-col justify-between rounded-[3px] p-6"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-xs font-bold text-teal tabular-nums">
                          {member.order}
                        </span>
                        <h3 className="font-sans text-lg font-semibold text-navy">
                          {lang === 'en'
                            ? `${member.nameEn} (${member.nameZh})`
                            : `${member.nameZh} (${member.nameEn})`}
                        </h3>
                      </div>
                    </div>
                    <div className="mt-2.5 font-sans text-sm font-semibold text-navy">
                      {t(member.role)}
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slateMuted md:text-[13px]">
                      {t(member.focus)}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-navy/10 pt-3.5">
                    <a
                      href={`mailto:${member.email}`}
                      className="group inline-flex items-center gap-1.5 font-mono text-xs text-navy/85 underline decoration-navy/25 underline-offset-4 transition-colors hover:text-teal hover:decoration-teal"
                    >
                      <span>{member.email}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-teal transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  </div>
                </TiltSurface>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

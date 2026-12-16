import React, { useState } from 'react';
import { Play } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { Reveal, SectionEyebrow } from './Reveal';

type VideoRouteKey = 'global' | 'china';

export const VideoSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const { video } = siteConfig;

  const [route, setRoute] = useState<VideoRouteKey>('global');
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [playerActivated, setPlayerActivated] = useState(false);

  const currentRoute = video.routes[route];
  const currentChapter = video.chapters[activeChapterIdx];
  const hasLiveEmbed = Boolean(currentRoute.embedUrl && currentRoute.embedUrl.trim().length > 0);

  const buildTimedEmbedUrl = () => {
    const base = currentRoute.embedUrl.trim();
    if (!base) return '';
    const sep = base.includes('?') ? '&' : '?';
    if (route === 'global') {
      return `${base}${sep}start=${currentChapter.seconds}&autoplay=1`;
    }
    return `${base}${sep}t=${currentChapter.seconds}&autoplay=1`;
  };

  return (
    <section
      id="video"
      className="storm-caustic-backdrop py-24 text-paper hairline-b-dark lg:py-36"
    >
      <div className="editorial-container space-y-12">
        {/* Header & Dual-Division Route Switch */}
        <Reveal>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <SectionEyebrow text={t(video.indexLabel)} dark />
              <h2
                className={`font-sans font-semibold text-paper ${
                  lang === 'en'
                    ? 'text-[clamp(1.95rem,3.4vw,3.1rem)] leading-[1.06] tracking-[-0.03em]'
                    : 'text-[clamp(1.75rem,2.8vw,2.65rem)] leading-[1.18] tracking-[-0.01em]'
                }`}
              >
                {t(video.title)}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-paper/72 md:text-[15px]">
                {t(video.subtitle)}
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Innovation Video Division Route"
              className="inline-flex flex-col overflow-hidden rounded-[2px] border border-paper/20 bg-navy/70 sm:flex-row"
            >
              {(['global', 'china'] as VideoRouteKey[]).map((key) => {
                const isSelected = route === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      setRoute(key);
                      setPlayerActivated(false);
                    }}
                    className={`px-4 py-3 text-left font-mono text-xs uppercase tracking-[0.1em] transition-colors ${
                      isSelected
                        ? 'bg-teal font-semibold text-paper'
                        : 'text-paper/75 hover:text-paper'
                    } ${key === 'china' ? 'border-t border-paper/15 sm:border-l sm:border-t-0' : ''}`}
                  >
                    {t(video.routes[key].label)}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Elevated Cinema-Studio 16:9 Container */}
        <Reveal delay={0.06}>
          <div className="glass-marine-elevated overflow-hidden rounded-[3px]">
            <div className="relative aspect-video w-full overflow-hidden bg-[#05131E]">
              {hasLiveEmbed && playerActivated ? (
                <iframe
                  key={`${route}-${currentChapter.seconds}`}
                  src={buildTimedEmbedUrl()}
                  title="Floodloom Conrad Challenge Innovation Video"
                  className="h-full w-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <>
                  <img
                    src={video.posterImage}
                    alt="Floodloom Innovation Video Storm Preview Frame"
                    className="h-full w-full object-cover opacity-50"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(5,19,30,0.48) 0%, rgba(8,30,46,0.72) 60%, rgba(5,19,30,0.95) 100%)',
                    }}
                  />

                  <div className="absolute inset-x-0 top-0 flex flex-wrap items-center justify-between gap-2 p-4 font-mono text-[11px] uppercase tracking-[0.14em] text-paper/80 md:p-7">
                    <span>FLOODLOOM // 04:50 INNOVATION FILM</span>
                    <span className="text-[#7FE2D4]">{t(currentRoute.label)}</span>
                  </div>

                  <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                    <button
                      type="button"
                      onClick={() => setPlayerActivated(true)}
                      className="btn-architectural-primary"
                    >
                      <Play className="relative z-10 h-4 w-4 fill-current" />
                      <span className="relative z-10">
                        {hasLiveEmbed
                          ? lang === 'en'
                            ? `Play from ${currentChapter.time}`
                            : `从 ${currentChapter.time} 开始播放`
                          : lang === 'en'
                            ? `Preview Chapter ${currentChapter.time}`
                            : `预览章节 ${currentChapter.time}`}
                      </span>
                    </button>

                    <div className="mt-5 max-w-lg">
                      <div className="font-mono text-xs font-semibold text-[#7FE2D4] tabular-nums">
                        [{currentChapter.time} / 04:50] — {t(currentChapter.title)}
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-paper/78 md:text-sm">
                        {t(currentChapter.detail)}
                      </p>
                      {playerActivated && !hasLiveEmbed && (
                        <p className="mt-3 inline-block border border-[#0E9A8E]/50 bg-navy/90 px-3 py-1.5 font-mono text-[11px] text-paper/90">
                          {t(currentRoute.statusNote)}
                        </p>
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* 4m50s Interactive Chapter Deck */}
            <div className="grid grid-cols-1 divide-y divide-paper/15 border-t border-paper/15 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
              {video.chapters.map((chapter, idx) => {
                const isCurrent = idx === activeChapterIdx;
                return (
                  <button
                    key={chapter.time}
                    type="button"
                    onClick={() => {
                      setActiveChapterIdx(idx);
                      if (hasLiveEmbed) setPlayerActivated(true);
                    }}
                    className={`p-5 text-left transition-colors md:p-6 ${
                      isCurrent
                        ? 'bg-[#0E9A8E]/15 text-paper shadow-[inset_0_2px_0_#0E9A8E]'
                        : 'bg-navy/70 text-paper/70 hover:bg-paper/5 hover:text-paper'
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-xs tabular-nums">
                      <span className={isCurrent ? 'font-bold text-[#7FE2D4]' : 'text-paper/55'}>
                        {chapter.time}
                      </span>
                      <span className="text-[10px] uppercase tracking-[0.12em] text-paper/45">
                        CH.0{idx + 1}
                      </span>
                    </div>
                    <div className="mt-2 font-sans text-sm font-semibold text-paper">
                      {t(chapter.title)}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-paper/65">
                      {t(chapter.detail)}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Pause, Play, RotateCcw } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';

/**
 * ElNinoSection — Full-Bleed GOES-16 Satellite Storm Chapter
 * -----------------------------------------------------------------------------
 * - Lazy-loads `/media/Florence-3000x2000.mp4` ONLY when approaching viewport
 *   (never fetched during initial homepage load).
 * - Uses `/media/Florence-3000x2000.webp` high-res still before load & on reduced-motion.
 * - Plays forward ONCE when entering viewport, holds crisp on the final frame,
 *   offers explicit Replay / Pause controls, and pauses cleanly if scrolled away.
 * - Desktop: 92svh full-bleed satellite canvas; typography strictly in LEFT 30-34%
 *   over deep Atlantic ocean blue, keeping the swirling white cloud bands & eye untouched.
 * - Mobile: Full-width 3:2 landscape satellite banner on top (preserving the entire spiral)
 *   paired with clean typography directly below on deep #041A28 ocean ground.
 */
export const ElNinoSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const { climate } = siteConfig;

  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [inView, setInView] = useState(false);
  const [hasPlayedOnce, setHasPlayedOnce] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isEnded, setIsEnded] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Pre-load satellite master video only as user approaches the climate section
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const loadObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoadVideo(true);
          loadObserver.disconnect();
        }
      },
      { rootMargin: '420px 0px' }
    );
    loadObserver.observe(el);

    const viewObserver = new IntersectionObserver(
      (entries) => {
        setInView(entries[0]?.isIntersecting ?? false);
      },
      { threshold: 0.25 }
    );
    viewObserver.observe(el);

    return () => {
      loadObserver.disconnect();
      viewObserver.disconnect();
    };
  }, [reducedMotion]);

  // Play forward ONCE on first viewport arrival; pause cleanly when leaving viewport
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !shouldLoadVideo || reducedMotion) return;

    if (inView && !hasPlayedOnce && !isEnded) {
      const p = vid.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          setHasPlayedOnce(true);
          setIsPlaying(true);
        }).catch(() => setIsPlaying(false));
      }
    } else if (!inView && !vid.paused) {
      vid.pause();
      setIsPlaying(false);
    }
  }, [inView, shouldLoadVideo, hasPlayedOnce, isEnded, reducedMotion]);

  const handleReplayOrToggle = () => {
    const vid = videoRef.current;
    if (!vid || reducedMotion) return;
    if (!shouldLoadVideo) setShouldLoadVideo(true);

    if (isEnded || vid.currentTime >= (vid.duration || 5.5) - 0.15) {
      vid.currentTime = 0;
      setIsEnded(false);
      vid.play().then(() => setIsPlaying(true)).catch(() => {});
    } else if (vid.paused) {
      vid.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const renderHeadline = () => {
    if (lang === 'zh') {
      return (
        <>
          厄尔尼诺，
          <br />
          正在改变降雨格局。
        </>
      );
    }
    return (
      <>
        El Niño is
        <br />
        reshaping rainfall.
      </>
    );
  };

  return (
    <section
      id="climate"
      ref={sectionRef}
      data-nav-theme="dark"
      className="relative w-full bg-[#041A28] text-white"
    >
      {/* DESKTOP FULL-BLEED CINEMA STAGE (md+) + MOBILE LANDSCAPE BANNER (below md) */}
      <div className="relative md:flex md:min-h-[92svh] md:items-center">
        {/* Media Container: Landscape 3:2 Banner on Mobile, Edge-to-Edge Full-Bleed on Desktop */}
        <div className="relative aspect-[3/2] w-full overflow-hidden bg-[#041A28] md:absolute md:inset-0 md:aspect-auto">
          <img
            src={climate.posterSrc}
            alt={t(climate.caption)}
            loading="lazy"
            className="h-full w-full object-cover object-[64%_50%]"
          />

          {shouldLoadVideo && !reducedMotion && (
            <video
              ref={videoRef}
              src={climate.videoSrc}
              poster={climate.posterSrc}
              muted
              playsInline
              preload="auto"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onEnded={() => {
                setIsPlaying(false);
                setIsEnded(true);
              }}
              className="absolute inset-0 h-full w-full object-cover object-[64%_50%]"
            />
          )}

          {/* Subtle Left-Edge Legibility Veil ONLY on Desktop — Never Touches Spiral or Eye */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden md:block"
            style={{
              background:
                'linear-gradient(90deg, rgba(4, 26, 40, 0.82) 0%, rgba(4, 26, 40, 0.56) 28%, rgba(4, 26, 40, 0.14) 46%, rgba(4, 26, 40, 0) 60%)',
            }}
          />

          {/* Subtle Bottom Caption Scrim Only at Very Bottom Edge on Desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-28 md:block"
            style={{
              background: 'linear-gradient(180deg, transparent 0%, rgba(4, 26, 40, 0.65) 100%)',
            }}
          />

          {/* Quiet Playback / Replay Control */}
          {!reducedMotion && (
            <button
              type="button"
              onClick={handleReplayOrToggle}
              aria-label={isPlaying ? t(climate.pauseLabel) : t(climate.replayLabel)}
              className="absolute bottom-4 right-4 z-20 inline-flex min-h-[40px] items-center gap-2 rounded-[12px] bg-[#041A28]/75 px-3.5 py-2 text-[13px] font-medium text-white/95 backdrop-blur-md transition-colors hover:bg-[#041A28]/90 md:bottom-7 md:right-10"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  <span>{t(climate.pauseLabel)}</span>
                </>
              ) : isEnded ? (
                <>
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>{t(climate.replayLabel)}</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>{t(climate.replayLabel)}</span>
                </>
              )}
            </button>
          )}
        </div>

        {/* Editorial Copy: Strictly Left 30-34% on Desktop; Natural Flow Below Banner on Mobile */}
        <div className="editorial-container relative z-10 py-10 md:py-24">
          <div className="max-w-xl md:w-[34%] md:min-w-[340px] md:max-w-[440px]">
            <h2
              className={`font-display font-semibold text-white ${
                lang === 'en'
                  ? 'text-[clamp(2rem,3.6vw,3.45rem)] leading-[1.06] tracking-[-0.03em]'
                  : 'text-[clamp(1.85rem,3.2vw,3.15rem)] leading-[1.16] tracking-[-0.02em]'
              }`}
            >
              {renderHeadline()}
            </h2>

            <p className="mt-5 text-[16px] leading-[1.7] text-[#E3ECEF] md:text-[17px]">
              {t(climate.body)}
            </p>

            {/* Real Expandable Research & Benchmark Disclosure */}
            <div className="mt-7">
              <button
                type="button"
                onClick={() => setDetailsOpen((prev) => !prev)}
                aria-expanded={detailsOpen}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[12px] bg-[#9BD9C9] px-5 py-2.5 text-[14px] font-semibold text-[#041A28] transition-colors hover:bg-[#86CFBD]"
              >
                <span>{detailsOpen ? t(climate.learnMoreClose) : t(climate.learnMoreOpen)}</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-300 ${
                    detailsOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>

            {/* Scientific Caption (Visible Inline on Mobile; Docked Cleanly Bottom-Left on Desktop) */}
            <p className="mt-6 text-[13px] leading-relaxed text-[#B9C8CD] md:hidden">
              {t(climate.caption)}
            </p>
          </div>
        </div>

        {/* Desktop Scientific Caption Bottom-Left */}
        <p className="pointer-events-none absolute bottom-7 left-12 z-10 hidden max-w-xl text-[13px] leading-relaxed text-[#B9C8CD] md:block">
          {t(climate.caption)}
        </p>
      </div>

      {/* Expandable Evidence Tray (MEM 2025, USACE Sandbag Benchmark & Urban Warning Window) */}
      {detailsOpen && (
        <div className="border-t border-white/10 bg-[#0B2635] py-12 md:py-16">
          <div className="editorial-container">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
              {climate.benchmarks.map((item, idx) => (
                <div key={idx} className="space-y-2.5">
                  <div className="font-mono text-[28px] font-semibold tracking-tight text-[#9BD9C9] tabular-nums md:text-[32px]">
                    {t(item.figure)}
                  </div>
                  <h3 className="font-display text-[17px] font-semibold text-white">
                    {t(item.title)}
                  </h3>
                  <p className="text-[14px] leading-[1.68] text-[#B9C8CD]">
                    {t(item.detail)}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-8 border-t border-white/10 pt-5 text-[13px] leading-relaxed text-[#B9C8CD]">
              {t(climate.detailsNote)}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

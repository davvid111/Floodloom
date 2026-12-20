import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowDown, ArrowRight, Pause, Play } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { TextileRollCanvas } from './TextileRollCanvas';

/**
 * HeroUnrollStage
 * -----------------------------------------------------------------------------
 * 1. Opening Viewport (0%): Full-bleed Overflow-4K.mp4 (3840x2160) master footage
 *    with Overflow-4K.webp instant poster. Zero filters, zero artificial rain/particles.
 *    - Desktop: Flood surges violently on LEFT -> headline sits cleanly on RIGHT over calm
 *      overcast water in crisp #041A28 (zero dark stain obscuring the water).
 *    - Mobile portrait: object-position: 21% center keeps the left overflow centered in view,
 *      with clean white copy anchored low over a localized bottom contrast veil.
 * 2. Scroll-Driven Unrolling Blanket (0% -> 100% over shared 220svh sticky stage):
 *    - Driven 1:1 by Framer Motion scrollYProgress + TextileRollCanvas procedural renderer.
 *    - Zero scroll-locking, zero forced snapping, instant pause on stop, exact reverse roll.
 * 3. Unrolled Product Reveal (100%):
 *    - Quiet, spacious warm-white #F6F3EB studio showcase where the grid-free, box-free
 *      R12 model (/images/r12-studio-clean.png) owns ~65-72% of the viewport with one
 *      headline, one sentence, and one clear primary action.
 */
export const HeroUnrollStage: React.FC = () => {
  const { lang, t } = useLanguage();
  const { hero } = siteConfig;

  const stageRef = useRef<HTMLElement | null>(null);
  const stickyRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [isMobile, setIsMobile] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(max-width: 767px)').matches;
  });

  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [viewport, setViewport] = useState<{ w: number; h: number }>(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1440,
    h: typeof window !== 'undefined' ? window.innerHeight : 900,
  }));

  const [userPaused, setUserPaused] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [coveredByBlanket, setCoveredByBlanket] = useState(false);

  useEffect(() => {
    const mqMobile = window.matchMedia('(max-width: 767px)');
    const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMobileChange = () => setIsMobile(mqMobile.matches);
    const onReduceChange = () => setReducedMotion(mqReduce.matches);
    mqMobile.addEventListener('change', onMobileChange);
    mqReduce.addEventListener('change', onReduceChange);
    return () => {
      mqMobile.removeEventListener('change', onMobileChange);
      mqReduce.removeEventListener('change', onReduceChange);
    };
  }, []);

  useEffect(() => {
    const updateSize = () => {
      const el = stickyRef.current;
      setViewport({
        w: el?.clientWidth || window.innerWidth || 1440,
        h: el?.clientHeight || window.innerHeight || 900,
      });
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    if (stickyRef.current) ro.observe(stickyRef.current);
    window.addEventListener('resize', updateSize);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateSize);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end end'],
  });

  // Pause hero flood video once blanket completely covers viewport (>= 99%)
  useEffect(() => {
    if (reducedMotion) return;
    return scrollYProgress.on('change', (p) => {
      setCoveredByBlanket(p >= 0.99);
    });
  }, [scrollYProgress, reducedMotion]);

  // Also pause hero video when entire #hero section scrolls out of viewport (reduced-motion or below stage)
  const [stageInView, setStageInView] = useState(true);
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        setStageInView(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.01 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Video playback lifecycle: autoplay muted inline, pause when covered / out-of-view / hidden / user-paused
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    const syncPlayback = () => {
      const shouldPlay =
        !reducedMotion &&
        !userPaused &&
        !coveredByBlanket &&
        stageInView &&
        !document.hidden;

      if (shouldPlay) {
        const promise = vid.play();
        if (promise && typeof promise.catch === 'function') {
          promise
            .then(() => setVideoPlaying(true))
            .catch(() => setVideoPlaying(false));
        }
      } else {
        vid.pause();
        setVideoPlaying(false);
      }
    };

    syncPlayback();
    document.addEventListener('visibilitychange', syncPlayback);
    return () => document.removeEventListener('visibilitychange', syncPlayback);
  }, [reducedMotion, userPaused, coveredByBlanket, stageInView]);

  const startDia = isMobile ? 60 : 94;
  const endDia = Math.round(startDia / 3.1);
  const navClearance = isMobile ? 64 : 76;

  // Vertical position of the descending flexible roll edge
  const seamY = useTransform(
    scrollYProgress,
    [0, 0.08, 0.5, 0.9, 1],
    [
      -startDia - 16,
      navClearance + 12,
      viewport.h * 0.47,
      viewport.h * 0.87,
      viewport.h + 24,
    ]
  );

  // Archimedes shrinking roll diameter (~1/3 by 100%)
  const rollDiameter = useTransform(scrollYProgress, (p) => {
    const remaining = Math.max(0.08, 1 - p * 0.9);
    return endDia + (startDia - endDia) * Math.sqrt(remaining);
  });

  // Unrolled #F6F3EB page clip-path peels tangentially out of the top of the roll
  const unrolledBottomClip = useTransform([seamY, rollDiameter], (values: number[]) => {
    const y = values[0];
    const d = values[1];
    const peelLine = Math.max(0, y + d * 0.22);
    const clipFromBottom = Math.max(0, viewport.h - peelLine);
    return `${clipFromBottom.toFixed(2)}px`;
  });
  const blanketClipPath = useMotionTemplate`inset(0px 0px ${unrolledBottomClip} 0px)`;

  // Opening flood headline fades cleanly before the roll reaches it
  const heroCopyOpacity = useTransform(scrollYProgress, [0, 0.14, 0.26], [1, 0.45, 0]);
  const heroCopyY = useTransform(scrollYProgress, [0, 0.26], [0, -20]);
  const videoControlOpacity = useTransform(scrollYProgress, [0, 0.82, 0.92], [1, 1, 0]);

  const handleScrollToUnroll = () => {
    const stage = stageRef.current;
    if (!stage) return;
    if (reducedMotion) {
      document.getElementById('floodloom-intro')?.scrollIntoView({ behavior: 'auto' });
      return;
    }
    const targetTop = stage.offsetTop + stage.offsetHeight - viewport.h;
    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  };

  const renderHeroQuestion = () => {
    if (lang === 'zh') {
      return (
        <>
          洪水来了，
          <br />
          怎么守住门口？
        </>
      );
    }
    return (
      <>
        How do you keep
        <br />
        floodwater out?
      </>
    );
  };

  const renderUnrolledHeadline = () => {
    if (lang === 'zh') {
      return <>一张遇水升起的防洪毯。</>;
    }
    return (
      <>
        A flood barrier
        <br />
        that rises with water.
      </>
    );
  };

  // Unrolled Product Reveal — spacious studio showcase, 65-72% product visual focus, zero card boxes
  const UnrolledProductReveal = (
    <div
      id="floodloom-intro"
      data-nav-theme="light"
      className="blanket-surface relative flex min-h-[100svh] w-full items-center pt-20 pb-10 text-[#041A28] md:pt-24 md:pb-12"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left 5 cols (Desktop): Quiet editorial thesis + single primary CTA */}
          <div className="order-2 lg:order-1 lg:col-span-5">
            <h2
              className={`font-display font-semibold text-[#041A28] ${
                lang === 'en'
                  ? 'text-[clamp(2rem,3.8vw,3.55rem)] leading-[1.06] tracking-[-0.03em]'
                  : 'text-[clamp(1.85rem,3.4vw,3.2rem)] leading-[1.16] tracking-[-0.015em]'
              }`}
            >
              {renderUnrolledHeadline()}
            </h2>

            <p className="mt-4 max-w-md text-[16px] leading-[1.68] text-[#4E5D68] md:mt-5 md:text-[18px]">
              {t(hero.unrolled.lead)}
            </p>

            <div className="mt-7 md:mt-9">
              <a
                href="#product"
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-[14px] bg-[#9BD9C9] px-6 py-3 text-[15px] font-semibold text-[#041A28] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#88D0BE] active:translate-y-0"
              >
                <span>{t(hero.unrolled.cta)}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right 7 cols (Desktop) / Top hero object (Mobile): Clean Grid-Free R12 Studio Assembly */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <div className="relative mx-auto flex w-full max-w-[820px] items-center justify-center">
              <img
                src="/images/r12-studio-clean.png"
                alt={t(hero.unrolled.productAlt)}
                className="h-auto max-h-[42svh] w-full object-contain lg:max-h-[68svh]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // REDUCED MOTION MODE: Static 4K WebP poster + natural vertical scroll
  if (reducedMotion) {
    return (
      <section id="hero" data-nav-theme="hero-light" className="relative bg-[#F6F3EB]">
        <div className="relative flex min-h-[92svh] w-full flex-col justify-end overflow-hidden md:justify-center">
          <img
            src={hero.posterSrc}
            alt={
              lang === 'en'
                ? 'River floodwater overflowing across a coastal walkway'
                : '真实洪水漫溢冲刷岸边护栏现场首帧'
            }
            className="absolute inset-0 h-full w-full object-cover object-[21%_center] md:object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 md:hidden"
            style={{
              background:
                'linear-gradient(180deg, rgba(4,26,40,0.34) 0%, transparent 24%, transparent 56%, rgba(4,26,40,0.72) 84%, rgba(4,26,40,0.88) 100%)',
            }}
          />
          <div className="editorial-container relative z-10 pb-12 pt-28 md:py-24">
            <div className="max-w-lg md:ml-auto md:w-[44%] md:max-w-[540px]">
              <h1
                className={`font-display font-bold text-white md:text-[#041A28] ${
                  lang === 'en'
                    ? 'text-[clamp(2.5rem,4.7vw,4.75rem)] leading-[1.04] tracking-[-0.03em]'
                    : 'text-[clamp(2.35rem,4.5vw,4.6rem)] leading-[1.13] tracking-[-0.02em]'
                }`}
              >
                {renderHeroQuestion()}
              </h1>
              <p className="mt-4 max-w-md text-[16px] font-medium leading-[1.6] text-white/95 md:mt-5 md:text-[19px] md:text-[#041A28]/85">
                {t(hero.introLine)}
              </p>
              <button
                type="button"
                onClick={handleScrollToUnroll}
                className="mt-8 inline-flex min-h-[48px] items-center gap-3 text-[15px] font-semibold text-white md:rounded-[14px] md:bg-[#F6F3EB]/85 md:px-5 md:py-3 md:text-[16px] md:text-[#041A28]"
              >
                <ArrowDown className="h-4 w-4 shrink-0" />
                <span>{t(hero.scrollCue)}</span>
              </button>
            </div>
          </div>
        </div>
        {UnrolledProductReveal}
      </section>
    );
  }

  return (
    <section
      id="hero"
      ref={stageRef}
      data-nav-theme="hero-light"
      className="relative h-[220svh] w-full bg-[#041A28]"
    >
      {/* Shared Sticky Stage: 4K Floodwater Beneath + Procedural Flexible Roll & Warm-White Blanket Above */}
      <div
        ref={stickyRef}
        className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#041A28]"
      >
        {/* LAYER 1: Unaltered Overflow-4K.mp4 Master + Overflow-4K.webp Instant Poster */}
        <div className="absolute inset-0 z-0">
          <img
            src={hero.posterSrc}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-[21%_center] md:object-center"
          />
          <video
            ref={videoRef}
            src={hero.videoSrc}
            poster={hero.posterSrc}
            muted
            playsInline
            autoPlay
            loop
            preload="auto"
            onPlay={() => setVideoPlaying(true)}
            onPause={() => setVideoPlaying(false)}
            className="relative z-[1] h-full w-full object-cover object-[21%_center] md:object-center"
          />

          {/* Localized Legibility Support ONLY Around Text (Zero Full-Screen Tint or Flood Dimming) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[2] md:hidden"
            style={{
              background:
                'linear-gradient(180deg, rgba(4,26,40,0.42) 0%, rgba(4,26,40,0) 20%, rgba(4,26,40,0) 56%, rgba(4,26,40,0.68) 82%, rgba(4,26,40,0.86) 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[2] hidden md:block"
            style={{
              background:
                'radial-gradient(ellipse 48% 58% at 79% 46%, rgba(240, 242, 241, 0.72) 0%, rgba(240, 242, 241, 0.36) 52%, transparent 86%)',
            }}
          />
        </div>

        {/* LAYER 2: Opening Headline + Product Intro + High-Clarity Scroll Cue */}
        <motion.div
          style={{ opacity: heroCopyOpacity, y: heroCopyY }}
          className="relative z-10 flex h-full w-full flex-col justify-end pb-14 pt-24 md:justify-center md:pb-0 md:pt-0"
        >
          <div className="editorial-container">
            <div className="max-w-md md:ml-auto md:w-[43%] md:max-w-[540px] md:-translate-y-6">
              <h1
                className={`font-display font-bold text-white drop-shadow-[0_2px_18px_rgba(4,26,40,0.45)] md:text-[#041A28] md:drop-shadow-none ${
                  lang === 'en'
                    ? 'text-[clamp(2.55rem,4.7vw,4.75rem)] leading-[1.04] tracking-[-0.03em]'
                    : 'text-[clamp(2.4rem,4.55vw,4.65rem)] leading-[1.13] tracking-[-0.02em]'
                }`}
              >
                {renderHeroQuestion()}
              </h1>

              <p className="mt-4 max-w-md text-[16px] font-medium leading-[1.6] text-white/95 drop-shadow-[0_1px_12px_rgba(4,26,40,0.55)] md:mt-5 md:text-[19px] md:text-[#041A28]/85 md:drop-shadow-none">
                {t(hero.introLine)}
              </p>

              {/* Single Cohesive High-Clarity Scroll Cue (Leading Arrow + Label) */}
              <button
                type="button"
                onClick={handleScrollToUnroll}
                className="group mt-7 inline-flex min-h-[48px] items-center gap-3 text-[15px] font-semibold text-white transition-all duration-200 hover:text-[#9BD9C9] md:mt-8 md:rounded-[14px] md:bg-[#F6F3EB]/90 md:px-5 md:py-3 md:text-[16px] md:text-[#041A28] md:shadow-[0_10px_28px_-10px_rgba(4,26,40,0.28)] md:hover:bg-[#F6F3EB] md:hover:text-[#007870]"
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#9BD9C9] text-[#041A28] transition-transform duration-200 group-hover:translate-y-0.5 md:h-7 md:w-7 md:bg-[#041A28] md:text-[#9BD9C9]">
                  <ArrowDown className="h-4 w-4 stroke-[2.3] md:h-3.5 md:w-3.5" />
                </span>
                <span>{t(hero.scrollCue)}</span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Quiet Accessible Video Pause / Play Control */}
        <motion.button
          type="button"
          style={{ opacity: videoControlOpacity }}
          onClick={() => setUserPaused((prev) => !prev)}
          aria-label={
            userPaused || !videoPlaying
              ? t(hero.videoControl.play)
              : t(hero.videoControl.pause)
          }
          title={
            userPaused || !videoPlaying
              ? t(hero.videoControl.play)
              : t(hero.videoControl.pause)
          }
          className="absolute bottom-5 right-5 z-[15] inline-flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#041A28]/70 text-white backdrop-blur-md transition-colors hover:bg-[#041A28]/90 md:bottom-8 md:right-10"
        >
          {userPaused || !videoPlaying ? (
            <Play className="h-4 w-4 fill-current" />
          ) : (
            <Pause className="h-4 w-4" />
          )}
        </motion.button>

        {/* LAYER 3: Unrolled Warm-White `#F6F3EB` Studio Page Clipped Synchronously to Roll Edge */}
        <motion.div
          style={{ clipPath: blanketClipPath }}
          className="absolute inset-0 z-20 will-change-[clip-path]"
        >
          {UnrolledProductReveal}
        </motion.div>

        {/* LAYER 4: Procedural Flexible Textile Roll Renderer */}
        <TextileRollCanvas
          scrollYProgress={scrollYProgress}
          seamY={seamY}
          rollDiameter={rollDiameter}
          viewportW={viewport.w}
          viewportH={viewport.h}
          isMobile={isMobile}
        />
      </div>
    </section>
  );
};

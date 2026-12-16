import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

/**
 * Live 60fps HTML5 Canvas Diagonal Rainstorm + Water-Surface Ripple Engine
 * Creates authentic impending-flood storm tension with zero external assets.
 */
export const StormRainCanvas: React.FC<{ intensity?: 'high' | 'subtle' }> = ({
  intensity = 'high',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    let width = 0;
    let height = 0;

    interface Drop {
      x: number;
      y: number;
      len: number;
      speed: number;
      alpha: number;
    }

    interface Ripple {
      x: number;
      y: number;
      r: number;
      maxR: number;
      alpha: number;
    }

    const dropCount = intensity === 'high' ? 115 : 48;
    const drops: Drop[] = [];
    const ripples: Ripple[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (drops.length === 0) {
        for (let i = 0; i < dropCount; i++) {
          drops.push({
            x: Math.random() * (width + 200),
            y: Math.random() * height,
            len: 14 + Math.random() * 26,
            speed: 9 + Math.random() * 11,
            alpha: (intensity === 'high' ? 0.14 : 0.08) + Math.random() * 0.22,
          });
        }
      }
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Slanted monsoon rain streaks
      ctx.lineWidth = 1;
      for (let i = 0; i < drops.length; i++) {
        const d = drops[i];
        d.x -= d.speed * 0.22;
        d.y += d.speed;

        if (d.y > height + 30 || d.x < -40) {
          // Spawn occasional water-impact ripple near bottom waterline
          if (intensity === 'high' && ripples.length < 18 && Math.random() < 0.22) {
            ripples.push({
              x: Math.random() * width,
              y: height * (0.72 + Math.random() * 0.25),
              r: 2,
              maxR: 26 + Math.random() * 34,
              alpha: 0.28,
            });
          }
          d.x = Math.random() * (width + 220);
          d.y = -20 - Math.random() * 120;
        }

        ctx.strokeStyle = `rgba(215, 236, 240, ${d.alpha})`;
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - d.len * 0.22, d.y + d.len);
        ctx.stroke();
      }

      // Elliptical stormwater surface impact ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 0.65;
        rp.alpha *= 0.965;
        if (rp.r >= rp.maxR || rp.alpha < 0.015) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(14, 154, 142, ${rp.alpha})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(rp.x, rp.y, rp.r, rp.r * 0.26, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [intensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
    />
  );
};

/**
 * Scroll-Linked Hydrological Waterline Gauge
 * Visually shows rising flood depth (0.0 cm -> 51.4 cm) along the right edge on desktop.
 */
export const WaterLevelRail: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });
  const fillHeight = useTransform(smoothProgress, [0, 1], ['6%', '100%']);
  const [depthCm, setDepthCm] = useState('0.0');

  useEffect(() => {
    return smoothProgress.on('change', (v) => {
      setDepthCm((v * 51.4).toFixed(1));
    });
  }, [smoothProgress]);

  return (
    <aside
      aria-hidden="true"
      className="pointer-events-none fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-2 xl:flex"
    >
      <div className="glass-marine rounded-[2px] px-2 py-1 font-mono text-[9px] font-semibold tracking-[0.12em] text-paper/80 tabular-nums">
        {depthCm}cm
      </div>
      <div className="relative h-40 w-[5px] overflow-hidden bg-navy/60 ring-1 ring-paper/20">
        {/* 50 cm Crest Reference Tick */}
        <span className="absolute inset-x-0 top-[3%] z-10 h-[2px] bg-paper/75" />
        <motion.div
          className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-teal via-[#0E9A8E] to-[#7BE3D5]"
          style={{ height: fillHeight }}
        />
      </div>
      <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-paper/55 [writing-mode:vertical-rl]">
        SURGE
      </span>
    </aside>
  );
};

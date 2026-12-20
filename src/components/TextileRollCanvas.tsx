import React, { useEffect, useRef } from 'react';
import type { MotionValue } from 'framer-motion';

interface TextileRollCanvasProps {
  scrollYProgress: MotionValue<number>;
  seamY: MotionValue<number>;
  rollDiameter: MotionValue<number>;
  viewportW: number;
  viewportH: number;
  isMobile: boolean;
}

/**
 * Real-Time Procedural Flexible Textile Roll Renderer
 * -----------------------------------------------------------------------------
 * Renders the horizontal unrolling edge of the Floodloom blanket directly on an
 * HTML5 Canvas synchronized 1:1 with Framer Motion's scroll progress (zero React
 * re-renders per frame).
 *
 * Physical cues implemented:
 * - Organic flexible-cloth horizontal drape/catenary (not a rigid pipe)
 * - Fine matte coated-canvas twill micro-grain (zero graph-paper grid)
 * - True cylindrical foreshortening along vertical normal angle phi in [-pi/2, pi/2]
 * - Archimedes unroll kinematics: angular rotation rate accelerates as radius shrinks
 * - Signature deep-teal (#007870) structural hem binding & fine stitch rotating over curve
 * - Soft daylight diffuse highlight, cloth core shadow, warm silt-water underside bounce,
 *   top peel-off crease, and variable-height contact shadow cast onto live floodwater
 */
export const TextileRollCanvas: React.FC<TextileRollCanvasProps> = ({
  scrollYProgress,
  seamY,
  rollDiameter,
  viewportW,
  viewportH,
  isMobile,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const grainRef = useRef<HTMLCanvasElement | null>(null);

  // Build subtle matte woven twill micro-grain tile once (low contrast, organic textile feel)
  useEffect(() => {
    const tile = document.createElement('canvas');
    tile.width = 64;
    tile.height = 64;
    const tctx = tile.getContext('2d');
    if (!tctx) return;

    tctx.fillStyle = '#F6F3EB';
    tctx.fillRect(0, 0, 64, 64);

    // Subtle matte twill diagonal fiber weave + warm canvas micro tonal variance
    for (let y = 0; y < 64; y++) {
      for (let x = 0; x < 64; x++) {
        const twill = ((x + y) % 4 === 0 ? 1 : 0) - ((x - y + 64) % 4 === 0 ? 0.5 : 0);
        const hash = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
        const micro = (hash - Math.floor(hash) - 0.5) * 9;
        const delta = Math.round(twill * 7.5 + micro);
        const r = Math.min(255, Math.max(0, 245 + delta));
        const g = Math.min(255, Math.max(0, 240 + delta));
        const b = Math.min(255, Math.max(0, 230 + delta));
        tctx.fillStyle = `rgb(${r},${g},${b})`;
        tctx.fillRect(x, y, 1, 1);
      }
    }
    grainRef.current = tile;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(viewportW * dpr));
    canvas.height = Math.max(1, Math.round(viewportH * dpr));

    let rafId = 0;

    const renderRoll = () => {
      rafId = 0;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const p = scrollYProgress.get();
      const yTop = seamY.get();
      const dia = rollDiameter.get();

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, viewportW, viewportH);

      // Completely hidden when above top edge or scrolled off bottom
      if (p <= 0.001 || p >= 0.999 || yTop + dia < -40 || yTop > viewportH + 40) {
        ctx.restore();
        return;
      }

      const radius = dia * 0.5;
      const startDia = isMobile ? 60 : 94;
      const diaRatio = Math.max(0.28, Math.min(1, dia / startDia));

      // Gentle organic flexible-textile drape wave across viewport width
      const drapeAmp = (isMobile ? 1.4 : 2.3) * diaRatio;
      const phaseShift = p * 5.2;
      const sampleCount = isMobile ? 28 : 48;
      const dx = viewportW / sampleCount;

      const topPoints: Array<[number, number]> = [];
      const botPoints: Array<[number, number]> = [];

      for (let i = 0; i <= sampleCount; i++) {
        const x = i * dx;
        const u = i / sampleCount; // 0..1 across width
        // Subtle catenary center sag + slow travelling cloth undulation
        const catenary = Math.sin(u * Math.PI) * drapeAmp;
        const clothRipple =
          Math.sin(u * Math.PI * 3.0 + phaseShift) * (drapeAmp * 0.28) +
          Math.cos(u * Math.PI * 5.0 - phaseShift * 0.7) * (drapeAmp * 0.14);
        // Soft natural roll-end squeeze at extreme edges
        const edgePinch = (1 - Math.pow(Math.sin(u * Math.PI), 0.14)) * (dia * 0.045);

        const ty = yTop + catenary * 0.45 + clothRipple * 0.4 + edgePinch * 0.5;
        const by = yTop + dia + catenary + clothRipple - edgePinch * 0.5;
        topPoints.push([x, ty]);
        botPoints.push([x, by]);
      }

      // 1. VARIABLE CONTACT SHADOW CAST DIRECTLY ONTO LIVE FLOODWATER BELOW
      const shadowDepth = (isMobile ? 18 : 30) * (0.48 + 0.52 * diaRatio);
      const shadowFade =
        p < 0.04 ? p / 0.04 : p > 0.92 ? Math.max(0, (1 - p) / 0.08) : 1;

      if (shadowFade > 0.01) {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(botPoints[0][0], botPoints[0][1] - 4);
        for (let i = 1; i <= sampleCount; i++) {
          ctx.lineTo(botPoints[i][0], botPoints[i][1] - 4);
        }
        for (let i = sampleCount; i >= 0; i--) {
          ctx.lineTo(botPoints[i][0], botPoints[i][1] + shadowDepth);
        }
        ctx.closePath();

        const shadowGrad = ctx.createLinearGradient(
          0,
          yTop + dia - 4,
          0,
          yTop + dia + shadowDepth
        );
        shadowGrad.addColorStop(0, `rgba(4, 26, 40, ${(0.52 * shadowFade).toFixed(3)})`);
        shadowGrad.addColorStop(0.32, `rgba(4, 26, 40, ${(0.24 * shadowFade).toFixed(3)})`);
        shadowGrad.addColorStop(0.7, `rgba(4, 26, 40, ${(0.07 * shadowFade).toFixed(3)})`);
        shadowGrad.addColorStop(1, 'rgba(4, 26, 40, 0)');
        ctx.fillStyle = shadowGrad;
        ctx.fill();
        ctx.restore();
      }

      // 2. CLIP TO ORGANIC FLEXIBLE FABRIC ROLL SILHOUETTE
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(topPoints[0][0], topPoints[0][1]);
      for (let i = 1; i <= sampleCount; i++) {
        ctx.lineTo(topPoints[i][0], topPoints[i][1]);
      }
      for (let i = sampleCount; i >= 0; i--) {
        ctx.lineTo(botPoints[i][0], botPoints[i][1]);
      }
      ctx.closePath();
      ctx.clip();

      // Base warm coated-canvas fill
      ctx.fillStyle = '#F3EFE5';
      ctx.fillRect(0, yTop - 6, viewportW, dia + 14);

      // 3. ARCHIMEDEAN KINEMATICS: CUMULATIVE ROLL ROTATION ACCELERATES AS RADIUS SHRINKS
      // Since R(p) ~ sqrt(1 - 0.90p), integral of ds/R(p) scales with (1 - sqrt(1 - 0.90p)).
      const remaining = Math.max(0.08, 1 - p * 0.9);
      const totalRotations = (isMobile ? 4.4 : 4.8) * (1 - Math.sqrt(remaining)) / (1 - Math.sqrt(0.1));
      const thetaRad = totalRotations * Math.PI * 2;

      // Draw rotating matte twill weave tile shifted by cumulative arc-length along barrel
      if (grainRef.current) {
        const pat = ctx.createPattern(grainRef.current, 'repeat');
        if (pat) {
          ctx.save();
          const weaveScrollPx = (thetaRad * radius * 0.85) % 64;
          ctx.translate(0, yTop + weaveScrollPx);
          ctx.globalAlpha = 0.88;
          ctx.fillStyle = pat;
          ctx.fillRect(0, -128, viewportW, dia + 256);
          ctx.restore();
        }
      }

      // 4. ROTATING STRUCTURAL FEATURES ON CYLINDER SURFACE (FORESHORTENED BY cos/sin)
      // Draw subtle horizontal cloth folds & signature Floodloom deep-teal (#007870) binding tape
      // Two seams per circumference (180 deg apart) so material motion is unmistakable at every angle
      const featureOffsets = [
        { angleOffset: 0.45, type: 'teal-binding' as const },
        { angleOffset: Math.PI + 0.45, type: 'weft-fold' as const },
        { angleOffset: Math.PI * 0.5 + 0.45, type: 'subtle-rib' as const },
        { angleOffset: Math.PI * 1.5 + 0.45, type: 'subtle-rib' as const },
      ];

      for (const feat of featureOffsets) {
        // Normalize angle onto front visible hemisphere [-pi/2, +pi/2]
        let a = (thetaRad + feat.angleOffset) % (Math.PI * 2);
        if (a > Math.PI) a -= Math.PI * 2;
        if (a < -Math.PI * 0.48 || a > Math.PI * 0.48) continue;

        const yNorm = 0.5 + 0.5 * Math.sin(a); // 0..1 across barrel vertical face
        const cosFacing = Math.cos(a); // foreshortening & light visibility factor (0 at edges, 1 at front)

        ctx.save();
        ctx.beginPath();
        for (let i = 0; i <= sampleCount; i++) {
          const x = topPoints[i][0];
          const y = topPoints[i][1] + (botPoints[i][1] - topPoints[i][1]) * yNorm;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        if (feat.type === 'teal-binding') {
          // Signature Floodloom deep-teal structural woven edge tape + fine double-needle stitch
          const bandH = Math.max(1.2, (isMobile ? 4.2 : 5.4) * cosFacing * (0.55 + 0.45 * diaRatio));
          ctx.strokeStyle = `rgba(0, 120, 112, ${(0.22 + 0.58 * cosFacing).toFixed(3)})`;
          ctx.lineWidth = bandH;
          ctx.stroke();

          // Fine crisp running stitch along center of teal tape
          ctx.setLineDash([7, 5]);
          ctx.strokeStyle = `rgba(246, 243, 235, ${(0.2 + 0.55 * cosFacing).toFixed(3)})`;
          ctx.lineWidth = Math.max(0.7, 1.15 * cosFacing);
          ctx.stroke();
          ctx.setLineDash([]);
        } else if (feat.type === 'weft-fold') {
          // Subtle coated-fabric lap seam
          ctx.strokeStyle = `rgba(4, 26, 40, ${(0.06 + 0.14 * cosFacing).toFixed(3)})`;
          ctx.lineWidth = Math.max(0.8, 1.8 * cosFacing);
          ctx.stroke();
        } else {
          // Ultra-soft cloth creasing rib
          ctx.strokeStyle = `rgba(164, 123, 86, ${(0.04 + 0.08 * cosFacing).toFixed(3)})`;
          ctx.lineWidth = Math.max(0.6, 1.2 * cosFacing);
          ctx.stroke();
        }
        ctx.restore();
      }

      // 5. TRUE CYLINDRICAL DAYLIGHT SHADING (WARM CANVAS TONE) + WARM SILT-WATER UNDERSIDE BOUNCE
      const shadeGrad = ctx.createLinearGradient(0, yTop, 0, yTop + dia);
      // Soft peel-off crease where flat warm-white blanket enters roll
      shadeGrad.addColorStop(0.0, 'rgba(58, 49, 39, 0.14)');
      shadeGrad.addColorStop(0.09, 'rgba(255, 253, 247, 0.18)');
      // Broad soft overcast diffuse highlight on upper-front cloth curve
      shadeGrad.addColorStop(0.26, 'rgba(255, 253, 248, 0.42)');
      shadeGrad.addColorStop(0.46, 'rgba(244, 239, 228, 0.05)');
      // Natural warm matte textile core shadow turning away from sky light
      shadeGrad.addColorStop(0.70, 'rgba(66, 56, 46, 0.24)');
      shadeGrad.addColorStop(0.86, 'rgba(52, 44, 37, 0.42)');
      // Subtle warm brown bounce light reflected from rushing floodwater below
      shadeGrad.addColorStop(0.95, 'rgba(138, 108, 82, 0.36)');
      shadeGrad.addColorStop(1.0, 'rgba(38, 34, 30, 0.44)');

      ctx.fillStyle = shadeGrad;
      ctx.fillRect(0, yTop - 6, viewportW, dia + 14);

      // Gentle lateral roll-end depth shading at left & right viewport margins
      const edgeGrad = ctx.createLinearGradient(0, 0, viewportW, 0);
      edgeGrad.addColorStop(0, 'rgba(4, 26, 40, 0.16)');
      edgeGrad.addColorStop(0.045, 'rgba(4, 26, 40, 0)');
      edgeGrad.addColorStop(0.955, 'rgba(4, 26, 40, 0)');
      edgeGrad.addColorStop(1, 'rgba(4, 26, 40, 0.16)');
      ctx.fillStyle = edgeGrad;
      ctx.fillRect(0, yTop - 6, viewportW, dia + 14);

      ctx.restore(); // end clip
      ctx.restore();
    };

    const scheduleDraw = () => {
      if (!rafId) rafId = window.requestAnimationFrame(renderRoll);
    };

    const unsubP = scrollYProgress.on('change', scheduleDraw);
    const unsubY = seamY.on('change', scheduleDraw);
    const unsubD = rollDiameter.on('change', scheduleDraw);
    renderRoll();

    return () => {
      unsubP();
      unsubY();
      unsubD();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [scrollYProgress, seamY, rollDiameter, viewportW, viewportH, isMobile]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-30 h-full w-full"
    />
  );
};

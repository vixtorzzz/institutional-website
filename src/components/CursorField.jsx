import { useEffect, useRef } from "react";

/* Fundo: pontos que reagem ao cursor em telas grandes e ondulam em telas pequenas */

export default function CursorField({ dark, reduceMotion }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const GAP = 30;
    const R = 170;
    const WAVE_COUNT = 4;
    const smallScreen = window.matchMedia("(max-width: 900px)");
    const P = dark
      ? { bg: "#0B1715", rgb: "108,140,255", dot: "rgba(232,240,237,.14)" }
      : { bg: "#EFF3F1", rgb: "34,80,232", dot: "rgba(16,35,31,.16)" };
    let w, h, raf, isSmallScreen;
    let lastFrame = 0;
    let waves = [];
    const m = { x: -999, y: -999, tx: -999, ty: -999 };

    // Mobile: cria vários pontos de onda independentes.
    const createWaves = (now) =>
      Array.from({ length: WAVE_COUNT }, () => {
        const x = Math.random() * w;
        const y = Math.random() * h;
        return {
          x,
          y,
          fromX: x,
          fromY: y,
          targetX: Math.random() * w,
          targetY: Math.random() * h,
          start: now,
          duration: 5000 + Math.random() * 5000,
          phase: Math.random() * Math.PI * 2,
          strength: 0.65,
        };
      });

    const updateWaves = (now) => {
      waves.forEach((wave) => {
        let progress = (now - wave.start) / wave.duration;
        if (progress >= 1) {
          wave.fromX = wave.targetX;
          wave.fromY = wave.targetY;
          wave.targetX = Math.random() * w;
          wave.targetY = Math.random() * h;
          wave.start = now;
          wave.duration = 5000 + Math.random() * 5000;
          wave.phase = Math.random() * Math.PI * 2;
          progress = 0;
        }

        const eased = progress * (2 - progress);
        wave.x = wave.fromX + (wave.targetX - wave.fromX) * eased;
        wave.y = wave.fromY + (wave.targetY - wave.fromY) * eased;
        wave.strength = 0.45 + (0.4 * (1 + Math.sin(now / 1000 + wave.phase))) / 2;
      });
    };

    const resize = () => {
      const d = window.devicePixelRatio || 1;
      w = window.innerWidth;
      h = window.innerHeight;
      const nextSmallScreen = smallScreen.matches;
      // Alterna entre ondas no mobile e reação ao cursor no desktop.
      if (nextSmallScreen !== isSmallScreen) {
        isSmallScreen = nextSmallScreen;
        if (isSmallScreen) {
          removeEventListener("pointermove", move);
          waves = createWaves(performance.now());
        } else {
          waves = [];
          if (!reduceMotion()) addEventListener("pointermove", move);
        }
      } else if (isSmallScreen) {
        waves.forEach((wave) => {
          wave.x = Math.min(wave.x, w);
          wave.y = Math.min(wave.y, h);
          wave.fromX = Math.min(wave.fromX, w);
          wave.fromY = Math.min(wave.fromY, h);
          wave.targetX = Math.min(wave.targetX, w);
          wave.targetY = Math.min(wave.targetY, h);
        });
      }

      canvas.width = w * d;
      canvas.height = h * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
      draw();
    };

    const draw = () => {
      ctx.fillStyle = P.bg;
      ctx.fillRect(0, 0, w, h);
      // Desktop usa o cursor; mobile usa os pontos de onda ativos.
      const sources = isSmallScreen
        ? waves
        : m.x >= 0
          ? [{ x: m.x, y: m.y, strength: 1 }]
          : [];

      sources.forEach(({ x, y, strength }) => {
        const glow = ctx.createRadialGradient(x, y, 0, x, y, 320);
        glow.addColorStop(0, `rgba(${P.rgb},${0.15 * strength})`);
        glow.addColorStop(1, `rgba(${P.rgb},0)`);
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, w, h);
      });

      for (let x = GAP / 2; x < w; x += GAP)
        for (let y = GAP / 2; y < h; y += GAP) {
          let offsetX = 0;
          let offsetY = 0;
          let highlight = 0;

          sources.forEach((source) => {
            const dx = x - source.x;
            const dy = y - source.y;
            const distance = Math.hypot(dx, dy);
            const force = Math.max(0, 1 - distance / R) * source.strength;
            const push = force * force * 14;
            offsetX += (dx / (distance || 1)) * push;
            offsetY += (dy / (distance || 1)) * push;
            highlight = Math.max(highlight, force);
          });

          ctx.fillStyle =
            highlight > 0.02
              ? `rgba(${P.rgb},${0.3 + highlight * 0.6})`
              : P.dot;
          ctx.beginPath();
          ctx.arc(
            x + offsetX,
            y + offsetY,
            1.3 + highlight * 3.4,
            0,
            Math.PI * 2,
          );
          ctx.fill();
        }
    };

    const loop = (now) => {
      if (now - lastFrame >= 1000 / 30) {
        if (isSmallScreen) {
          updateWaves(now);
        } else {
          m.x += (m.tx - m.x) * 0.12;
          m.y += (m.ty - m.y) * 0.12;
        }
        draw();
        lastFrame = now;
      }
      raf = requestAnimationFrame(loop);
    };

    const move = (e) => {
      // Desktop: acompanha o movimento do mouse.
      m.tx = e.clientX;
      m.ty = e.clientY;
      if (m.x < 0) {
        m.x = m.tx;
        m.y = m.ty;
      }
    };

    isSmallScreen = smallScreen.matches;
    resize();
    addEventListener("resize", resize);

    if (!reduceMotion()) {
      if (isSmallScreen) waves = createWaves(performance.now());
      else addEventListener("pointermove", move);
      raf = requestAnimationFrame(loop);
    }
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", resize);
      removeEventListener("pointermove", move);
    };
  }, [dark, reduceMotion]);
  return (
    <canvas
      ref={ref}
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
      aria-hidden="true"
    />
  );
}

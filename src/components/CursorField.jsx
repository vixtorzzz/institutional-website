import { useEffect, useRef } from "react";

/* Fundo: grade de pontos que reage ao cursor + brilho que o acompanha */

export default function CursorField({ dark, reduceMotion }) {
  const ref = useRef(null);

  useEffect(() => {
    const c = ref.current,
      ctx = c.getContext("2d");
    const GAP = 30,
      R = 170;
    const P = dark
      ? { bg: "#0B1715", rgb: "108,140,255", dot: "rgba(232,240,237,.14)" }
      : { bg: "#EFF3F1", rgb: "34,80,232", dot: "rgba(16,35,31,.16)" };
    let w, h, raf;
    const m = { x: -999, y: -999, tx: -999, ty: -999 };

    const resize = () => {
      const d = window.devicePixelRatio || 1;
      w = innerWidth;
      h = innerHeight;
      c.width = w * d;
      c.height = h * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
      draw();
    };

    const draw = () => {
      ctx.fillStyle = P.bg;
      ctx.fillRect(0, 0, w, h);
      const g = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, 320);
      g.addColorStop(0, `rgba(${P.rgb},.15)`);
      g.addColorStop(1, `rgba(${P.rgb},0)`);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      for (let x = GAP / 2; x < w; x += GAP)
        for (let y = GAP / 2; y < h; y += GAP) {
          const dx = x - m.x,
            dy = y - m.y,
            d = Math.hypot(dx, dy),
            f = Math.max(0, 1 - d / R);
          const push = f * f * 14;
          ctx.fillStyle = f > 0.02 ? `rgba(${P.rgb},${0.3 + f * 0.6})` : P.dot;
          ctx.beginPath();
          ctx.arc(
            x + (dx / (d || 1)) * push,
            y + (dy / (d || 1)) * push,
            1.3 + f * 3.4,
            0,
            7,
          );
          ctx.fill();
        }
    };

    const loop = () => {
      m.x += (m.tx - m.x) * 0.12;
      m.y += (m.ty - m.y) * 0.12;
      draw();
      raf = requestAnimationFrame(loop);
    };

    const move = (e) => {
      m.tx = e.clientX;
      m.ty = e.clientY;
      if (m.x < 0) {
        m.x = m.tx;
        m.y = m.ty;
      }
    };

    resize();

    addEventListener("resize", resize);

    if (!reduceMotion()) {
      addEventListener("pointermove", move);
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

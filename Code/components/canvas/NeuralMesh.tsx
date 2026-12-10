"use client";

import { useEffect, useRef } from "react";

/* ─────────────────────────────────────────────────────────────────────────────
   NeuralMesh — a quiet network of agents for the AI card: nodes drift on slow
   Lissajous paths, nearby nodes link up, and bright signals hop along the links
   like messages between agents. Pauses off-screen; static under reduced motion.
   ───────────────────────────────────────────────────────────────────────────── */

const COLORS = ["#FFC23D", "#17A2B8", "#F26B4F", "#FFFDF8"];

export default function NeuralMesh({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0;
    let H = 0;
    let raf = 0;
    let visible = false;

    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const nodes = Array.from({ length: 30 }, () => ({
      x: rnd(),
      y: rnd(),
      ax: 0.02 + rnd() * 0.05,
      ay: 0.02 + rnd() * 0.05,
      fx: 0.1 + rnd() * 0.25,
      fy: 0.1 + rnd() * 0.25,
      ph: rnd() * Math.PI * 2,
      r: 1.4 + rnd() * 2.2,
      c: COLORS[Math.floor(rnd() * 3)],
    }));
    const pos = nodes.map(() => ({ x: 0, y: 0 }));
    const signals: { a: number; b: number; t: number; v: number; c: string }[] = [];

    const measure = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(devicePixelRatio || 1, 2);
      W = r.width;
      H = r.height;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time: number) => {
      const t = time / 1000;
      ctx.clearRect(0, 0, W, H);
      const link = Math.max(W, H) * 0.2;
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        pos[i].x = (n.x + Math.sin(t * n.fx + n.ph) * n.ax) * W;
        pos[i].y = (n.y + Math.cos(t * n.fy + n.ph) * n.ay) * H;
      }
      ctx.lineWidth = 1;
      const edges: [number, number][] = [];
      for (let i = 0; i < nodes.length; i++)
        for (let j = i + 1; j < nodes.length; j++) {
          const d = Math.hypot(pos[i].x - pos[j].x, pos[i].y - pos[j].y);
          if (d < link) {
            edges.push([i, j]);
            ctx.strokeStyle = `rgba(255,253,248,${(1 - d / link) * 0.22})`;
            ctx.beginPath();
            ctx.moveTo(pos[i].x, pos[i].y);
            ctx.lineTo(pos[j].x, pos[j].y);
            ctx.stroke();
          }
        }
      // signals hop along links
      if (!reduce && edges.length && signals.length < 9 && Math.random() < 0.08) {
        const [a, b] = edges[Math.floor(Math.random() * edges.length)];
        signals.push({ a, b, t: 0, v: 0.6 + Math.random() * 0.8, c: COLORS[Math.floor(Math.random() * 3)] });
      }
      ctx.globalCompositeOperation = "lighter";
      for (let k = signals.length - 1; k >= 0; k--) {
        const s = signals[k];
        s.t += s.v / 60;
        if (s.t >= 1) {
          signals.splice(k, 1);
          continue;
        }
        const x = pos[s.a].x + (pos[s.b].x - pos[s.a].x) * s.t;
        const y = pos[s.a].y + (pos[s.b].y - pos[s.a].y) * s.t;
        const g = ctx.createRadialGradient(x, y, 0, x, y, 10);
        g.addColorStop(0, s.c);
        g.addColorStop(1, "transparent");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, 10, 0, Math.PI * 2);
        ctx.fill();
      }
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const pulse = reduce ? 1 : 0.75 + 0.25 * Math.sin(t * 2 + n.ph);
        ctx.fillStyle = n.c;
        ctx.globalAlpha = 0.85 * pulse;
        ctx.beginPath();
        ctx.arc(pos[i].x, pos[i].y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    };

    const loop = (time: number) => {
      raf = requestAnimationFrame(loop);
      if (visible) draw(time);
    };

    measure();
    draw(0);
    const ro = new ResizeObserver(() => {
      measure();
      draw(performance.now());
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    if (!reduce) raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none ${className}`} />;
}

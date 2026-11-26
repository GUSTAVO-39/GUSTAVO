"use client";

import { useEffect, useRef } from "react";

type Star = { x: number; y: number; r: number; depth: number; base: number; speed: number; phase: number; hue: string };
type Meteor = { x: number; y: number; vx: number; vy: number; life: number };

const HUES = ["238,242,255", "238,242,255", "238,242,255", "147,197,253", "196,181,253", "129,140,248"];

/**
 * A fixed, full-page starfield: three depths of twinkling stars that drift with
 * the mouse and scroll (parallax), plus an occasional shooting star.
 */
export default function Galaxy() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, dpr = 1, raf = 0;
    let stars: Star[] = [];
    const meteors: Meteor[] = [];
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    let nextMeteor = performance.now() + 2500;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      canvas!.style.width = `${w}px`;
      canvas!.style.height = `${h}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(420, Math.floor((w * h) / 3200));
      stars = Array.from({ length: count }, () => {
        const depth = Math.random() < 0.6 ? 1 : Math.random() < 0.7 ? 2 : 3;
        return {
          x: Math.random() * w,
          y: Math.random() * h * 3,
          r: depth === 3 ? 1.3 + Math.random() * 0.9 : depth === 2 ? 0.8 + Math.random() * 0.6 : 0.4 + Math.random() * 0.5,
          depth,
          base: 0.25 + Math.random() * 0.6,
          speed: 0.5 + Math.random() * 1.6,
          phase: Math.random() * Math.PI * 2,
          hue: HUES[Math.floor(Math.random() * HUES.length)],
        };
      });
    }

    function onMove(e: PointerEvent) {
      mouse.tx = (e.clientX / w - 0.5) * 2;
      mouse.ty = (e.clientY / h - 0.5) * 2;
    }

    function draw(t: number) {
      ctx!.clearRect(0, 0, w, h);
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;
      const scroll = window.scrollY;

      for (const s of stars) {
        const px = s.x - mouse.x * s.depth * 10;
        let py = (s.y - scroll * s.depth * 0.08 - mouse.y * s.depth * 10) % (h * 3);
        if (py < 0) py += h * 3;
        if (py > h + 4) continue;
        const twinkle = reduce ? 1 : 0.6 + 0.4 * Math.sin(t * 0.001 * s.speed + s.phase);
        const a = s.base * twinkle;
        ctx!.beginPath();
        ctx!.arc(px, py, s.r, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(${s.hue},${a})`;
        if (s.depth === 3) {
          ctx!.shadowBlur = 8;
          ctx!.shadowColor = `rgba(${s.hue},0.9)`;
        }
        ctx!.fill();
        ctx!.shadowBlur = 0;
      }

      if (!reduce) {
        if (t > nextMeteor) {
          const fromLeft = Math.random() < 0.5;
          meteors.push({
            x: fromLeft ? Math.random() * w * 0.5 : w * 0.5 + Math.random() * w * 0.5,
            y: Math.random() * h * 0.4,
            vx: fromLeft ? 7 : -7,
            vy: 3.2,
            life: 1,
          });
          nextMeteor = t + 3500 + Math.random() * 5000;
        }
        for (let i = meteors.length - 1; i >= 0; i--) {
          const m = meteors[i];
          m.x += m.vx;
          m.y += m.vy;
          m.life -= 0.012;
          const g = ctx!.createLinearGradient(m.x, m.y, m.x - m.vx * 16, m.y - m.vy * 16);
          g.addColorStop(0, `rgba(238,242,255,${m.life})`);
          g.addColorStop(0.3, `rgba(167,139,250,${m.life * 0.6})`);
          g.addColorStop(1, "rgba(99,102,241,0)");
          ctx!.strokeStyle = g;
          ctx!.lineWidth = 1.6;
          ctx!.beginPath();
          ctx!.moveTo(m.x, m.y);
          ctx!.lineTo(m.x - m.vx * 16, m.y - m.vy * 16);
          ctx!.stroke();
          if (m.life <= 0 || m.x < -200 || m.x > w + 200 || m.y > h + 200) meteors.splice(i, 1);
        }
      }
      raf = requestAnimationFrame(draw);
    }

    function onVisibility() {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(draw);
    }

    resize();
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Nebula clouds */}
      <div className="nebula absolute -left-40 top-[-10%] h-[55vmax] w-[55vmax] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.22),transparent_62%)]" />
      <div className="nebula nebula-slow absolute -right-48 top-[25%] h-[60vmax] w-[60vmax] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.2),transparent_62%)]" />
      <div className="nebula absolute bottom-[-25%] left-[20%] h-[50vmax] w-[50vmax] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.18),transparent_62%)]" />
      <canvas ref={canvasRef} className="absolute inset-0" />
    </div>
  );
}

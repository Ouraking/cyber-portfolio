"use client";

import { useEffect, useRef } from "react";

const GRID = 64;
const BEAMS = 6;
/** Same value as --brand in globals.css; a canvas needs it as a literal. */
const BRAND = "0 115 230";
const WHITE = "255 255 255";

/**
 * Hero backdrop: a faint grid with beams converging on one point, and a pulse
 * travelling along each. The loop runs only while the hero is on screen and
 * the tab is visible. Under reduced motion it draws a single still frame.
 */
export function HeroBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let frame = 0;
    let inView = true;

    const line = (x1: number, y1: number, x2: number, y2: number) => {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      ctx.strokeStyle = `rgb(${WHITE} / 0.045)`;
      ctx.lineWidth = 1;
      for (let x = 0.5; x < width; x += GRID) line(x, 0, x, height);
      for (let y = 0.5; y < height; y += GRID) line(0, y, width, y);

      const originX = width * 0.82;
      const originY = height * 0.28;
      const length = Math.max(width, height) * 0.75;
      for (let i = 0; i < BEAMS; i++) {
        const isBrand = i % 2 === 0;
        const color = isBrand ? BRAND : WHITE;
        const angle = (i / BEAMS) * Math.PI * 1.1 + 1.8;
        const endX = originX + Math.cos(angle) * length;
        const endY = originY + Math.sin(angle) * length;

        const gradient = ctx.createLinearGradient(originX, originY, endX, endY);
        gradient.addColorStop(0, `rgb(${color} / ${isBrand ? 0.5 : 0.14})`);
        gradient.addColorStop(1, `rgb(${color} / 0)`);
        ctx.strokeStyle = gradient;
        line(originX, originY, endX, endY);

        // Pulses fade as they travel, so they never compete with the copy.
        const progress = (time * 0.00005 + i * 0.19) % 1;
        ctx.fillStyle = `rgb(${color} / ${(0.8 * (1 - progress)).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(
          originX + (endX - originX) * progress,
          originY + (endY - originY) * progress,
          2.2,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }
    };

    const loop = (time: number) => {
      draw(time);
      frame = requestAnimationFrame(loop);
    };

    /** Start or stop the loop to match "on screen and tab visible". */
    const sync = () => {
      const shouldRun = !still && inView && !document.hidden;
      if (shouldRun && !frame) {
        frame = requestAnimationFrame(loop);
      } else if (!shouldRun && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    };

    const resize = () => {
      const rect = host.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(0);
    };

    const intersection = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    const resizeObserver = new ResizeObserver(resize);

    resize();
    intersection.observe(host);
    resizeObserver.observe(host);
    document.addEventListener("visibilitychange", sync);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      intersection.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 print:hidden"
    >
      <div className="absolute -top-24 right-0 h-[420px] w-full max-w-[620px] rounded-full bg-brand/20 blur-[120px]" />
      <canvas ref={canvasRef} className="absolute inset-0 size-full opacity-70" />
    </div>
  );
}

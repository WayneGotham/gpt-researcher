'use client';

import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  radius: number;
  opacity: number;
  twinkleSpeed: number;
  twinkleOffset: number;
}

const STAR_COUNT = 150;

function generateStars(width: number, height: number): Star[] {
  return Array.from({ length: STAR_COUNT }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    // Quadratic bias toward smaller stars — most are faint and tiny
    radius: 0.3 + Math.pow(Math.random(), 2) * 1.5,
    // Mix of dim and bright stars
    opacity: 0.2 + Math.random() * 0.65,
    // Full twinkle cycle every ~4–12 seconds at 60fps
    twinkleSpeed: 0.002 + Math.random() * 0.008,
    twinkleOffset: Math.random() * Math.PI * 2,
  }));
}

export default function StarfieldBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<Star[]>([]);
  const rafRef = useRef<number>(0);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.scale(dpr, dpr);
      starsRef.current = generateStars(w, h);
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      const frame = frameRef.current++;
      const w = window.innerWidth;
      const h = window.innerHeight;

      ctx.fillStyle = '#050403';
      ctx.fillRect(0, 0, w, h);

      for (const star of starsRef.current) {
        const twinkle = Math.sin(frame * star.twinkleSpeed + star.twinkleOffset);
        const alpha = Math.max(0, Math.min(1, star.opacity + twinkle * 0.2));

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);

        // Bright stars get a warm gold-white tint; dim stars are cooler blue-white
        const warm = star.opacity > 0.65;
        ctx.fillStyle = warm
          ? `rgba(255, 245, 220, ${alpha})`
          : `rgba(220, 225, 255, ${alpha})`;
        ctx.fill();
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
}

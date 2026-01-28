'use client';

import { useEffect, useRef } from 'react';

export default function GlobeDots() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  let verticalOffset = 0;


  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener('resize', resize);

    const DOT_COUNT = 195;
    const RADIUS = Math.min(canvas.width, canvas.height) * 0.29;

    const dots = Array.from({ length: DOT_COUNT }, () => {
      const phi = Math.acos(2 * Math.random() - 1);
      const theta = Math.random() * Math.PI * 2;

      return {
        x: Math.sin(phi) * Math.cos(theta),
        y: Math.cos(phi),
        z: Math.sin(phi) * Math.sin(theta),
        opacity: 0.4 + Math.random() * 0.35,
      };
    });

    let rotation = 0;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.save();
      ctx.translate(canvas.width / 2, canvas.height / 2 + verticalOffset);


      rotation += 0.0075;// very slow

      dots.forEach(dot => {
        const cos = Math.cos(rotation);
        const sin = Math.sin(rotation);

        const x = dot.x * cos - dot.z * sin;
        const z = dot.x * sin + dot.z * cos;

        const scale = 0.65 + z * 0.45;

        const alpha = dot.opacity * scale;

// Glow layer
ctx.beginPath();
ctx.fillStyle = `rgba(231, 215, 163, ${alpha * 0.35})`;
ctx.arc(x * RADIUS, dot.y * RADIUS, 2.8, 0, Math.PI * 2);
ctx.fill();

// Core dot
ctx.beginPath();
ctx.fillStyle = `rgba(231, 215, 163, ${alpha})`;
ctx.arc(x * RADIUS, dot.y * RADIUS, 1.4, 0, Math.PI * 2);
ctx.fill();

      });

      ctx.restore();
      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      style={{ opacity: 0.70 }}
    />
  );
}

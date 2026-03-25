import { useEffect, useRef } from 'react';
import gsap from 'gsap';

type Props = {
  variant?: 'hero' | 'subtle';
};

export default function WaveformBackground({ variant = 'subtle' }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const phase = { v: 0 };
    const particles: { x: number; y: number; vx: number; vy: number; r: number; o: number }[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Create floating particles for hero variant
    if (variant === 'hero') {
      for (let i = 0; i < 40; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.2,
          r: Math.random() * 2.5 + 0.5,
          o: Math.random() * 0.15 + 0.05,
        });
      }
    }

    gsap.to(phase, {
      v: Math.PI * 2,
      duration: 8,
      repeat: -1,
      ease: 'none',
    });

    const isDark = () => document.documentElement.classList.contains('dark');

    const draw = () => {
      const { width: w, height: h } = canvas;
      ctx.clearRect(0, 0, w, h);
      const dark = isDark();

      const drawWave = (yOffset: number, amplitude: number, freq: number, color: string, lineW: number) => {
        ctx.beginPath();
        ctx.strokeStyle = color;
        ctx.lineWidth = lineW;
        for (let x = 0; x <= w; x += 2) {
          const y = yOffset + Math.sin(x * freq + phase.v) * amplitude
            + Math.sin(x * freq * 0.5 + phase.v * 1.3) * (amplitude * 0.4);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      };

      if (variant === 'hero') {
        // Richer waves for hero
        drawWave(h * 0.3, 30, 0.003, dark ? 'rgba(243,229,171,0.08)' : 'rgba(243,229,171,0.12)', 1.5);
        drawWave(h * 0.5, 20, 0.002, dark ? 'rgba(139,92,246,0.06)' : 'rgba(143,131,149,0.06)', 1);
        drawWave(h * 0.7, 25, 0.004, dark ? 'rgba(244,63,94,0.05)' : 'rgba(243,229,171,0.08)', 1.2);

        // Floating particles
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = w;
          if (p.x > w) p.x = 0;
          if (p.y < 0) p.y = h;
          if (p.y > h) p.y = 0;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = dark
            ? `rgba(243,229,171,${p.o})`
            : `rgba(143,131,149,${p.o})`;
          ctx.fill();
        }

        // Connections between close particles
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 120) {
              ctx.beginPath();
              ctx.moveTo(particles[i].x, particles[i].y);
              ctx.lineTo(particles[j].x, particles[j].y);
              const alpha = (1 - dist / 120) * 0.06;
              ctx.strokeStyle = dark
                ? `rgba(243,229,171,${alpha})`
                : `rgba(143,131,149,${alpha})`;
              ctx.lineWidth = 0.5;
              ctx.stroke();
            }
          }
        }
      } else {
        // Subtle waves for login/other pages
        drawWave(h * 0.4, 15, 0.002, dark ? 'rgba(243,229,171,0.04)' : 'rgba(243,229,171,0.08)', 1);
        drawWave(h * 0.6, 10, 0.003, dark ? 'rgba(143,131,149,0.03)' : 'rgba(143,131,149,0.04)', 0.8);
      }

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      gsap.killTweensOf(phase);
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      aria-hidden="true"
    />
  );
}

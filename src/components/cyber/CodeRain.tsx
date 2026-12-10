import { useEffect, useRef } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useTheme } from '@/hooks/useTheme';

const GLYPHS = '01{}<>/;$#=+*';
const FRAME_INTERVAL = 1000 / 18;
const MAX_COLUMNS = 48;

const isLowPowerDevice = () => {
  const nav = navigator as Navigator & { deviceMemory?: number };
  return (nav.hardwareConcurrency ?? 8) <= 2 || (nav.deviceMemory ?? 8) <= 2;
};

/**
 * Chuva de código sutil em canvas. Densidade e FPS limitados, DPR fixo em 1,
 * pausa fora da tela/aba oculta e fallback estático em reduced-motion e aparelhos fracos.
 */
export function CodeRain() {
  const { theme } = useTheme();
  const reduced = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const enabled = theme === 'cyber' && !reduced && !isLowPowerDevice();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext?.('2d');
    if (!enabled || !canvas || !context) return undefined;

    let frame = 0;
    let lastTime = 0;
    let visible = true;
    let columns: number[] = [];
    const fontSize = 16;

    const resize = () => {
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
      const count = Math.min(MAX_COLUMNS, Math.floor(canvas.width / (fontSize * 1.6)));
      columns = Array.from({ length: count }, () => Math.random() * -40);
    };

    const draw = (time: number) => {
      frame = requestAnimationFrame(draw);
      if (!visible || document.hidden || time - lastTime < FRAME_INTERVAL) return;
      lastTime = time;

      context.fillStyle = 'rgba(5, 13, 18, 0.14)';
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.fillStyle = 'rgba(73, 255, 145, 0.55)';
      context.font = `${fontSize - 3}px "JetBrains Mono", monospace`;

      const gap = canvas.width / columns.length;
      columns.forEach((row, index) => {
        const glyph = GLYPHS.charAt(Math.floor(Math.random() * GLYPHS.length));
        context.fillText(glyph, index * gap + 4, row * fontSize);
        columns[index] = row * fontSize > canvas.height && Math.random() > 0.97 ? 0 : row + 1;
      });
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
    });
    observer.observe(canvas);
    resize();
    window.addEventListener('resize', resize);
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, [enabled]);

  if (!enabled) return null;
  return <canvas ref={canvasRef} className="code-rain" aria-hidden="true" />;
}

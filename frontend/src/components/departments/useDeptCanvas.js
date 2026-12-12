import { useEffect } from 'react';

export function useDeptCanvas(canvasRef, pointerRef, renderFrame, speed = 0.018) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return undefined;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return undefined;
    }

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = 0;
    let height = 0;
    let animationId = 0;
    const pulses = [];

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function handlePointerDown(event) {
      if (reducedMotion) {
        return;
      }
      const rect = canvas.getBoundingClientRect();
      const px = event.clientX - rect.left;
      const py = event.clientY - rect.top;
      if (px >= 0 && px <= rect.width && py >= 0 && py <= rect.height) {
        pulses.push({ x: px, y: py, radius: 10, alpha: 0.52 });
      }
    }

    resize();

    let resizeObserver = null;
    if (typeof ResizeObserver !== 'undefined' && canvas.parentElement) {
      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(canvas.parentElement);
    }

    window.addEventListener('resize', resize);
    window.addEventListener('pointerdown', handlePointerDown);

    let tick = 0;

    function draw() {
      tick += speed;
      ctx.clearRect(0, 0, width, height);

      const isDark =
        document.documentElement.getAttribute('data-theme') === 'dark';
      const pointer = pointerRef.current;
      const hasPointer = pointer.active && width > 0 && height > 0;

      renderFrame({
        ctx,
        width,
        height,
        tick: reducedMotion ? 0 : tick,
        pointer,
        hasPointer,
        isDark,
        pulses,
        reducedMotion,
      });

      if (!reducedMotion) {
        animationId = window.requestAnimationFrame(draw);
      }
    }

    draw();

    return () => {
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointerdown', handlePointerDown);
      if (animationId) {
        window.cancelAnimationFrame(animationId);
      }
    };
  }, [canvasRef, pointerRef, renderFrame, speed]);
}

export function drawRipplePulses(ctx, pulses, rgb, secondaryRgb = rgb) {
  for (let i = pulses.length - 1; i >= 0; i -= 1) {
    const p = pulses[i];
    p.radius += 5.2;
    p.alpha *= 0.94;
    if (p.alpha <= 0.02) {
      pulses.splice(i, 1);
      continue;
    }
    ctx.strokeStyle = `rgba(${rgb}, ${p.alpha})`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.stroke();

    if (p.radius > 22) {
      ctx.strokeStyle = `rgba(${secondaryRgb}, ${p.alpha * 0.58})`;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius * 0.65, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
}

export function drawCursorAura(ctx, pointer, hasPointer, rgb1, rgb2, isDark) {
  if (!hasPointer) {
    return;
  }
  const aura = ctx.createRadialGradient(
    pointer.x,
    pointer.y,
    0,
    pointer.x,
    pointer.y,
    240
  );
  aura.addColorStop(0, `rgba(${rgb1}, ${isDark ? 0.14 : 0.13})`);
  aura.addColorStop(0.52, `rgba(${rgb2}, ${isDark ? 0.06 : 0.05})`);
  aura.addColorStop(1, `rgba(${rgb1}, 0)`);
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(pointer.x, pointer.y, 240, 0, Math.PI * 2);
  ctx.fill();
}

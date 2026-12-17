// Lightweight HTML5 Canvas Confetti celebration burst (GPU-friendly, mobile-safe)

interface ConfettiParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  vr: number;
  alpha: number;
  shape: 'rect' | 'circle';
}

const LAB_COLORS = ['#0D9488', '#06B6D4', '#10B981', '#F59E0B', '#38BDF8', '#FFFFFF'];

export function triggerLabConfetti(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined' || !document.body) return;
  try {
    if (
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
  } catch {
    // Ignore matchMedia restrictions
  }

  const canvas = document.createElement('canvas');
  canvas.style.position = 'fixed';
  canvas.style.inset = '0';
  canvas.style.width = '100vw';
  canvas.style.height = '100vh';
  canvas.style.height = '100dvh';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '9999';

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  canvas.width = w * dpr;
  canvas.height = h * dpr;

  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    canvas.remove();
    return;
  }
  ctx.scale(dpr, dpr);

  const count = w < 640 ? 55 : 90;
  const originY = h * 0.62;
  const particles: ConfettiParticle[] = Array.from({ length: count }, (_, i) => {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.45;
    const speed = 5.5 + Math.random() * 9.5;
    return {
      x: w * 0.5 + (Math.random() - 0.5) * Math.min(w * 0.35, 160),
      y: originY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2,
      size: 5 + Math.random() * 5,
      color: LAB_COLORS[i % LAB_COLORS.length],
      rotation: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.24,
      alpha: 1,
      shape: i % 3 === 0 ? 'circle' : 'rect',
    };
  });

  const startTime = performance.now();
  const maxDuration = 2200;

  const renderFrame = (now: number) => {
    const elapsed = now - startTime;
    ctx.clearRect(0, 0, w, h);

    let alive = false;
    for (const p of particles) {
      p.vy += 0.28; // gravity
      p.vx *= 0.985; // air drag
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.vr;

      if (elapsed > 1250) {
        p.alpha = Math.max(0, 1 - (elapsed - 1250) / (maxDuration - 1250));
      }

      if (p.alpha > 0.02 && p.y < h + 30) {
        alive = true;
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        if (p.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-p.size / 2, -p.size * 0.3, p.size, p.size * 0.6);
        }
        ctx.restore();
      }
    }

    if (alive && elapsed < maxDuration) {
      requestAnimationFrame(renderFrame);
    } else {
      canvas.remove();
    }
  };

  requestAnimationFrame(renderFrame);
}

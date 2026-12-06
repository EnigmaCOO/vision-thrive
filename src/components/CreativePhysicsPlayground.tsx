import React, { useRef, useEffect, useState } from 'react';
import { RotateCcw, Move, Sparkles } from 'lucide-react';

interface LargePhysicsSprite {
  id: string;
  badge: string;
  title: string;
  subtext: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  width: number;
  height: number;
  bgColor: string;
  borderColor: string;
  textColor: string;
  isDragging: boolean;
  angle: number;
  angularVelocity: number;
}

const BRAND_SPRITES_DATA = [
  {
    id: 'sprite-1',
    badge: 'HQ STRATEGY',
    title: 'VISION THRIVE',
    subtext: 'USA · UAE · PAKISTAN',
    bgColor: '#0A0C0C',
    borderColor: '#CEA25A',
    textColor: '#FFFFFF',
    initXRatio: 0.1,
    initY: 40
  },
  {
    id: 'sprite-2',
    badge: 'PERFORMANCE',
    title: 'DIGITAL GROWTH',
    subtext: 'PAID MEDIA & REACT 19',
    bgColor: '#CEA25A',
    borderColor: '#D9B678',
    textColor: '#15181A',
    initXRatio: 0.52,
    initY: 60
  },
  {
    id: 'sprite-3',
    badge: 'SPATIAL CGI',
    title: '8K ARCHITECTURE',
    subtext: 'UNREAL ENGINE & BIM',
    bgColor: '#1F2426',
    borderColor: '#38BDF8',
    textColor: '#FFFFFF',
    initXRatio: 0.25,
    initY: 160
  },
  {
    id: 'sprite-4',
    badge: 'SUPPLY CHAIN',
    title: 'TECH PROCUREMENT',
    subtext: 'RFQ / RFP CONTRACTING',
    bgColor: '#15181A',
    borderColor: '#CEA25A',
    textColor: '#CEA25A',
    initXRatio: 0.68,
    initY: 180
  }
];

export const CreativePhysicsPlayground: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bodiesRef = useRef<LargePhysicsSprite[]>([]);
  const dragBodyRef = useRef<LargePhysicsSprite | null>(null);
  const mousePos = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const isVisibleRef = useRef<boolean>(false);
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsReducedMotion(true);
    }
  }, []);

  const initBodies = (width: number, height: number) => {
    const cardWidth = Math.min(360, width * 0.42);
    const cardHeight = 90;

    bodiesRef.current = BRAND_SPRITES_DATA.map((item) => {
      const startX = Math.max(10, Math.min(width - cardWidth - 10, width * item.initXRatio));
      return {
        id: item.id,
        badge: item.badge,
        title: item.title,
        subtext: item.subtext,
        x: startX,
        y: Math.min(height - cardHeight - 20, item.initY),
        vx: (Math.random() - 0.5) * 30,
        vy: Math.random() * 20,
        width: cardWidth,
        height: cardHeight,
        bgColor: item.bgColor,
        borderColor: item.borderColor,
        textColor: item.textColor,
        isDragging: false,
        angle: (Math.random() - 0.5) * 0.08,
        angularVelocity: (Math.random() - 0.5) * 0.1
      };
    });
  };

  useEffect(() => {
    if (isReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let lastTime = performance.now();
    let width = (canvas.width = canvas.parentElement?.clientWidth || 900);
    let height = (canvas.height = 420);

    initBodies(width, height);

    // Lazy initialization & offscreen suspension
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          lastTime = performance.now();
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = 420;
      initBodies(width, height);
    };

    window.addEventListener('resize', handleResize);

    const gravity = 420; // px/s^2
    const friction = 0.985;
    const bounce = 0.65;

    const loop = (currentTime: number) => {
      animationFrameId = requestAnimationFrame(loop);
      if (!isVisibleRef.current) return;

      const dt = Math.min((currentTime - lastTime) / 1000, 0.1);
      lastTime = currentTime;

      ctx.clearRect(0, 0, width, height);

      // Subtle ambient grid dots
      ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
      for (let x = 24; x < width; x += 48) {
        for (let y = 24; y < height; y += 48) {
          ctx.beginPath();
          ctx.arc(x, y, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Physics integration & sprite rendering
      bodiesRef.current.forEach((body) => {
        if (!body.isDragging) {
          body.vy += gravity * dt;
          body.vx *= Math.pow(friction, dt * 60);
          body.vy *= Math.pow(friction, dt * 60);
          body.angularVelocity *= Math.pow(friction, dt * 60);

          body.x += body.vx * dt;
          body.y += body.vy * dt;
          body.angle += body.angularVelocity * dt;

          // Wall boundaries
          if (body.y + body.height >= height) {
            body.y = height - body.height;
            body.vy = -body.vy * bounce;
          }
          if (body.y <= 0) {
            body.y = 0;
            body.vy = -body.vy * bounce;
          }
          if (body.x <= 0) {
            body.x = 0;
            body.vx = -body.vx * bounce;
          }
          if (body.x + body.width >= width) {
            body.x = width - body.width;
            body.vx = -body.vx * bounce;
          }
        } else {
          const targetX = mousePos.current.x - body.width / 2;
          const targetY = mousePos.current.y - body.height / 2;
          body.vx = (targetX - body.x) * 14;
          body.vy = (targetY - body.y) * 14;
          body.x += body.vx * dt;
          body.y += body.vy * dt;
        }

        // Render high-fidelity branded card sprite
        ctx.save();
        ctx.translate(body.x + body.width / 2, body.y + body.height / 2);
        ctx.rotate(body.angle);

        // Body Shadow
        ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
        ctx.shadowBlur = 16;
        ctx.shadowOffsetY = 8;

        // Body Rect
        ctx.fillStyle = body.bgColor;
        ctx.strokeStyle = body.borderColor;
        ctx.lineWidth = 1.5;

        const w = body.width;
        const h = body.height;
        ctx.fillRect(-w / 2, -h / 2, w, h);
        ctx.strokeRect(-w / 2, -h / 2, w, h);

        // Reset shadow for text
        ctx.shadowColor = 'transparent';

        // Badge Pill
        ctx.font = 'bold 9px monospace';
        ctx.fillStyle = body.textColor === '#15181A' ? 'rgba(10,12,12,0.7)' : '#CEA25A';
        ctx.textAlign = 'left';
        ctx.fillText(body.badge, -w / 2 + 16, -h / 2 + 24);

        // Title
        ctx.font = 'bold 15px sans-serif';
        ctx.fillStyle = body.textColor;
        ctx.fillText(body.title, -w / 2 + 16, -h / 2 + 48);

        // Subtext
        ctx.font = '10px monospace';
        ctx.fillStyle = body.textColor === '#15181A' ? 'rgba(10,12,12,0.85)' : 'rgba(255,255,255,0.7)';
        ctx.fillText(body.subtext, -w / 2 + 16, -h / 2 + 68);

        ctx.restore();
      });
    };

    animationFrameId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, [isReducedMotion]);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mousePos.current = { x, y };

    for (let i = bodiesRef.current.length - 1; i >= 0; i--) {
      const b = bodiesRef.current[i];
      if (x >= b.x && x <= b.x + b.width && y >= b.y && y <= b.y + b.height) {
        b.isDragging = true;
        dragBodyRef.current = b;
        break;
      }
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    mousePos.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  };

  const handlePointerUp = () => {
    if (dragBodyRef.current) {
      dragBodyRef.current.isDragging = false;
      dragBodyRef.current = null;
    }
  };

  const handleReset = () => {
    if (!canvasRef.current) return;
    initBodies(canvasRef.current.width, canvasRef.current.height);
  };

  return (
    <div ref={containerRef} className="py-20 bg-[var(--paper)] border-t border-[var(--line)] relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Editorial Masthead */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-[var(--gold-deep)]">
              Interactive Physics Experience
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[var(--ink)] mt-1">
              Tangible Brand Physics
            </h3>
            <p className="text-xs sm:text-sm text-[var(--muted)] mt-1">
              Drag, flick and toss large-scale corporate discipline monoliths inspired by Matter.js choreography.
            </p>
          </div>

          {!isReducedMotion && (
            <button
              type="button"
              onClick={handleReset}
              className="flex items-center gap-1.5 text-xs text-[var(--muted)] hover:text-[var(--gold-deep)] font-mono transition-colors cursor-pointer self-start sm:self-auto"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Positions</span>
            </button>
          )}
        </div>

        {/* Physics Canvas Stage */}
        {isReducedMotion ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-6 bg-[var(--bone)]/80 border border-[var(--line)]">
            {BRAND_SPRITES_DATA.map((item) => (
              <div 
                key={item.id} 
                className="p-6 border space-y-2 shadow-lg"
                style={{ backgroundColor: item.bgColor, borderColor: item.borderColor, color: item.textColor }}
              >
                <div className="text-[10px] font-mono tracking-wider opacity-75">{item.badge}</div>
                <div className="text-xl font-bold">{item.title}</div>
                <div className="text-xs font-mono opacity-80">{item.subtext}</div>
              </div>
            ))}
          </div>
        ) : (
          <div className="relative w-full h-[420px] bg-[var(--bone)]/70 border border-[var(--line)] overflow-hidden cursor-grab active:cursor-grabbing shadow-inner">
            <canvas
              ref={canvasRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
              className="w-full h-full block touch-none"
            />
          </div>
        )}

      </div>
    </div>
  );
};

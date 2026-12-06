import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, Volume2, VolumeX, Maximize2 } from 'lucide-react';
import { ASSETS } from '../assets';

gsap.registerPlugin(ScrollTrigger);

interface PolygonHeroShowreelProps {
  onOpenShowreelModal: () => void;
}

export const PolygonHeroShowreel: React.FC<PolygonHeroShowreelProps> = ({ onOpenShowreelModal }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const videoWrapperRef = useRef<HTMLDivElement>(null);
  const tiltInnerRef = useRef<HTMLDivElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;
    if (prefersReduced || isMobile) {
      setIsReducedMotion(true);
      return;
    }

    const track = trackRef.current;
    const wrapper = videoWrapperRef.current;
    if (!track || !wrapper) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wrapper,
        {
          width: '60%',
          height: '60vh',
          clipPath: 'polygon(20% 1%, 88% 40%, 99% 99%, 0% 74%)',
          borderRadius: '24px'
        },
        {
          width: '100%',
          height: '100vh',
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
          borderRadius: '0px',
          ease: 'none',
          scrollTrigger: {
            trigger: track,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.8,
            invalidateOnRefresh: true
          }
        }
      );
    }, track);

    return () => ctx.revert();
  }, []);

  const handlePointerMove = (e: React.PointerEvent) => {
    if (isReducedMotion || !tiltInnerRef.current) return;
    const rect = tiltInnerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    tiltInnerRef.current.style.transform = `perspective(1000px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
  };

  const handlePointerLeave = () => {
    if (tiltInnerRef.current) {
      tiltInnerRef.current.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg)';
    }
  };

  return (
    <section 
      ref={trackRef} 
      className={`relative w-full bg-[var(--paper)] ${isReducedMotion ? 'py-16' : 'h-[200vh]'}`}
    >
      <div 
        ref={stageRef} 
        className={`${isReducedMotion ? 'relative px-6' : 'sticky top-0 h-screen'} w-full flex items-center justify-center overflow-hidden`}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <div
          ref={videoWrapperRef}
          style={isReducedMotion ? { width: '100%', height: '70vh', borderRadius: '16px' } : undefined}
          className="relative bg-[var(--bone)] overflow-hidden shadow-2xl transition-shadow duration-500 will-change-[clip-path,width,height]"
        >
          <div 
            ref={tiltInnerRef}
            className="w-full h-full relative transition-transform duration-300 ease-out"
          >
            <img
              src={ASSETS.heroStudio}
              alt="Vision Thrive Cinematic Showreel"
              className="w-full h-full object-cover select-none pointer-events-none"
              referrerPolicy="no-referrer"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[var(--bone)]/90 via-[var(--paper)]/30 to-[var(--bone)]/50 pointer-events-none" />

            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
              <button
                type="button"
                onClick={onOpenShowreelModal}
                aria-label="Launch Fullscreen 8K Showreel"
                className="group w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[var(--bone)] backdrop-blur-md border border-white/30 flex items-center justify-center text-[var(--ink)] hover:bg-[var(--gold)] hover:text-[var(--on-gold)] hover:scale-110 transition-all duration-300 shadow-2xl cursor-pointer focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
              >
                <Play className="w-8 h-8 sm:w-10 sm:h-10 ml-1 fill-current transition-transform group-hover:scale-110" />
              </button>
              
              <div className="mt-4 text-xs font-mono uppercase tracking-widest text-[var(--gold-deep)] font-semibold">
                Click to Launch 2026 Showcase Reel
              </div>
            </div>

            <div className="absolute bottom-6 left-8 right-8 flex items-center justify-between text-xs text-[var(--ink)] font-mono">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 bg-[var(--gold)] rounded-none animate-pulse" />
                <span className="font-bold tracking-wider">VISION THRIVE · 8K CINE REEL</span>
                <span className="text-[var(--muted)] hidden sm:inline">| TRI-CONTINENTAL PRODUCTION</span>
              </div>

              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setIsMuted(!isMuted)}
                  aria-label={isMuted ? 'Unmute preview' : 'Mute preview'}
                  className="p-1.5 hover:text-[var(--gold-deep)] transition-colors cursor-pointer"
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={onOpenShowreelModal}
                  aria-label="Maximize showcase"
                  className="p-1.5 hover:text-[var(--gold-deep)] transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="absolute top-6 left-8 text-xs font-mono text-[var(--gold-deep)] uppercase tracking-widest bg-[var(--bone)]/80 px-3 py-1 border border-[var(--line-strong)] backdrop-blur-md">
              Scroll To Expand Viewport
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

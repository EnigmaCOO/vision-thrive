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
      className={`relative w-full bg-[#053E4A] ${isReducedMotion ? 'py-16' : 'h-[200vh]'}`}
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
          className="relative bg-[#032A33] overflow-hidden shadow-2xl transition-shadow duration-500 will-change-[clip-path,width,height]"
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

            <div className="absolute inset-0 bg-gradient-to-t from-[#032A33]/90 via-[#053E4A]/30 to-[#032A33]/50 pointer-events-none" />

            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
              <button
                type="button"
                onClick={onOpenShowreelModal}
                aria-label="Launch Fullscreen 8K Showreel"
                className="group w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white/10 backdrop-blur-md border border-white/30 flex items-center justify-center text-white hover:bg-[#F5CA12] hover:text-[#053E4A] hover:scale-110 transition-all duration-300 shadow-2xl cursor-pointer focus-visible:ring-2 focus-visible:ring-[#F5CA12]"
              >
                <Play className="w-8 h-8 sm:w-10 sm:h-10 ml-1 fill-current transition-transform group-hover:scale-110" />
              </button>
              
              <div className="mt-4 text-xs font-mono uppercase tracking-widest text-[#F5CA12] font-semibold">
                Click to Launch 2026 Showcase Reel
              </div>
            </div>

            <div className="absolute bottom-6 left-8 right-8 flex items-center justify-between text-xs text-white font-mono">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 bg-[#F5CA12] rounded-none animate-pulse" />
                <span className="font-bold tracking-wider">VISION THRIVE · 8K CINE REEL</span>
                <span className="text-slate-300 hidden sm:inline">| TRI-CONTINENTAL PRODUCTION</span>
              </div>

              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setIsMuted(!isMuted)}
                  aria-label={isMuted ? 'Unmute preview' : 'Mute preview'}
                  className="p-1.5 hover:text-[#F5CA12] transition-colors cursor-pointer"
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={onOpenShowreelModal}
                  aria-label="Maximize showcase"
                  className="p-1.5 hover:text-[#F5CA12] transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="absolute top-6 left-8 text-xs font-mono text-[#F5CA12] uppercase tracking-widest bg-[#032A33]/80 px-3 py-1 border border-white/15 backdrop-blur-md">
              Scroll To Expand Viewport
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

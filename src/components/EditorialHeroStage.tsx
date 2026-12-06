import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Award, Compass } from 'lucide-react';
import { ASSETS } from '../assets';
import { QuoteDraft } from '../types';
import { useIsCompact, useReducedMotion, EASE_OUT_EXPO } from '../motion';

gsap.registerPlugin(ScrollTrigger);

interface EditorialHeroStageProps {
  onOpenQuote: () => void;
  onOpenQuoteWithDraft: (draft: QuoteDraft) => void;
}

const ROLLING_DISCIPLINES = [
  'BESPOKE PCB TROPHIES',
  'PERFORMANCE ADVERTISING',
  'REACT 19 WEB ARCHITECTURE',
  '8K ARCHITECTURAL CGI',
  'GLOBAL TECH PROCUREMENT'
];

export const EditorialHeroStage: React.FC<EditorialHeroStageProps> = ({
  onOpenQuote,
  onOpenQuoteWithDraft
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const heroCopyRef = useRef<HTMLDivElement>(null);
  const maskWrapperRef = useRef<HTMLDivElement>(null);
  const trophyImageRef = useRef<HTMLImageElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);

  const [tickerIndex, setTickerIndex] = useState(0);
  const reducedMotion = useReducedMotion();
  const isCompact = useIsCompact();
  const isStaticStage = reducedMotion || isCompact;

  useEffect(() => {
    if (reducedMotion) {
      setTickerIndex(0);
      return;
    }

    const interval = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % ROLLING_DISCIPLINES.length);
    }, 2800);

    return () => clearInterval(interval);
  }, [reducedMotion]);

  // GSAP ScrollTrigger for the 200vh track and expanding trophy mask (live toggle across breakpoints)
  useEffect(() => {
    const track = trackRef.current;
    const wrapper = maskWrapperRef.current;
    const heroCopy = heroCopyRef.current;
    const trophyImg = trophyImageRef.current;
    const caption = captionRef.current;

    if (isStaticStage) {
      // Reset any desktop inline GSAP styles when switching live to phone/reduced mode
      if (wrapper) gsap.set(wrapper, { clearProps: 'all' });
      if (heroCopy) gsap.set(heroCopy, { clearProps: 'all' });
      if (trophyImg) gsap.set(trophyImg, { clearProps: 'all' });
      if (caption) gsap.set(caption, { clearProps: 'all' });
      ScrollTrigger.refresh();
      return;
    }

    if (!track || !wrapper || !heroCopy || !trophyImg) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: track,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.8,
          invalidateOnRefresh: true
        }
      });

      // 1. Heading departs (0% -> 45% of scroll)
      tl.to(
        heroCopy,
        {
          opacity: 0,
          y: -80,
          scale: 0.95,
          ease: 'power2.out',
          duration: 0.45
        },
        0
      );

      // 2. Angular mask expands to full rectangular frame (0% -> 100%)
      tl.fromTo(
        wrapper,
        {
          width: '58vw',
          height: '58vh',
          clipPath: 'polygon(18% 2%, 88% 38%, 98% 98%, 0% 76%)',
          borderRadius: '24px',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7)'
        },
        {
          width: '100vw',
          height: '100vh',
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
          borderRadius: '0px',
          boxShadow: 'none',
          ease: 'none',
          duration: 1
        },
        0
      );

      // 3. Image slight zoom settling
      tl.fromTo(
        trophyImg,
        { scale: 1.16 },
        { scale: 1.02, ease: 'none', duration: 1 },
        0
      );

      // 4. Reveal caption when stage is full (80% -> 100%)
      if (caption) {
        tl.fromTo(
          caption,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, ease: 'power2.out', duration: 0.2 },
          0.8
        );
      }
    }, track);

    ScrollTrigger.refresh();
    return () => {
      ctx.revert();
    };
  }, [isStaticStage]);

  return (
    <div 
      ref={trackRef} 
      className={`relative w-full bg-[#053E4A] text-white ${
        isStaticStage ? 'pt-28 pb-16 md:py-36' : 'h-[200vh]'
      }`}
    >
      {/* Ambient background light */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] bg-gradient-to-b from-[#0C5464]/40 via-[#032A33]/40 to-transparent blur-3xl pointer-events-none" />

      {/* Sticky Stage Container */}
      <div
        ref={stageRef}
        className={`${
          isStaticStage ? 'relative px-6 max-w-7xl mx-auto space-y-10 sm:space-y-14' : 'sticky top-0 h-screen overflow-hidden'
        } w-full flex flex-col items-center justify-center`}
      >
        
        {/* Headline & Proposition Block */}
        <div
          ref={heroCopyRef}
          className={`${
            isStaticStage ? 'relative' : 'absolute top-28 sm:top-32 md:top-36 left-0 right-0 z-20 pointer-events-auto'
          } max-w-5xl mx-auto px-2 sm:px-6 text-center space-y-5 sm:space-y-6`}
        >
          {/* Authenticated Kicker */}
          <div className="inline-flex items-center gap-2.5 px-3 py-1 bg-[#032A33]/90 border border-white/15 text-[11px] font-mono uppercase tracking-widest text-[#F5CA12] backdrop-blur-md">
            <Award className="w-3.5 h-3.5 text-[#F5CA12]" />
            <span>Proof-Led Creative & Technology Engine</span>
            <span aria-hidden="true" className="text-white/25 hidden sm:inline">·</span>
            <span className="text-slate-300 hidden sm:inline">USA · UAE · Pakistan</span>
          </div>

          {/* Oversized Editorial Heading with Line Mask */}
          <div className="space-y-1 sm:space-y-2">
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-white uppercase leading-tight">
              We Engineer
            </h1>

            {/* Reserved-Height Ticker Stack */}
            <div 
              className="text-xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black tracking-tighter text-[#F5CA12] h-[1.3em] overflow-hidden relative select-none"
              aria-label="We engineer Bespoke PCB Trophies, Performance Advertising, React 19 Web Architecture, 8K Architectural CGI, and Global Tech Procurement."
            >
              <div
                className="transition-transform duration-700"
                style={{
                  transitionTimingFunction: EASE_OUT_EXPO,
                  transform: `translateY(-${tickerIndex * 20}%)`
                }}
              >
                {ROLLING_DISCIPLINES.map((item, idx) => (
                  <div 
                    key={idx}
                    className="h-[1.3em] flex items-center justify-center leading-none text-[#F5CA12] whitespace-nowrap drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)]"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-slate-100 uppercase leading-tight">
              For Market Leaders.
            </div>
          </div>

          {/* Short Agency Proposition */}
          <p className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-slate-200 leading-relaxed font-normal">
            Vision Thrive discards conventional agency silos. We unite performance marketing, custom React web engineering, photorealistic architectural CGI, and physical awards manufacturing under one accountable standard.
          </p>

          {/* Primary Action Button */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={onOpenQuote}
              className="w-full sm:w-auto px-8 py-4 bg-[#F5CA12] hover:bg-[#FFD738] text-[#053E4A] font-extrabold text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 shadow-xl shadow-black/20 active:scale-95 cursor-pointer focus-visible:ring-2 focus-visible:ring-[#F5CA12]"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <a
              href="#flagship"
              className="w-full sm:w-auto px-6 py-4 bg-[#032A33]/80 hover:bg-[#032A33] text-white border border-white/15 text-xs font-mono uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5 text-[#F5CA12]" />
              <span>Explore Verified Work</span>
            </a>
          </div>

          {!isStaticStage && (
            <div className="pt-3 text-[11px] font-mono uppercase tracking-widest text-[#F5CA12]/80 flex items-center justify-center gap-1.5 animate-pulse">
              <span>Scroll to reveal trophy monograph</span>
              <span>↓</span>
            </div>
          )}
        </div>

        {/* Scroll-Linked Angular Trophy Mask Frame */}
        <div
          ref={maskWrapperRef}
          className={`${
            isStaticStage ? 'w-full rounded-2xl border border-white/10' : 'relative z-10 will-change-[clip-path,width,height]'
          } bg-[#032A33] overflow-hidden`}
          style={
            !isStaticStage
              ? {
                  width: '58vw',
                  height: '58vh',
                  clipPath: 'polygon(18% 2%, 88% 38%, 98% 98%, 0% 76%)',
                  borderRadius: '24px'
                }
              : undefined
          }
        >
          <div className="w-full h-full relative flex flex-col">
            <div className={`relative w-full ${isStaticStage ? 'aspect-[16/10]' : 'h-full'}`}>
              <img
                ref={trophyImageRef}
                src={ASSETS.trophyT002}
                alt="Authentic Pakistan Cricket Board series trophy manufactured by Vision Thrive on display plinth"
                className="w-full h-full object-cover select-none pointer-events-none"
                referrerPolicy="no-referrer"
              />

              {/* Depth Gradient Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#032A33]/90 via-transparent to-[#032A33]/30 pointer-events-none" />
            </div>

            {/* Subtle Overlay Label (Stacks below photo on compact phone viewports so photo stays unobstructed) */}
            <div 
              ref={captionRef}
              className={`${
                isStaticStage
                  ? 'relative border-t border-white/15'
                  : 'absolute bottom-6 left-6 right-6 border border-white/15'
              } flex flex-col sm:flex-row sm:items-end justify-between gap-4 p-4 bg-[#032A33]/90 backdrop-blur-md`}
            >
              <div className="space-y-1">
                <div className="text-[10px] font-mono uppercase tracking-widest text-[#F5CA12]">
                  Authentic Execution Proof · Physical Trophy Monograph
                </div>
                <div className="text-sm sm:text-base font-bold text-white">
                  Trophies for Pakistan Cricket Board
                </div>
                <div className="text-xs text-slate-300">
                  Designed, manufactured and delivered by Vision Thrive. Optical crystal & 24k gold-plated brass insignia.
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenQuoteWithDraft({
                  serviceId: 'gifts-awards-trophies',
                  serviceName: 'Corporate Gifts, Awards & Trophies',
                  serviceFamily: 'creative-production',
                  projectReference: 'Pakistan Cricket Board Trophy Commission'
                })}
                className="px-4 py-2 bg-[#F5CA12] text-[#053E4A] hover:bg-[#FFD738] text-xs font-bold uppercase tracking-wider shrink-0 transition-colors cursor-pointer"
              >
                Discuss a Bespoke Award
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

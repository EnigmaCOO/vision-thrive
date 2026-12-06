import React, { useState, useEffect, useRef } from 'react';
import { X, Play, Pause, ArrowRight, Layers } from 'lucide-react';
import { ASSETS } from '../assets';

interface ShowreelModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectService: (serviceName: string) => void;
}

const TOTAL_DURATION_SECONDS = 60; // 15 seconds per chapter
const CHAPTERS = [
  { id: 'creative-studio', startSecond: 0, title: '01. Vision Studio Command', img: ASSETS.heroStudio, service: 'Creative Studio & Brand Identity' },
  { id: '3d-viz', startSecond: 15, title: '02. 3D Architectural CGI', img: ASSETS.projectArchViz, service: '3D Architectural Visualization & CGI' },
  { id: 'ecommerce', startSecond: 30, title: '03. Luxury E-Commerce Architecture', img: ASSETS.projectCommerce, service: 'Ecommerce Solutions & Architecture' },
  { id: 'awards', startSecond: 45, title: '04. Crystalline Monolith Awards', img: ASSETS.projectAwards, service: 'Corporate Gifts, Awards & Trophies' }
];

export const ShowreelModal: React.FC<ShowreelModalProps> = ({ isOpen, onClose, onSelectService }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentSeconds, setCurrentSeconds] = useState(0);
  const modalRef = useRef<HTMLDivElement>(null);
  const previouslyFocusedElement = useRef<HTMLElement | null>(null);

  // Active chapter derived from currentSeconds
  const activeChapterIndex = CHAPTERS.findIndex((ch, i) => {
    const nextCh = CHAPTERS[i + 1];
    return currentSeconds >= ch.startSecond && (!nextCh || currentSeconds < nextCh.startSecond);
  });
  const currentChapter = CHAPTERS[activeChapterIndex >= 0 ? activeChapterIndex : 0];

  // Keyboard accessibility: Escape key and focus trapping
  useEffect(() => {
    if (isOpen) {
      previouslyFocusedElement.current = document.activeElement as HTMLElement;
      modalRef.current?.focus();

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          onClose();
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    } else if (previouslyFocusedElement.current) {
      previouslyFocusedElement.current.focus();
    }
  }, [isOpen, onClose]);

  // Accurate timer simulation
  useEffect(() => {
    if (!isOpen || !isPlaying) return;

    const interval = setInterval(() => {
      setCurrentSeconds((prev) => {
        if (prev >= TOTAL_DURATION_SECONDS) return 0;
        return prev + 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isOpen, isPlaying]);

  if (!isOpen) return null;

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = Math.floor(secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const progressPercent = (currentSeconds / TOTAL_DURATION_SECONDS) * 100;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/90 backdrop-blur-xl animate-[fadeIn_0.2s_ease-out]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="showcase-modal-title"
      ref={modalRef}
      tabIndex={-1}
    >
      <div className="relative w-full max-w-6xl bg-[var(--paper)] border border-[var(--line-strong)] overflow-hidden shadow-2xl flex flex-col focus:outline-none">
        
        {/* Top Bar with Accurate Title and Close */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--line)] bg-[var(--bone)]">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 bg-[var(--gold)]" />
            <h3 id="showcase-modal-title" className="text-sm font-bold uppercase tracking-wider text-[var(--ink)]">
              Vision Thrive Showcase Reel
            </h3>
            <span className="text-xs text-[var(--muted)] font-mono hidden sm:inline">
              · 4 Interactive Chapters
            </span>
          </div>
          <button 
            onClick={onClose}
            aria-label="Close showcase modal"
            className="p-1.5 text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--bone)] transition-colors focus-visible:ring-2 focus-visible:ring-[var(--gold)] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Media Canvas Stage */}
        <div className="relative aspect-video w-full bg-[var(--bone)] overflow-hidden flex items-center justify-center group">
          <img 
            src={currentChapter.img} 
            alt={currentChapter.title}
            className="w-full h-full object-cover transition-opacity duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--bone)]/90 via-transparent to-[var(--bone)]/40 pointer-events-none" />

          {/* Chapter Overlay Title */}
          <div className="absolute top-6 left-6 text-left pointer-events-none">
            <div className="text-xs font-mono text-[var(--gold-deep)] uppercase tracking-widest">Featured Specimen</div>
            <div className="text-xl sm:text-2xl font-bold text-[var(--ink)] mt-1 drop-shadow-md">{currentChapter.title}</div>
          </div>

          {/* Center Play/Pause Control */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            aria-label={isPlaying ? 'Pause showcase' : 'Play showcase'}
            className="absolute z-10 w-20 h-20 rounded-full bg-white/15 backdrop-blur-md border border-white/30 flex items-center justify-center text-[var(--ink)] hover:scale-110 hover:bg-[var(--gold)] hover:text-[var(--on-gold)] transition-all shadow-2xl focus-visible:ring-2 focus-visible:ring-[var(--gold)] cursor-pointer"
          >
            {isPlaying ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8 ml-1 fill-current" />}
          </button>

          {/* Direct CTA button inside showcase */}
          <div className="absolute bottom-6 right-6 z-20">
            <button
              onClick={() => {
                onClose();
                onSelectService(currentChapter.service);
              }}
              className="px-4 py-2.5 bg-[var(--gold)] text-[var(--on-gold)] hover:bg-[var(--gold-hover)] text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-lg transition-transform active:scale-95 cursor-pointer focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
            >
              <span>Enquire on this Discipline</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Playback Controls & Timeline */}
        <div className="px-6 py-4 bg-[var(--bone)] border-t border-[var(--line)] space-y-3">
          
          {/* Progress Timeline */}
          <div 
            role="progressbar"
            aria-valuenow={currentSeconds}
            aria-valuemin={0}
            aria-valuemax={TOTAL_DURATION_SECONDS}
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const clickX = e.clientX - rect.left;
              const ratio = Math.min(1, Math.max(0, clickX / rect.width));
              setCurrentSeconds(Math.floor(ratio * TOTAL_DURATION_SECONDS));
            }}
            className="w-full h-2 bg-white/15 cursor-pointer relative group"
          >
            <div 
              className="h-full bg-[var(--gold)] relative transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            >
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </div>

          {/* Control Strip & Chapter Selectors */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                aria-label={isPlaying ? 'Pause' : 'Play'}
                className="text-[var(--muted)] hover:text-[var(--gold-deep)] transition-colors cursor-pointer focus-visible:ring-1 focus-visible:ring-[var(--gold)]"
              >
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              </button>
              <span className="text-xs font-mono text-[var(--muted)] tabular-nums">
                {formatTime(currentSeconds)} / {formatTime(TOTAL_DURATION_SECONDS)}
              </span>
            </div>

            {/* Chapter Buttons */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0" role="tablist">
              {CHAPTERS.map((ch, idx) => {
                const isActive = activeChapterIndex === idx;
                return (
                  <button
                    key={ch.id}
                    onClick={() => {
                      setCurrentSeconds(ch.startSecond);
                      setIsPlaying(true);
                    }}
                    role="tab"
                    aria-selected={isActive}
                    className={`px-3 py-1.5 text-xs whitespace-nowrap transition-colors font-mono cursor-pointer focus-visible:ring-1 focus-visible:ring-[var(--gold)] ${
                      isActive 
                        ? 'bg-[var(--gold)] text-[var(--on-gold)] font-bold shadow-sm' 
                        : 'bg-[var(--bone)] text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--line-strong)]'
                    }`}
                  >
                    {ch.title}
                  </button>
                );
              })}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

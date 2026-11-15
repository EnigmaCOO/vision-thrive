import React, { useState } from 'react';
import { CLIENT_DIRECTORY } from '../data/portfolioRegistry';
import { Pause, Play, Shield } from 'lucide-react';

export const ClientMarquee: React.FC = () => {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section className="py-10 bg-[#032A33] border-y border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-300 font-mono">
        <div className="flex items-center gap-2 text-slate-300">
          <Shield className="w-3.5 h-3.5 text-[#F5CA12]" />
          <span className="uppercase tracking-wider">Client Directory & Commission History</span>
          <span className="text-slate-500 hidden md:inline">| Clean typography matching optical weights</span>
        </div>

        <button
          onClick={() => setIsPaused(!isPaused)}
          className="flex items-center gap-1.5 text-xs hover:text-[#F5CA12] transition-colors cursor-pointer self-start sm:self-auto focus-visible:ring-1 focus-visible:ring-[#F5CA12]"
          aria-label={isPaused ? 'Resume client marquee' : 'Pause client marquee'}
        >
          {isPaused ? <Play className="w-3.5 h-3.5 text-[#F5CA12]" /> : <Pause className="w-3.5 h-3.5 text-[#F5CA12]" />}
          <span>{isPaused ? 'Resume Track' : 'Pause Motion'}</span>
        </button>
      </div>

      {/* Marquee Track with hover and keyboard focus pause */}
      <div 
        className="relative w-full overflow-hidden flex [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] group"
        tabIndex={0}
        aria-label="Client directory names marquee"
      >
        <div 
          className={`flex items-center gap-10 sm:gap-14 whitespace-nowrap animate-marquee group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center ${
            isPaused ? '[animation-play-state:paused]' : ''
          }`}
        >
          {/* First loop */}
          {CLIENT_DIRECTORY.map((client) => (
            <div 
              key={`client-1-${client.id}`} 
              className="flex items-center gap-2.5 text-slate-200 hover:text-white transition-colors cursor-default text-sm sm:text-base font-semibold tracking-tight font-sans select-none"
            >
              <span className="w-1.5 h-1.5 bg-[#F5CA12] rounded-none rotate-45 shrink-0" />
              <span>{client.name}</span>
              <span className="text-[10px] text-slate-400 font-mono tracking-wider font-normal">
                ({client.marketAsSupplied})
              </span>
            </div>
          ))}

          {/* Duplicate loop hidden from screen readers to prevent repetition */}
          {CLIENT_DIRECTORY.map((client) => (
            <div 
              key={`client-2-${client.id}`} 
              aria-hidden="true"
              className="flex items-center gap-2.5 text-slate-200 hover:text-white transition-colors cursor-default text-sm sm:text-base font-semibold tracking-tight font-sans select-none motion-reduce:hidden"
            >
              <span className="w-1.5 h-1.5 bg-[#F5CA12] rounded-none rotate-45 shrink-0" />
              <span>{client.name}</span>
              <span className="text-[10px] text-slate-400 font-mono tracking-wider font-normal">
                ({client.marketAsSupplied})
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

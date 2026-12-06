import React, { useState, useEffect, useRef } from 'react';
import { PROJECTS } from '../data/content';
import { ProjectItem, QuoteDraft } from '../types';
import { ArrowUpRight, X } from 'lucide-react';
import { MaskedHeading } from './MaskedHeading';

interface CaseStudiesSectionProps {
  onSelectProjectForQuote: (draft: QuoteDraft) => void;
}

export const CaseStudiesSection: React.FC<CaseStudiesSectionProps> = ({ onSelectProjectForQuote }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const categories = ['all', 'Architecture & CGI', 'Digital Growth', 'Creative Production'];

  const filteredProjects = activeCategory === 'all'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === activeCategory);

  useEffect(() => {
    if (selectedProject) {
      modalRef.current?.focus();
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setSelectedProject(null);
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [selectedProject]);

  return (
    <section id="work" className="py-24 sm:py-32 bg-[#053E4A] border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header with Masked Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-8 border-b border-white/15">
          <div className="space-y-3 max-w-2xl">
            <div className="text-xs font-mono uppercase tracking-widest text-[#F5CA12]">
              02 · Circular Reveal Showcases
            </div>
            <MaskedHeading
              text="Selected Work & Measurable Case Results"
              as="h2"
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white"
            />
            <p className="text-base text-slate-200">
              Hover or focus on any project card to collapse the circular poster mask and expose the live moving preview reel.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Portfolio categories">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                role="tab"
                aria-selected={activeCategory === cat}
                className={`px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-[#F5CA12] ${
                  activeCategory === cat
                    ? 'bg-[#F5CA12] text-[#053E4A] font-bold shadow-sm'
                    : 'bg-white/10 text-slate-200 hover:text-white hover:bg-white/15'
                }`}
              >
                {cat === 'all' ? 'All Projects' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards with Layered Circular Poster Reveal */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => {
            const isHovered = hoveredCardId === project.id;
            return (
              <div
                key={project.id}
                onMouseEnter={() => setHoveredCardId(project.id)}
                onMouseLeave={() => setHoveredCardId(null)}
                onFocus={() => setHoveredCardId(project.id)}
                onBlur={() => setHoveredCardId(null)}
                className="group relative bg-[#032A33]/80 border border-white/10 overflow-hidden transition-all duration-500 hover:border-[#F5CA12]/80 flex flex-col text-left focus-within:border-[#F5CA12] shadow-xl"
              >
                {/* Layered Media Stage */}
                <div className="relative aspect-[16/10] overflow-hidden bg-black w-full">
                  
                  {/* Base Layer: Live Preview Reel */}
                  <div className="absolute inset-0 w-full h-full overflow-hidden flex items-center justify-center">
                    <img
                      src={project.heroImage}
                      alt=""
                      aria-hidden="true"
                      className={`w-full h-full object-cover transition-transform duration-1000 ${
                        isHovered ? 'scale-110 brightness-110' : 'scale-100'
                      }`}
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Ambient live scanning indicator with Star Gold */}
                    <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 px-2.5 py-1 bg-[#032A33]/90 backdrop-blur-md text-[10px] font-mono text-[#F5CA12] uppercase tracking-widest border border-[#F5CA12]/40">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#F5CA12] animate-ping" />
                      <span>LIVE PREVIEW ACTIVE</span>
                    </div>
                  </div>

                  {/* Top Layer: Circular Poster Reveal Mask */}
                  <div
                    className="absolute inset-0 w-full h-full transition-[clip-path] duration-750 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none"
                    style={{
                      clipPath: isHovered 
                        ? 'circle(0% at 50% 50%)' 
                        : 'circle(150% at 50% 50%)'
                    }}
                  >
                    <img
                      src={project.heroImage}
                      alt={project.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#032A33]/90 via-black/20 to-transparent" />
                  </div>

                  {/* Static Overlay Labels */}
                  <div className="absolute top-4 left-4 z-20 flex items-center gap-2 text-xs">
                    <span className="px-2.5 py-1 bg-[#032A33]/90 backdrop-blur-md border border-white/15 text-white font-mono uppercase tracking-wider">
                      {project.category}
                    </span>
                    <span className="px-2.5 py-1 bg-[#032A33]/90 backdrop-blur-md border border-white/15 text-slate-200 font-mono">
                      {project.duration}
                    </span>
                  </div>

                  {/* Bottom Metrics Banner */}
                  <div className="absolute bottom-4 left-4 right-4 z-20 flex items-end justify-between">
                    <div>
                      <div className="text-2xl sm:text-3xl font-extrabold text-[#F5CA12] font-mono tracking-tight tabular-nums">
                        {project.metric}
                      </div>
                      <div className="text-xs text-slate-200 font-medium line-clamp-1">
                        {project.metricLabel}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`View ${project.title} details`}
                      className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:bg-[#F5CA12] group-hover:text-[#053E4A] transition-colors shrink-0 ml-2 cursor-pointer focus-visible:ring-2 focus-visible:ring-[#F5CA12]"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Card Meta Content with Staggered Chip Arrival */}
                <div className="p-6 space-y-3 flex-1 flex flex-col justify-between w-full">
                  <div>
                    <div className="text-xs text-[#90B4BE] font-mono">{project.client}</div>
                    
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-left text-xl font-bold text-white group-hover:text-[#F5CA12] transition-colors mt-1 block cursor-pointer focus-visible:outline-none focus-visible:text-[#F5CA12]"
                    >
                      {project.title}
                    </button>

                    <p className="text-xs sm:text-sm text-slate-200 mt-2 line-clamp-2">
                      {project.challenge}
                    </p>
                  </div>

                  {/* Staggered Chips with outBack animation */}
                  <div className="pt-4 border-t border-white/10 flex flex-wrap gap-1.5 items-center">
                    {project.technologies.slice(0, 3).map((t, idx) => (
                      <span 
                        key={idx} 
                        className={`text-[11px] px-2.5 py-0.5 bg-white/10 text-slate-300 font-mono transition-transform duration-300 ${
                          isHovered ? 'scale-105 text-[#F5CA12]' : 'scale-100'
                        }`}
                        style={{
                          transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
                          transitionDelay: `${idx * 40}ms`
                        }}
                      >
                        {t}
                      </span>
                    ))}
                    
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-[11px] px-2 py-0.5 text-[#F5CA12] font-mono underline ml-auto cursor-pointer focus-visible:ring-1 focus-visible:ring-[#F5CA12]"
                    >
                      View Case Study →
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Case Study Detail Modal */}
      {selectedProject && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#032A33]/90 backdrop-blur-md animate-[fadeIn_0.2s_ease-out]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          ref={modalRef}
          tabIndex={-1}
        >
          <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#053E4A] border border-white/20 shadow-2xl p-6 sm:p-10 space-y-8 focus:outline-none">
            
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close case study modal"
              className="absolute top-6 right-6 p-2 text-slate-300 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors focus-visible:ring-2 focus-visible:ring-[#F5CA12] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-3 pr-10">
              <div className="flex items-center gap-2 text-xs font-mono text-[#F5CA12] uppercase tracking-widest font-semibold">
                <span>{selectedProject.category}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedProject.duration} Timeline</span>
              </div>
              <h2 id="case-modal-title" className="text-2xl sm:text-3xl font-extrabold text-white">
                {selectedProject.title}
              </h2>
              <div className="text-sm text-slate-300 font-mono">Reference: {selectedProject.client}</div>
            </div>

            <div className="aspect-video w-full overflow-hidden border border-white/15 bg-slate-900 shadow-inner">
              <img
                src={selectedProject.heroImage}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="p-4 bg-[#F5CA12]/15 border border-[#F5CA12]/30 flex items-center justify-between">
              <div>
                <div className="text-xs uppercase tracking-wider text-[#F5CA12] font-mono font-semibold">Verified Metric</div>
                <div className="text-2xl font-extrabold text-white font-mono mt-0.5">{selectedProject.metric}</div>
                <div className="text-xs text-slate-200">{selectedProject.metricLabel}</div>
              </div>
              <button
                type="button"
                onClick={() => {
                  const proj = selectedProject;
                  setSelectedProject(null);
                  onSelectProjectForQuote({
                    projectReference: proj.title,
                    serviceId: proj.serviceId,
                    serviceName: proj.category
                  });
                }}
                className="px-5 py-2.5 bg-[#F5CA12] hover:bg-[#FFD738] text-[#053E4A] text-xs font-bold uppercase tracking-wider shrink-0 active:scale-95 transition-transform cursor-pointer focus-visible:ring-2 focus-visible:ring-[#F5CA12] shadow-md shadow-[#F5CA12]/20"
              >
                Inquire on Similar
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-white/15">
              <div className="space-y-2">
                <div className="text-xs font-mono uppercase tracking-wider text-slate-300">The Challenge</div>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{selectedProject.challenge}</p>
              </div>
              <div className="space-y-2">
                <div className="text-xs font-mono uppercase tracking-wider text-[#F5CA12]">Our Solution</div>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{selectedProject.solution}</p>
              </div>
              <div className="space-y-2">
                <div className="text-xs font-mono uppercase tracking-wider text-emerald-300">The Outcome</div>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{selectedProject.outcome}</p>
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};

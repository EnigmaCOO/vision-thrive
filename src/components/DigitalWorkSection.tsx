import React, { useState } from 'react';
import { ArrowUpRight, Eye, X, Layers, UserCheck } from 'lucide-react';
import { DIGITAL_PROJECTS, DigitalProjectAsset } from '../data/portfolioRegistry';
import { QuoteDraft } from '../types';
import { StageFrame } from './StageFrame';
import { useBodyScrollLock } from '../motion';

interface DigitalWorkSectionProps {
  onSelectProjectForQuote: (draft: QuoteDraft) => void;
}

export const DigitalWorkSection: React.FC<DigitalWorkSectionProps> = ({ onSelectProjectForQuote }) => {
  const [activeModalProject, setActiveModalProject] = useState<DigitalProjectAsset | null>(null);
  const [mobileToggles, setMobileToggles] = useState<{ [id: string]: boolean }>({});

  useBodyScrollLock(!!activeModalProject);

  const toggleMobileView = (id: string) => {
    setMobileToggles((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleOpenQuote = (project: DigitalProjectAsset) => {
    onSelectProjectForQuote({
      serviceId: 'website-development',
      serviceName: 'Website & Mobile Systems',
      serviceFamily: 'digital-growth',
      projectReference: `${project.title} (${project.roleAndStatus})`
    });
    setActiveModalProject(null);
  };

  return (
    <section id="work" className="py-24 sm:py-32 bg-[#053E4A] border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-6 space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div className="space-y-3 max-w-3xl">
            <div className="text-xs font-mono uppercase tracking-widest text-[#F5CA12]">
              02 · Selected Digital Engineering & Products
            </div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase">
              Web Systems, Portals & Prototypes
            </h2>
            <p className="text-base text-slate-200 leading-relaxed">
              Real screenshots from delivered corporate websites, interactive learning prototypes, and reading systems. Hover or tap each specimen to reveal focused architectural details.
            </p>
          </div>

          <div className="p-3 bg-[#032A33] border border-white/10 text-xs font-mono text-slate-300 max-w-sm">
            <div className="flex items-center gap-2 text-[#F5CA12] font-bold">
              <UserCheck className="w-4 h-4 text-[#F5CA12]" />
              <span>Attribution & Role Integrity</span>
            </div>
            <p className="text-[11px] text-slate-300 mt-1">
              Preserving founder portfolio distinctions (Abdullah Faisal). Projects represent authenticated delivery, prototype, and active development milestones.
            </p>
          </div>
        </div>

        {/* 4 Selected Digital Projects Grid (Generous 2-Column Desktop, Stacked Mobile) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {DIGITAL_PROJECTS.map((project, index) => {
            const isToggledMobile = !!mobileToggles[project.id];

            return (
              <div 
                key={project.id}
                className="group bg-[#032A33]/80 border border-white/10 hover:border-[#F5CA12]/50 transition-all duration-300 flex flex-col justify-between shadow-xl"
              >
                <div>
                  {/* Media Container wrapped in StageFrame with Circular Mask Reveal */}
                  <StageFrame delayMs={index * 70} className="aspect-[16/10] border-x-0 border-t-0 border-b border-white/10">
                    
                    {/* Layer 1: Base Overview Screenshot */}
                    <img 
                      src={project.overviewVariant.src} 
                      alt={`${project.title} - Overview`}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                      referrerPolicy="no-referrer"
                    />

                    {/* Layer 2: Detail Screenshot (Revealed via Circular Mask on Desktop Hover/Focus, or Mobile Toggle) */}
                    <div 
                      className={`absolute inset-0 w-full h-full transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isToggledMobile ? 'opacity-100' : 'opacity-0 md:opacity-100'
                      }`}
                      style={{
                        clipPath: isToggledMobile 
                          ? 'circle(150% at 50% 50%)' 
                          : 'var(--mask-clip, circle(0% at 85% 15%))'
                      }}
                    >
                      <img 
                        src={project.detailVariant.src} 
                        alt={`${project.title} - Focused Detail`}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#032A33]/90 via-transparent to-transparent pointer-events-none" />

                    {/* Role & Status Pill Tag (Clean, honest label) */}
                    <div className="absolute top-4 left-4 z-10 px-3 py-1 bg-[#032A33]/90 backdrop-blur-md border border-white/20 text-[10px] font-mono text-[#F5CA12] uppercase tracking-wider max-w-[85%] truncate">
                      {project.roleAndStatus}
                    </div>

                    {/* Hover Instruction Badge / Touch Switcher */}
                    <div className="absolute bottom-4 right-4 z-10 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleMobileView(project.id)}
                        className="md:hidden px-2.5 py-1 bg-[#053E4A]/95 text-[#F5CA12] border border-white/20 text-[10px] font-mono uppercase tracking-wider"
                      >
                        {isToggledMobile ? 'Show Overview' : 'Show Detail View'}
                      </button>

                      <span className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#032A33]/85 text-slate-300 border border-white/15 text-[10px] font-mono uppercase tracking-wider group-hover:text-[#F5CA12] group-hover:border-[#F5CA12]/40 transition-colors">
                        <Eye className="w-3 h-3 text-[#F5CA12]" />
                        <span>Hover for Detail View</span>
                      </span>
                    </div>
                  </StageFrame>

                  {/* Project Details & Scope */}
                  <div className="p-6 sm:p-8 space-y-4">
                    <div className="space-y-1">
                      <div className="text-xs font-mono text-slate-400">
                        {project.attribution}
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-[#F5CA12] transition-colors">
                        {project.title}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {project.scopeSummary}
                    </p>

                    {/* Observed Caption Trace */}
                    <div className="p-3 bg-white/[0.02] border border-white/5 text-[11px] font-mono text-slate-400">
                      <span className="text-[#F5CA12] font-semibold">Observed Caption:</span> {project.observedCaption}
                    </div>

                    {/* Tech Stack Markers */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.techStack.map((tech, i) => (
                        <span 
                          key={i}
                          className="px-2 py-0.5 bg-[#053E4A] border border-white/10 text-[10px] font-mono text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="p-6 sm:p-8 pt-0 flex items-center justify-between gap-4 border-t border-white/5 mt-4">
                  <button
                    type="button"
                    onClick={() => setActiveModalProject(project)}
                    className="text-xs font-mono uppercase tracking-wider text-slate-300 hover:text-[#F5CA12] transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <Layers className="w-3.5 h-3.5 text-[#F5CA12]" />
                    <span>View Specifications</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleOpenQuote(project)}
                    className="px-4 py-2 bg-white/10 hover:bg-[#F5CA12] text-white hover:text-[#053E4A] text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5 cursor-pointer focus-visible:ring-2 focus-visible:ring-[#F5CA12]"
                  >
                    <span>Request Proposal</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Project Detail Lightbox Modal */}
      {activeModalProject && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-[fadeIn_0.2s_ease-out]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div className="relative w-full max-w-4xl bg-[#053E4A] border border-white/20 p-6 sm:p-10 max-h-[90vh] overflow-y-auto space-y-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
              <div>
                <div className="text-xs font-mono uppercase tracking-widest text-[#F5CA12]">
                  {activeModalProject.roleAndStatus}
                </div>
                <h3 id="project-modal-title" className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                  {activeModalProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveModalProject(null)}
                aria-label="Close project modal"
                className="p-1.5 text-slate-300 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Side-by-side Dual Capture Display */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="text-[11px] font-mono uppercase text-[#F5CA12]">01. Primary Overview</div>
                <div className="aspect-[16/10] bg-[#021F26] border border-white/10 overflow-hidden">
                  <img
                    src={activeModalProject.overviewVariant.src}
                    alt={`${activeModalProject.title} Overview`}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="text-[11px] font-mono uppercase text-[#F5CA12]">02. Focused Detail</div>
                <div className="aspect-[16/10] bg-[#021F26] border border-white/10 overflow-hidden">
                  <img
                    src={activeModalProject.detailVariant.src}
                    alt={`${activeModalProject.title} Detail`}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <div className="text-xs font-mono uppercase tracking-wider text-slate-300 font-bold">
                Delivered Engineering Scope
              </div>
              <ul className="space-y-2">
                {activeModalProject.deliverables.map((deliv, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-200">
                    <span className="w-1.5 h-1.5 bg-[#F5CA12] rounded-full mt-1.5 shrink-0" />
                    <span>{deliv}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 bg-[#032A33] border border-white/10 text-xs text-slate-300 space-y-1">
              <div className="font-bold text-white">Source Integrity & Verification Note:</div>
              <p>
                {activeModalProject.attribution}. We preserve source distinctions between corporate client websites, prototypes in evaluation, and independent applications.
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setActiveModalProject(null)}
                className="text-xs font-mono text-slate-300 hover:text-white cursor-pointer"
              >
                Close Specimen
              </button>
              <button
                type="button"
                onClick={() => handleOpenQuote(activeModalProject)}
                className="px-6 py-2.5 bg-[#F5CA12] text-[#053E4A] hover:bg-[#FFD738] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Initiate Similar Project
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

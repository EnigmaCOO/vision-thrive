import React, { useState } from 'react';
import { ArrowUpRight, ExternalLink, Eye, Sparkles, X, Layers, Code, UserCheck } from 'lucide-react';
import { DIGITAL_PROJECTS, DigitalProjectAsset } from '../data/portfolioRegistry';
import { QuoteDraft } from '../types';
import { StageFrame } from './StageFrame';

interface DigitalWorkSectionProps {
  onSelectProjectForQuote: (draft: QuoteDraft) => void;
}

export const DigitalWorkSection: React.FC<DigitalWorkSectionProps> = ({ onSelectProjectForQuote }) => {
  const [activeModalProject, setActiveModalProject] = useState<DigitalProjectAsset | null>(null);
  const [mobileToggles, setMobileToggles] = useState<{ [id: string]: boolean }>({});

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
    <section id="work" className="py-24 sm:py-32 bg-[var(--paper)] border-t border-[var(--line)] relative">
      <div className="max-w-7xl mx-auto px-6 space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[var(--line)]">
          <div className="space-y-3 max-w-3xl">
            <div className="text-xs font-mono uppercase tracking-widest text-[var(--gold-deep)]">
              02 · Selected Digital Engineering & Products
            </div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[var(--ink)] uppercase">
              Web Systems, Portals & Prototypes
            </h2>
            <p className="text-base text-[var(--body)] leading-relaxed">
              Real screenshots from delivered corporate websites, interactive learning prototypes, and reading systems. Hover or tap each specimen to reveal focused architectural details.
            </p>
          </div>

          <div className="p-3 bg-[var(--bone)] border border-[var(--line)] text-xs font-mono text-[var(--muted)] max-w-sm">
            <div className="flex items-center gap-2 text-[var(--gold-deep)] font-bold">
              <UserCheck className="w-4 h-4 text-[var(--gold-deep)]" />
              <span>Attribution & Role Integrity</span>
            </div>
            <p className="text-[11px] text-[var(--muted)] mt-1">
              Preserving founder portfolio distinctions (Abdullah Faisal). Projects represent authenticated delivery, prototype, and active development milestones.
            </p>
          </div>
        </div>

        {/* 4 Selected Digital Projects Grid (Generous 2-Column Desktop, Stacked Mobile) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {DIGITAL_PROJECTS.map((project) => {
            const isToggledMobile = !!mobileToggles[project.id];

            return (
              <div 
                key={project.id}
                className="group bg-[var(--bone)]/80 border border-[var(--line)] hover:border-[var(--gold)]/50 transition-all duration-300 flex flex-col justify-between shadow-xl"
              >
                <div>
                  {/* Staged media: the capture stands in a window on a lit ground */}
                  <div className="relative border-b border-[var(--line)]">
                    <StageFrame label={project.clientOrProduct} className="aspect-[16/10]">
                    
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
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--bone)]/90 via-transparent to-transparent pointer-events-none" />
                    </StageFrame>

                    {/* Role & Status Pill Tag (Clean, honest label) */}
                    <div className="absolute top-4 left-4 z-10 px-3 py-1 bg-[var(--bone)]/90 backdrop-blur-md border border-[var(--line-strong)] text-[10px] font-mono text-[var(--gold-deep)] uppercase tracking-wider max-w-[85%] truncate">
                      {project.roleAndStatus}
                    </div>

                    {/* Hover Instruction Badge / Touch Switcher */}
                    <div className="absolute bottom-4 right-4 z-10 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleMobileView(project.id)}
                        className="md:hidden px-2.5 py-1 bg-[var(--paper)]/95 text-[var(--gold-deep)] border border-[var(--line-strong)] text-[10px] font-mono uppercase tracking-wider"
                      >
                        {isToggledMobile ? 'Show Overview' : 'Show Detail View'}
                      </button>

                      <span className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 bg-[var(--bone)]/85 text-[var(--muted)] border border-[var(--line-strong)] text-[10px] font-mono uppercase tracking-wider group-hover:text-[var(--gold-deep)] group-hover:border-[var(--gold)]/40 transition-colors">
                        <Eye className="w-3 h-3 text-[var(--gold-deep)]" />
                        <span>Hover for Detail View</span>
                      </span>
                    </div>
                  </div>

                  {/* Project Details & Scope */}
                  <div className="p-6 sm:p-8 space-y-4">
                    <div className="space-y-1">
                      <div className="text-xs font-mono text-[var(--muted)]">
                        {project.attribution}
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-[var(--ink)] group-hover:text-[var(--gold-deep)] transition-colors">
                        {project.title}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
                      {project.scopeSummary}
                    </p>

                    {/* Observed Caption Trace */}
                    <div className="p-3 bg-[var(--bone)] border border-[var(--line)] text-[11px] font-mono text-[var(--muted)]">
                      <span className="text-[var(--gold-deep)] font-semibold">Observed Caption:</span> {project.observedCaption}
                    </div>

                    {/* Tech Stack Markers */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.techStack.map((tech, i) => (
                        <span 
                          key={i}
                          className="px-2 py-0.5 bg-[var(--paper)] border border-[var(--line)] text-[10px] font-mono text-[var(--muted)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="p-6 sm:p-8 pt-0 flex items-center justify-between gap-4 border-t border-[var(--line)] mt-4">
                  <button
                    type="button"
                    onClick={() => setActiveModalProject(project)}
                    className="text-xs font-mono uppercase tracking-wider text-[var(--muted)] hover:text-[var(--gold-deep)] transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <Layers className="w-3.5 h-3.5 text-[var(--gold-deep)]" />
                    <span>View Specifications</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleOpenQuote(project)}
                    className="px-4 py-2 bg-[var(--bone)] hover:bg-[var(--gold)] text-[var(--ink)] hover:text-[var(--on-gold)] text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5 cursor-pointer focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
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
          <div className="relative w-full max-w-4xl bg-[var(--paper)] border border-[var(--line-strong)] p-6 sm:p-10 max-h-[90vh] overflow-y-auto space-y-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[var(--line)]">
              <div>
                <div className="text-xs font-mono uppercase tracking-widest text-[var(--gold-deep)]">
                  {activeModalProject.roleAndStatus}
                </div>
                <h3 id="project-modal-title" className="text-2xl sm:text-3xl font-extrabold text-[var(--ink)] mt-1">
                  {activeModalProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveModalProject(null)}
                aria-label="Close project modal"
                className="p-1.5 text-[var(--muted)] hover:text-[var(--ink)] bg-[var(--bone)] hover:bg-[var(--line-strong)] rounded-full transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Side-by-side Dual Capture Display */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="text-[11px] font-mono uppercase text-[var(--gold-deep)]">01. Primary Overview</div>
                <div className="aspect-[16/10] bg-[var(--ink)] border border-[var(--line)] overflow-hidden">
                  <img
                    src={activeModalProject.overviewVariant.src}
                    alt={`${activeModalProject.title} Overview`}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="text-[11px] font-mono uppercase text-[var(--gold-deep)]">02. Focused Detail</div>
                <div className="aspect-[16/10] bg-[var(--ink)] border border-[var(--line)] overflow-hidden">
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
              <div className="text-xs font-mono uppercase tracking-wider text-[var(--muted)] font-bold">
                Delivered Engineering Scope
              </div>
              <ul className="space-y-2">
                {activeModalProject.deliverables.map((deliv, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-[var(--body)]">
                    <span className="w-1.5 h-1.5 bg-[var(--gold)] rounded-full mt-1.5 shrink-0" />
                    <span>{deliv}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 bg-[var(--bone)] border border-[var(--line)] text-xs text-[var(--muted)] space-y-1">
              <div className="font-bold text-[var(--ink)]">Source Integrity & Verification Note:</div>
              <p>
                {activeModalProject.attribution}. We preserve source distinctions between corporate client websites, prototypes in evaluation, and independent applications.
              </p>
            </div>

            <div className="pt-4 border-t border-[var(--line)] flex items-center justify-between">
              <button
                type="button"
                onClick={() => setActiveModalProject(null)}
                className="text-xs font-mono text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
              >
                Close Specimen
              </button>
              <button
                type="button"
                onClick={() => handleOpenQuote(activeModalProject)}
                className="px-6 py-2.5 bg-[var(--gold)] text-[var(--on-gold)] hover:bg-[var(--gold-hover)] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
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

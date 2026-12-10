import React, { useState } from 'react';
import { ArrowUpRight, ShieldCheck, CheckCircle2, ChevronRight, Layers, Eye } from 'lucide-react';
import { ASSETS } from '../assets';
import { QuoteDraft } from '../types';
import { RevealGroup } from '../motion/RevealGroup';

interface PcbFlagshipSectionProps {
  onOpenQuoteWithDraft: (draft: QuoteDraft) => void;
}

interface StepItem {
  id: string;
  stepNumber: string;
  phase: string;
  title: string;
  image: string;
  aspect: string;
  observedCaption: string;
  specNotes: string[];
}

const FLAGSHIP_STEPS: StepItem[] = [
  {
    id: 'detail',
    stepNumber: '01',
    phase: 'Object / Detail',
    title: 'Sculptural Body & Plinth Architecture',
    image: ASSETS.trophyT002,
    aspect: 'aspect-[3/4]',
    observedCaption: 'Beveled optical crystal trophy monolith with gold-plated star insignia on ceremonial plinth.',
    specNotes: [
      'High-refraction K9 optical crystal body',
      '24k gold-plated cast brass emblem',
      'Ceremonial weighted plinth with felt dampeners'
    ]
  },
  {
    id: 'context',
    stepNumber: '02',
    phase: 'Event Context',
    title: 'Pre-Match Captains Unveiling',
    image: ASSETS.trophyT003,
    aspect: 'aspect-[16/10]',
    observedCaption: 'Series captains flanking the ceremonial trophy during the pre-match media unveiling.',
    specNotes: [
      'Broadcast-calibrated matte & gloss contrasts',
      'Balanced mass for two-handed podium presentation',
      'Pre-match press conference centerpiece'
    ]
  },
  {
    id: 'presentation',
    stepNumber: '03',
    phase: 'Podium Presentation',
    title: 'Championship Presentation Ceremony',
    image: ASSETS.trophyT005,
    aspect: 'aspect-[16/10]',
    observedCaption: 'On-stage tournament presentation ceremony handing the sculpted trophy to the winning captain.',
    specNotes: [
      'Delivered turnkey to venue stadium',
      'Flawless structural integrity under celebration',
      'Verified physical delivery by Vision Thrive'
    ]
  }
];

export const PcbFlagshipSection: React.FC<PcbFlagshipSectionProps> = ({ onOpenQuoteWithDraft }) => {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const currentStep = FLAGSHIP_STEPS[activeStepIndex];

  const handleDiscussBespokeAward = () => {
    onOpenQuoteWithDraft({
      serviceId: 'gifts-awards-trophies',
      serviceName: 'Corporate Gifts, Awards & Trophies',
      serviceFamily: 'creative-production',
      projectReference: 'Pakistan Cricket Board Bespoke Trophies'
    });
  };

  return (
    <section id="flagship" className="py-24 sm:py-32 bg-[var(--paper)] border-t border-[var(--line)] relative">
      <div className="max-w-7xl mx-auto px-6 space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[var(--line)]">
          <div className="space-y-4 max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[var(--gold-deep)]">
              <ShieldCheck className="w-4 h-4 text-[var(--gold-deep)]" />
              <span>05 · Flagship Delivery Proof · Scope Verified</span>
            </div>
            
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[var(--ink)] uppercase">
              Trophies for Pakistan Cricket Board
            </h2>
            
            <p className="text-xl sm:text-2xl text-[var(--gold-deep)] font-semibold">
              Designed, manufactured and delivered by Vision Thrive.
            </p>

            <p className="text-sm sm:text-base text-[var(--body)] leading-relaxed">
              From initial architectural silhouette concepts and 5-axis metal fabrication to hand-cut optical crystal polishing and white-glove stadium delivery. Every trophy is engineered to command international broadcast presence.
            </p>
          </div>

          <div className="space-y-3 shrink-0">
            <button
              type="button"
              onClick={handleDiscussBespokeAward}
              className="w-full sm:w-auto px-6 py-3.5 bg-[var(--gold)] hover:bg-[var(--gold-hover)] text-[var(--on-gold)] font-extrabold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 shadow-lg shadow-black/20 cursor-pointer focus-visible:ring-2 focus-visible:ring-[var(--gold)] active:scale-95"
            >
              <span>Discuss a Bespoke Award</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <div className="text-[11px] font-mono text-[var(--muted)]">
              Turnkey fabrication · Master 1:1 prototype included
            </div>
          </div>
        </div>

        {/* Verification & Event Mapping Disclosure Banner */}
        <div className="p-4 bg-[var(--bone)] border border-[var(--line)] text-xs text-[var(--muted)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-2 h-2 bg-[var(--gold)] shrink-0" />
            <span>
              <strong className="text-[var(--ink)]">Evidence Register:</strong> Owner confirms Vision Thrive designed, manufactured and delivered PCB trophies. Exact tournament titles and years are pending event mapping; photographs shown are authentic specimens.
            </span>
          </div>
          <span className="text-[11px] font-mono text-[var(--gold-deep)] uppercase tracking-wider shrink-0">
            Preserving Source Integrity
          </span>
        </div>

        {/* 3-Part Editorial Sequence Stage (Interactive Desktop Switcher / Stacked Mobile) */}
        <div className="space-y-8">
          
          {/* Step Selector Tabs (Desktop/Tablet) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3" role="tablist" aria-label="PCB Trophy Case Study Sequence">
            {FLAGSHIP_STEPS.map((step, idx) => {
              const isActive = activeStepIndex === idx;
              return (
                <button
                  key={step.id}
                  onClick={() => setActiveStepIndex(idx)}
                  role="tab"
                  aria-selected={isActive}
                  className={`p-4 text-left border transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                    isActive
                      ? 'bg-[var(--bone)] border-[var(--gold)] shadow-lg shadow-black/30'
                      : 'bg-[var(--bone)]/50 border-[var(--line)] hover:border-[var(--line-strong)] hover:bg-[var(--bone)]/80'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className={isActive ? 'text-[var(--gold-deep)] font-bold' : 'text-[var(--muted)]'}>
                      Phase {step.stepNumber}
                    </span>
                    <span className="text-[var(--muted)] uppercase tracking-widest text-[10px]">
                      {step.phase}
                    </span>
                  </div>
                  <div className="text-sm font-bold text-[var(--ink)] leading-snug">
                    {step.title}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Step Feature Display */}
          <RevealGroup className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[var(--bone)]/80 border border-[var(--line-strong)] p-6 sm:p-10 shadow-2xl">
            
            {/* Visual Media Pane (Crop intact, unclipped human and trophy elements) */}
            <div className="lg:col-span-7 relative bg-[var(--ink)] overflow-hidden border border-[var(--line)] group">
              <div className="w-full max-h-[580px] flex items-center justify-center p-2 bg-[var(--ink)]">
                <img
                  src={currentStep.image}
                  alt={currentStep.observedCaption}
                  className="w-full h-full max-h-[560px] object-contain transition-transform duration-500 group-hover:scale-102"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Observed Caption Stamp */}
              <div className="p-3 bg-[var(--bone)]/90 border-t border-[var(--line)] text-xs font-mono text-[var(--muted)] flex items-center justify-between gap-2">
                <span className="truncate">{currentStep.observedCaption}</span>
                <span className="text-[10px] text-[var(--gold-deep)] shrink-0 font-bold uppercase">Specimen {currentStep.stepNumber}</span>
              </div>
            </div>

            {/* Narrative & Technical Discipline Specs */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <div className="text-xs font-mono uppercase tracking-widest text-[var(--gold-deep)]">
                  {currentStep.phase} Analysis
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[var(--ink)] tracking-tight">
                  {currentStep.title}
                </h3>
                <p className="text-sm text-[var(--body)] leading-relaxed pt-2">
                  {currentStep.observedCaption}
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-[var(--line)]">
                <div className="text-xs font-mono uppercase tracking-wider text-[var(--muted)] font-bold">
                  Verified Manufacturing Standards
                </div>
                <ul className="space-y-2.5">
                  {currentStep.specNotes.map((note, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs text-[var(--body)]">
                      <CheckCircle2 className="w-4 h-4 text-[var(--gold-deep)] shrink-0 mt-0.5" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[var(--line)] flex items-center justify-between gap-4">
                <div className="text-xs font-mono text-[var(--muted)]">
                  Step {activeStepIndex + 1} of {FLAGSHIP_STEPS.length}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveStepIndex((prev) => (prev > 0 ? prev - 1 : FLAGSHIP_STEPS.length - 1))}
                    aria-label="Previous trophy phase"
                    className="px-3 py-1.5 bg-[var(--bone)] hover:bg-[var(--line-strong)] text-[var(--ink)] text-xs font-mono cursor-pointer transition-colors"
                  >
                    ← Prev
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveStepIndex((prev) => (prev + 1) % FLAGSHIP_STEPS.length)}
                    aria-label="Next trophy phase"
                    className="px-3 py-1.5 bg-[var(--gold)] text-[var(--on-gold)] hover:bg-[var(--gold-hover)] text-xs font-mono font-bold cursor-pointer transition-colors"
                  >
                    Next Phase →
                  </button>
                </div>
              </div>

            </div>

          </RevealGroup>

        </div>

      </div>
    </section>
  );
};

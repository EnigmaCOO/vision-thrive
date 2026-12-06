import React, { useState } from 'react';
import { ArrowUpRight, ShieldCheck, CheckCircle2, ChevronRight, Layers, Eye } from 'lucide-react';
import { ASSETS } from '../assets';
import { QuoteDraft } from '../types';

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
    <section id="flagship" className="py-24 sm:py-32 bg-[#053E4A] border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-6 space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-white/10">
          <div className="space-y-4 max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#F5CA12]">
              <ShieldCheck className="w-4 h-4 text-[#F5CA12]" />
              <span>Flagship Delivery Proof · Scope Verified</span>
            </div>
            
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white uppercase">
              Trophies for Pakistan Cricket Board
            </h2>
            
            <p className="text-xl sm:text-2xl text-[#F5CA12] font-semibold">
              Designed, manufactured and delivered by Vision Thrive.
            </p>

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              From initial architectural silhouette concepts and 5-axis metal fabrication to hand-cut optical crystal polishing and white-glove stadium delivery. Every trophy is engineered to command international broadcast presence.
            </p>
          </div>

          <div className="space-y-3 shrink-0">
            <button
              type="button"
              onClick={handleDiscussBespokeAward}
              className="w-full sm:w-auto px-6 py-3.5 bg-[#F5CA12] hover:bg-[#FFD738] text-[#053E4A] font-extrabold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 shadow-lg shadow-black/20 cursor-pointer focus-visible:ring-2 focus-visible:ring-[#F5CA12] active:scale-95"
            >
              <span>Discuss a Bespoke Award</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <div className="text-[11px] font-mono text-slate-300">
              Turnkey fabrication · Master 1:1 prototype included
            </div>
          </div>
        </div>

        {/* Verification & Event Mapping Disclosure Banner */}
        <div className="p-4 bg-[#032A33] border border-white/10 text-xs text-slate-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-2 h-2 bg-[#F5CA12] shrink-0" />
            <span>
              <strong className="text-white">Evidence Register:</strong> Owner confirms Vision Thrive designed, manufactured and delivered PCB trophies. Exact tournament titles and years are pending event mapping; photographs shown are authentic specimens.
            </span>
          </div>
          <span className="text-[11px] font-mono text-[#F5CA12] uppercase tracking-wider shrink-0">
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
                      ? 'bg-[#032A33] border-[#F5CA12] shadow-lg shadow-black/30'
                      : 'bg-[#032A33]/50 border-white/10 hover:border-white/20 hover:bg-[#032A33]/80'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className={isActive ? 'text-[#F5CA12] font-bold' : 'text-slate-400'}>
                      Phase {step.stepNumber}
                    </span>
                    <span className="text-slate-400 uppercase tracking-widest text-[10px]">
                      {step.phase}
                    </span>
                  </div>
                  <div className="text-sm font-bold text-white leading-snug">
                    {step.title}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Step Feature Display */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#032A33]/80 border border-white/15 p-6 sm:p-10 shadow-2xl">
            
            {/* Visual Media Pane (Crop intact, unclipped human and trophy elements) */}
            <div className="lg:col-span-7 relative bg-[#021F26] overflow-hidden border border-white/10 group">
              <div className="w-full max-h-[580px] flex items-center justify-center p-2 bg-[#021F26]">
                <img
                  src={currentStep.image}
                  alt={currentStep.observedCaption}
                  className="w-full h-full max-h-[560px] object-contain transition-transform duration-500 group-hover:scale-102"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Observed Caption Stamp */}
              <div className="p-3 bg-[#032A33]/90 border-t border-white/10 text-xs font-mono text-slate-300 flex items-center justify-between gap-2">
                <span className="truncate">{currentStep.observedCaption}</span>
                <span className="text-[10px] text-[#F5CA12] shrink-0 font-bold uppercase">Specimen {currentStep.stepNumber}</span>
              </div>
            </div>

            {/* Narrative & Technical Discipline Specs */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <div className="text-xs font-mono uppercase tracking-widest text-[#F5CA12]">
                  {currentStep.phase} Analysis
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {currentStep.title}
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed pt-2">
                  {currentStep.observedCaption}
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-white/10">
                <div className="text-xs font-mono uppercase tracking-wider text-slate-300 font-bold">
                  Verified Manufacturing Standards
                </div>
                <ul className="space-y-2.5">
                  {currentStep.specNotes.map((note, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-[#F5CA12] shrink-0 mt-0.5" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                <div className="text-xs font-mono text-slate-400">
                  Step {activeStepIndex + 1} of {FLAGSHIP_STEPS.length}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveStepIndex((prev) => (prev > 0 ? prev - 1 : FLAGSHIP_STEPS.length - 1))}
                    aria-label="Previous trophy phase"
                    className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-mono cursor-pointer transition-colors"
                  >
                    ← Prev
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveStepIndex((prev) => (prev + 1) % FLAGSHIP_STEPS.length)}
                    aria-label="Next trophy phase"
                    className="px-3 py-1.5 bg-[#F5CA12] text-[#053E4A] hover:bg-[#FFD738] text-xs font-mono font-bold cursor-pointer transition-colors"
                  >
                    Next Phase →
                  </button>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { Header } from './components/Header';
import { EditorialHeroStage } from './components/EditorialHeroStage';
import { ClientMarquee } from './components/ClientMarquee';
import { PcbFlagshipSection } from './components/PcbFlagshipSection';
import { GovernmentTenders3DSection } from './components/GovernmentTenders3DSection';
import { DigitalWorkSection } from './components/DigitalWorkSection';
import { PaidMediaProofSection } from './components/PaidMediaProofSection';
import { ReadingReveal } from './components/ReadingReveal';
import { ServicesSection } from './components/ServicesSection';
import { CatalogSection } from './components/CatalogSection';
import { CreativePhysicsPlayground } from './components/CreativePhysicsPlayground';
import { OfficesSection } from './components/OfficesSection';
import { Footer } from './components/Footer';
import { QuoteEngineModal } from './components/QuoteEngineModal';
import { BlueprintDrawer } from './components/BlueprintDrawer';
import { QuoteDraft } from './types';
import { SmoothScroll } from './motion/SmoothScroll';

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [blueprintOpen, setBlueprintOpen] = useState(false);
  const [quoteDraft, setQuoteDraft] = useState<QuoteDraft | undefined>(undefined);

  const handleOpenQuoteWithDraft = (draft: QuoteDraft) => {
    setQuoteDraft(draft);
    setQuoteOpen(true);
  };

  const handleGenericOpenQuote = () => {
    setQuoteDraft({
      serviceId: 'digital-marketing',
      serviceName: 'Digital Marketing & Paid Media',
      serviceFamily: 'digital-growth'
    });
    setQuoteOpen(true);
  };

  const handleToggleTheme = () => {
    const nextTheme = !isDark;
    setIsDark(nextTheme);
    if (nextTheme) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <div className={`min-h-screen bg-[#053E4A] text-slate-100 ${isDark ? 'dark' : ''} selection:bg-[#F5CA12] selection:text-[#053E4A]`}>
      {/* Inertia scrolling (fine pointers only, off under reduced motion) */}
      <SmoothScroll />

      {/* 1. Global Navigation Top Bar */}
      <Header
        onOpenQuote={handleGenericOpenQuote}
        onOpenBlueprint={() => setBlueprintOpen(true)}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
      />

      {/* Main Experience Stream */}
      <main>
        {/* 1. Opening: Oversized Editorial Typography, Proposition & Scroll-Linked Angular Trophy Mask */}
        <EditorialHeroStage
          onOpenQuote={handleGenericOpenQuote}
          onOpenQuoteWithDraft={handleOpenQuoteWithDraft}
        />

        {/* 2. Client Recognition: Restrained Marquee of 15 Confirmed Client Names with Pause Control */}
        <ClientMarquee />

        {/* 3. Flagship Delivery Proof: Trophies for Pakistan Cricket Board (3-Part Sequence) */}
        <PcbFlagshipSection
          onOpenQuoteWithDraft={handleOpenQuoteWithDraft}
        />

        {/* 4. 3D Cinematic Showcase: Completed Government Tenders for First-Class Stadiums (28 Venues) */}
        <GovernmentTenders3DSection
          onOpenQuoteWithDraft={handleOpenQuoteWithDraft}
        />

        {/* 5. Selected Digital Work: ESS, HPL, Legend Labs, Rellio with Masked Reveals & Founder Attribution */}
        <DigitalWorkSection
          onSelectProjectForQuote={handleOpenQuoteWithDraft}
        />

        {/* 6. Google Ads Evidence: One Verified Source Report + Three Creative Examples */}
        <PaidMediaProofSection
          onOpenQuoteWithDraft={handleOpenQuoteWithDraft}
        />

        {/* 5. Editorial Strategic Thesis */}
        <section className="py-24 sm:py-32 px-6 max-w-5xl mx-auto border-t border-white/10">
          <div className="text-xs font-mono uppercase tracking-widest text-[#F5CA12] mb-4">
            Strategic Operating Model
          </div>
          <ReadingReveal
            text="We discard conventional agency silos to operate as an integrated technical powerhouse. By uniting precision performance marketing, bespoke React web systems, photorealistic architectural CGI, and certified enterprise hardware procurement across three continents, we deliver verified commercial outcomes without communication friction."
            className="text-2xl sm:text-3xl md:text-4xl font-extrabold leading-snug tracking-tight text-white"
          />
        </section>

        {/* 6. Pinned Horizontal Services Scene across 4 Families & 9 Divisions */}
        <ServicesSection
          onSelectServiceWithDraft={handleOpenQuoteWithDraft}
        />

        {/* 7. Curated Photographic Awards Collection & Prototyping Protocols */}
        <CatalogSection
          onSelectCatalogItemWithDraft={handleOpenQuoteWithDraft}
        />

        {/* 8. Tangible Large-Sprite Brand Physics (Matter.js Style) */}
        <CreativePhysicsPlayground />

        {/* 9. Global Tri-Continental Hubs (NY, DXB, LHE) with Real-Time Clocks & FAQs */}
        <OfficesSection />
      </main>

      {/* 10. Quiet Footer */}
      <Footer
        onOpenQuote={handleGenericOpenQuote}
        onOpenBlueprint={() => setBlueprintOpen(true)}
      />

      {/* Verified Interactive Overlays */}
      <QuoteEngineModal
        isOpen={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        draft={quoteDraft}
      />

      <BlueprintDrawer
        isOpen={blueprintOpen}
        onClose={() => setBlueprintOpen(false)}
      />
    </div>
  );
}

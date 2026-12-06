import React, { useState } from 'react';
import { Header } from './components/Header';
import { ServiceHero } from './components/ServiceHero';
import { CinematicBand } from './components/CinematicBand';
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
  const [isDark, setIsDark] = useState(false);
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
    <div className={`min-h-screen bg-[var(--paper)] text-[var(--ink)] ${isDark ? 'dark' : ''} selection:bg-[var(--gold)] selection:text-[var(--on-gold)]`}>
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
        {/* 1. Opening: the offer, stated first, with the eleven disciplines rotating */}
        <ServiceHero
          onOpenQuote={handleGenericOpenQuote}
          onOpenQuoteWithDraft={handleOpenQuoteWithDraft}
        />

        {/* 2. Full-bleed showreel: the cut from white page to black film */}
        <CinematicBand />

        {/* 3. Client recognition */}
        <ClientMarquee />

        {/* 4. THE SPINE: all service families and divisions */}
        <ServicesSection
          onSelectServiceWithDraft={handleOpenQuoteWithDraft}
        />

        {/* 5. Proof that the services ship: web systems and products */}
        <DigitalWorkSection
          onSelectProjectForQuote={handleOpenQuoteWithDraft}
        />

        {/* 6. Proof for paid media: one verified report plus the capture archive */}
        <PaidMediaProofSection
          onOpenQuoteWithDraft={handleOpenQuoteWithDraft}
        />

        {/* 7. Proof for manufacturing: awards collection and protocols */}
        <CatalogSection
          onSelectCatalogItemWithDraft={handleOpenQuoteWithDraft}
        />

        {/* 8. Flagship commission, now a proof point rather than the headline */}
        <PcbFlagshipSection
          onOpenQuoteWithDraft={handleOpenQuoteWithDraft}
        />

        {/* 9. Public-sector delivery record, likewise demoted to evidence */}
        <GovernmentTenders3DSection
          onOpenQuoteWithDraft={handleOpenQuoteWithDraft}
        />

        {/* 10. Editorial thesis */}
        <section className="py-24 sm:py-32 px-6 max-w-5xl mx-auto border-t border-[var(--line)]">
          <div className="text-xs font-mono uppercase tracking-widest text-[var(--gold-deep)] mb-4">
            Strategic Operating Model
          </div>
          <ReadingReveal
            text="We discard conventional agency silos to operate as an integrated technical powerhouse. By uniting precision performance marketing, bespoke React web systems, photorealistic architectural CGI, and certified enterprise hardware procurement across three continents, we deliver verified commercial outcomes without communication friction."
            className="text-2xl sm:text-3xl md:text-4xl font-extrabold leading-snug tracking-tight text-[var(--ink)]"
          />
        </section>

        {/* 11. Brand physics */}
        <CreativePhysicsPlayground />

        {/* 12. Global hubs */}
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

import React, { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { BlueprintDrawer } from './components/BlueprintDrawer';
import { ChatWidget } from './components/ChatWidget';
import { QuoteProvider, useQuote } from './app/quote';
import { Navigation } from './app/Navigation';
import { SmoothScroll } from './motion/SmoothScroll';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { WorkPage } from './pages/WorkPage';
import { ProofPage } from './pages/ProofPage';
import { TrophiesPage } from './pages/TrophiesPage';
import { TendersPage } from './pages/TendersPage';
import { StudioPage } from './pages/StudioPage';
import { ContactPage } from './pages/ContactPage';

/**
 * Phase A of docs/landing-redesign-plan.md: the single 30-screen page is now
 * eight routes. No section changed — only where it lives.
 */

const Shell: React.FC<{
  isDark: boolean;
  onToggleTheme: () => void;
}> = ({ isDark, onToggleTheme }) => {
  const { openQuote } = useQuote();
  const [blueprintOpen, setBlueprintOpen] = useState(false);

  return (
    <>
      <SmoothScroll />
      <Navigation />

      <Header />

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/proof" element={<ProofPage />} />
          <Route path="/trophies" element={<TrophiesPage />} />
          <Route path="/tenders" element={<TendersPage />} />
          <Route path="/studio" element={<StudioPage />} />
          <Route path="/contact" element={<ContactPage />} />
          {/* Unknown paths show the homepage rather than a dead end. */}
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>

      <Footer
        onOpenQuote={() => openQuote()}
        onOpenBlueprint={() => setBlueprintOpen(true)}
        isDark={isDark}
        onToggleTheme={onToggleTheme}
      />

      <BlueprintDrawer isOpen={blueprintOpen} onClose={() => setBlueprintOpen(false)} />
      <ChatWidget />
    </>
  );
};

export default function App() {
  const [isDark, setIsDark] = useState(false);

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
    <BrowserRouter>
      <div
        className={`min-h-screen bg-[var(--paper)] text-[var(--ink)] ${
          isDark ? 'dark' : ''
        } selection:bg-[var(--gold)] selection:text-[var(--on-gold)]`}
      >
        <QuoteProvider>
          <Shell isDark={isDark} onToggleTheme={handleToggleTheme} />
        </QuoteProvider>
      </div>
    </BrowserRouter>
  );
}

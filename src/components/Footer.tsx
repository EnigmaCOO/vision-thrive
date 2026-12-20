import React from 'react';
import { ArrowUp, ArrowUpRight, Moon, Sun } from 'lucide-react';
import { Link } from 'react-router-dom';
import { StarMark } from './StarMark';

interface FooterProps {
  onOpenQuote: () => void;
  onOpenBlueprint: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenQuote, onOpenBlueprint, isDark, onToggleTheme }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[var(--bone)] text-[var(--muted)] border-t border-[var(--line)] pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-6 space-y-16">
        
        {/* Top Call to Action Banner */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-16 border-b border-[var(--line)]">
          <div className="space-y-3 max-w-2xl">
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[var(--ink)] tracking-tight">
              Ready to Accelerate Your Market Velocity?
            </h3>
            <p className="text-base text-[var(--muted)]">
              Engage our strategic and technical leadership across New York, Dubai, or Lahore. We respond within 24 hours.
            </p>
          </div>
          <button
            onClick={onOpenQuote}
            className="px-8 py-4 bg-[var(--gold)] hover:bg-[var(--gold-hover)] text-[var(--on-gold)] font-bold text-xs uppercase tracking-wider shrink-0 transition-all flex items-center justify-center gap-2 active:scale-95 shadow-lg shadow-black/20 cursor-pointer focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
          >
            <span>Request Proposal</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-xs">
          
          {/* Col 1: Brand & Overview */}
          <div className="space-y-4 col-span-2 md:col-span-1">
            <div className="flex items-center">
              <StarMark label="Vision Thrive" className="h-11 text-[var(--ink)]" />
            </div>
            <p className="text-[var(--muted)] leading-relaxed text-xs">
              A cinematic, multi-disciplinary growth and production engine uniting advertising, web engineering, 3D architectural CGI, and technical procurement.
            </p>
            <div className="font-mono text-[var(--gold-deep)]/90 text-[11px] tracking-wider">
              USA · UAE · PAKISTAN
            </div>
          </div>

          {/* Col 2: Four Families */}
          <div className="space-y-3">
            <div className="font-mono uppercase tracking-wider text-[var(--body)]">Services</div>
            <ul className="space-y-2">
              <li><Link to="/services/digital-marketing" className="hover:text-[var(--gold-deep)] transition-colors">Digital Marketing & Paid Ads</Link></li>
              <li><Link to="/services/website-app-development" className="hover:text-[var(--gold-deep)] transition-colors">Website & App Development</Link></li>
              <li><Link to="/services/ecommerce-development" className="hover:text-[var(--gold-deep)] transition-colors">Ecommerce Development</Link></li>
              <li><Link to="/services/branding" className="hover:text-[var(--gold-deep)] transition-colors">Branding & Identity</Link></li>
              <li><Link to="/services/printing-packaging" className="hover:text-[var(--gold-deep)] transition-colors">Printing & Packaging</Link></li>
              <li><Link to="/services/corporate-gifts-awards-trophies" className="hover:text-[var(--gold-deep)] transition-colors">Trophies, Awards & Gifts</Link></li>
              <li><Link to="/services/3d-visualization" className="hover:text-[var(--gold-deep)] transition-colors">3D Visualization & CGI</Link></li>
              <li><Link to="/services/technical-procurement" className="hover:text-[var(--gold-deep)] transition-colors">Procurement & Tenders</Link></li>
            </ul>
          </div>

          {/* Col 3: Hubs & Operations */}
          <div className="space-y-3">
            <div className="font-mono uppercase tracking-wider text-[var(--body)]">Verified Work & Hubs</div>
            <ul className="space-y-2">
              <li><Link to="/work" className="hover:text-[var(--gold-deep)] transition-colors">Digital Engineering & Portals</Link></li>
              <li><Link to="/proof" className="hover:text-[var(--gold-deep)] transition-colors">Google Ads Performance Evidence</Link></li>
              <li><Link to="/trophies" className="hover:text-[var(--gold-deep)] transition-colors">PCB Flagship Trophies</Link></li>
              <li><Link to="/tenders" className="hover:text-[var(--gold-deep)] transition-colors">Government Stadium Tenders (28 Venues)</Link></li>
              <li><Link to="/contact" className="hover:text-[var(--gold-deep)] transition-colors">New York (Americas HQ)</Link></li>
              <li><Link to="/contact" className="hover:text-[var(--gold-deep)] transition-colors">Dubai (MENA Operations)</Link></li>
              <li><Link to="/contact" className="hover:text-[var(--gold-deep)] transition-colors">Lahore (Engineering Labs)</Link></li>
              <li>
                <button onClick={onOpenBlueprint} className="hover:text-[var(--gold-deep)] transition-colors text-left cursor-pointer">
                  Execution Blueprint
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Direct Inquiries */}
          <div className="space-y-3">
            <div className="font-mono uppercase tracking-wider text-[var(--body)]">Inquiries</div>
            <div className="space-y-1.5 font-mono">
              <div className="text-[var(--muted)]">General & RFQ:</div>
              <a href="mailto:contact@visionthrive.com" className="text-[var(--ink)] hover:text-[var(--gold-deep)] transition-colors block">
                contact@visionthrive.com
              </a>
            </div>
            <div className="space-y-1.5 font-mono pt-2">
              <div className="text-[var(--muted)]">Direct Office Lines:</div>
              <div>NY: +1 (212) 890-4120</div>
              <div>DXB: +971 4 582 9900</div>
            </div>
          </div>

        </div>

        {/* Bottom Line */}
        <div className="pt-8 border-t border-[var(--line)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--muted)]">
          <div>
            © {new Date().getFullYear()} Vision Thrive Corporation. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-[var(--muted)] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[var(--muted)] transition-colors">Terms of Engagement</a>
            {/* Moved here from the top bar, which now carries one action. */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="flex items-center gap-1.5 hover:text-[var(--gold-deep)] transition-colors"
            >
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span>{isDark ? 'Light mode' : 'Dark mode'}</span>
            </button>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 hover:text-[var(--gold-deep)] transition-colors"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};

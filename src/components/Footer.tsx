import React from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { ASSETS } from '../assets';

interface FooterProps {
  onOpenQuote: () => void;
  onOpenBlueprint: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenQuote, onOpenBlueprint }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#032A33] text-slate-300 border-t border-white/10 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-6 space-y-16">
        
        {/* Top Call to Action Banner */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-16 border-b border-white/10">
          <div className="space-y-3 max-w-2xl">
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Ready to Accelerate Your Market Velocity?
            </h3>
            <p className="text-base text-slate-300">
              Engage our strategic and technical leadership across New York, Dubai, or Lahore. We respond within 24 hours.
            </p>
          </div>
          <button
            onClick={onOpenQuote}
            className="px-8 py-4 bg-[#F5CA12] hover:bg-[#FFD738] text-[#053E4A] font-bold text-xs uppercase tracking-wider shrink-0 transition-all flex items-center justify-center gap-2 active:scale-95 shadow-lg shadow-black/20 cursor-pointer focus-visible:ring-2 focus-visible:ring-[#F5CA12]"
          >
            <span>Request Proposal</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-xs">
          
          {/* Col 1: Brand & Overview */}
          <div className="space-y-4 col-span-2 md:col-span-1">
            <div className="flex items-center gap-3">
              <img
                src={ASSETS.officialLogo}
                alt="Vision Thrive Official Logo"
                className="w-10 h-10 object-contain rounded-md bg-[#053E4A] p-1 border border-white/15"
              />
              <span className="text-lg font-black text-white tracking-wider uppercase">Vision Thrive</span>
            </div>
            <p className="text-slate-300 leading-relaxed text-xs">
              A cinematic, multi-disciplinary growth and production engine uniting advertising, web engineering, 3D architectural CGI, and technical procurement.
            </p>
            <div className="font-mono text-[#F5CA12]/90 text-[11px] tracking-wider">
              USA · UAE · PAKISTAN
            </div>
          </div>

          {/* Col 2: Four Families */}
          <div className="space-y-3">
            <div className="font-mono uppercase tracking-wider text-slate-200">Capabilities</div>
            <ul className="space-y-2">
              <li><a href="#services" className="hover:text-[#F5CA12] transition-colors">Digital Growth & Paid Media</a></li>
              <li><a href="#services" className="hover:text-[#F5CA12] transition-colors">Website & Mobile Systems</a></li>
              <li><a href="#services" className="hover:text-[#F5CA12] transition-colors">Ecommerce Architecture</a></li>
              <li><a href="#services" className="hover:text-[#F5CA12] transition-colors">Creative Studio & Branding</a></li>
              <li><a href="#services" className="hover:text-[#F5CA12] transition-colors">Printing & Packaging</a></li>
              <li><a href="#catalog" className="hover:text-[#F5CA12] transition-colors">Corporate Awards & Gifts</a></li>
              <li><a href="#services" className="hover:text-[#F5CA12] transition-colors">Architecture & CGI</a></li>
              <li><a href="#services" className="hover:text-[#F5CA12] transition-colors">Technical Procurement</a></li>
            </ul>
          </div>

          {/* Col 3: Hubs & Operations */}
          <div className="space-y-3">
            <div className="font-mono uppercase tracking-wider text-slate-200">Verified Work & Hubs</div>
            <ul className="space-y-2">
              <li><a href="#flagship" className="hover:text-[#F5CA12] transition-colors font-semibold text-[#F5CA12]">PCB Flagship Trophies</a></li>
              <li><a href="#tenders" className="hover:text-[#F5CA12] transition-colors font-semibold text-[#F5CA12]">Government Stadium Tenders (28 Venues)</a></li>
              <li><a href="#work" className="hover:text-[#F5CA12] transition-colors">Digital Engineering & Portals</a></li>
              <li><a href="#paid-media" className="hover:text-[#F5CA12] transition-colors">Google Ads Performance Evidence</a></li>
              <li><a href="#offices" className="hover:text-[#F5CA12] transition-colors">New York (Americas HQ)</a></li>
              <li><a href="#offices" className="hover:text-[#F5CA12] transition-colors">Dubai (MENA Operations)</a></li>
              <li><a href="#offices" className="hover:text-[#F5CA12] transition-colors">Lahore (Engineering Labs)</a></li>
              <li>
                <button onClick={onOpenBlueprint} className="hover:text-[#F5CA12] transition-colors text-left cursor-pointer">
                  Execution Blueprint
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Direct Inquiries */}
          <div className="space-y-3">
            <div className="font-mono uppercase tracking-wider text-slate-200">Inquiries</div>
            <div className="space-y-1.5 font-mono">
              <div className="text-slate-500">General & RFQ:</div>
              <a href="mailto:contact@visionthrive.com" className="text-white hover:text-[#F5CA12] transition-colors block">
                contact@visionthrive.com
              </a>
            </div>
            <div className="space-y-1.5 font-mono pt-2">
              <div className="text-slate-500">Direct Office Lines:</div>
              <div>NY: +1 (212) 890-4120</div>
              <div>DXB: +971 4 582 9900</div>
            </div>
          </div>

        </div>

        {/* Bottom Line */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} Vision Thrive Corporation. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Terms of Engagement</a>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 hover:text-[#F5CA12] transition-colors"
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

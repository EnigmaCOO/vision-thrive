import React, { useState } from 'react';
import { X, FileText, ShieldCheck } from 'lucide-react';

interface BlueprintDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const BLUEPRINT_SECTIONS = [
  {
    title: '1. Recommended Direction',
    content: `Build an editorial, motion-led public website with React, TypeScript and Node.js, deployed to Google Cloud Run. Use semantic web components for search discovery, accessibility, content editing and conversion. Develop a separate React Native mobile product only when its user journeys justify one.

The business objective is qualified enquiries across marketing, technology, creative production, built-environment services and procurement. The website makes that breadth understandable within a few seconds, then leads each visitor to relevant work and a service-specific enquiry.`
  },
  {
    title: '2. Buzz Reference Audit & Motion Evidence',
    content: `Source-level audit of buzzinteractive.co:
• Cinematic hero: polygon to full-screen video reveal with GSAP ScrollTrigger.
• Typography: stagger, skew and reading masks on headings.
• Continuous client strip marquee with pause-on-hover/focus.
• Selected work cards with preview and layered labels.
• Services: spatial sequencing and responsive simplification across 4 core families.
• Footer: Matter.js-inspired physics playground with draggable discipline bodies.`
  },
  {
    title: '3. Service Architecture & 4 Families',
    content: `• Digital Growth: Digital Marketing & Paid Media, Website & Mobile Systems, Ecommerce Solutions.
• Creative & Production: Creative Studio & Brand Identity, Printing & Large-Format Branding, Corporate Gifts, Awards & Trophies.
• Architecture & Visualization: Architecture & Town Planning, 3D Architectural Visualization & CGI Animation.
• Technical Solutions & Procurement: Discovery, technology sourcing, RFQ/RFP support, public-sector procurement support, solution architecture and lifecycle coordination.`
  },
  {
    title: '4. Experience & Page System',
    content: `• Homepage sequence: sticky header, static digital-marketing-led H1 with quick intake, client marquee, showcase reel, 4-family capabilities, verified case studies, awards catalog, interactive physics playground, global hubs, and quiet footer.
• Strict Top Bar Contract: 1-line brand wordmark, 4–5 single-line navigation links, and 1 primary action button.
• Responsive breakpoints: 320px–1920px with full 1440px desktop baseline presence.`
  },
  {
    title: '5. Production Architecture',
    content: `• Full-stack Node.js Express server running with Vite middleware in development and static bundle in production.
• Durable persistence for incoming enquiries and specification attachments.
• MIME-type and 20MB file size validation on server-side endpoints.
• Closed-loop receipt IDs (VT-YYYY-XXXX) and hub routing to NY, Dubai, or Lahore.`
  },
  {
    title: '6. Delivery Roadmap & Decision Gates',
    content: `• Week 1: Scope, assets and technical proof.
• Week 2: Art direction and motion prototype.
• Weeks 3–4: Shared system and editorial templates.
• Weeks 5–6: Conversion, durable persistence, and integrations.
• Week 7: Motion polish and performance tuning.
• Week 8: Launch readiness and accessibility audits.
• Weeks 9–10: Stabilization and deployment handover.`
  },
  {
    title: '7. Acceptance & Operational Quality',
    content: `• Performance targets: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 at 75th percentile.
• Accessibility baseline: WCAG 2.1 AA keyboard paths, focus return, Escape dismissal, labeled inputs, and readable contrast.
• Zero-broken-image policy with styled fallback containers.
• Dual-theme support (Dark Obsidian & Crisp Ivory Light).`
  },
  {
    title: '8. AI Studio Build Sequence',
    content: `Incremental verifiable milestones:
1. Foundation: scaffold TypeScript, semantic tokens, route layout.
2. Experience: header, navigation, footer, responsive layout.
3. Motion & Assets: signature interactions, build-managed assets, reduced motion.
4. Conversion: durable enquiry persistence, attachment handling, receipt generation.`
  },
  {
    title: '9. Inputs & Governance Check',
    content: `• Brand: SVG logos, fonts, licenses, and verified photography.
• Proof: Portfolio assets, verified case-study metrics, and genuine credentials.
• Operations: Confirmed office addresses, direct routing owner, and SLA commitments.
• Editorial: Procurement copy, standardized counts, and legal review.`
  },
  {
    title: '10. Evidence Register & Status',
    content: `Confirmed Scope & Attribution Status:
• Pakistan Cricket Board Trophies: Owner confirmed Vision Thrive designed, manufactured and delivered PCB trophies. Tournament names, seasons, and photo-to-event assignments are pending owner mapping.
• Government Tenders Completed: 6 federal sports infrastructure tenders delivered across 28 First-Class venues nationwide (254 total manufactured units: 8 manual 2000kg rollers, 12 electric 24" mowers, 22 PE 100x120ft covers, 104 canvas 20x80ft covers, 52 sight screens, and 56 polyamide fielding nets). Full specifications and venue schedules verified against original tender document scans.
• Digital Work: 4 real projects (ESS, HPL, Legend Labs, Rellio) credited to Abdullah Faisal founder portfolio with exact delivery/prototype statuses. Composite slide image_1bbe15de.png is strictly excluded.
• Islamabad United: T094 trophy is catalogued separately from national board commissions.
• Client Directory: 15 relationship entries from portfolio PDF; Sandoll & University Kia rendered as clean text names pending vector assets.
• Reference implementation: buzzinteractive.co source-level stylesheet and interaction inspect.`
  }
];

export const BlueprintDrawer: React.FC<BlueprintDrawerProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState(0);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-end bg-black/80 backdrop-blur-md animate-[fadeIn_0.2s_ease-out]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="blueprint-drawer-title"
    >
      <div className="w-full max-w-2xl h-full bg-[var(--paper)] border-l border-[var(--line-strong)] shadow-2xl p-6 sm:p-10 flex flex-col justify-between overflow-y-auto">
        
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between pb-6 border-b border-[var(--line)]">
            <div className="flex items-center gap-2.5">
              <FileText className="w-5 h-5 text-[var(--gold-deep)]" />
              <div>
                <div className="text-xs font-mono uppercase tracking-widest text-[var(--gold-deep)]">
                  Platform Blueprint (All 10 Sections)
                </div>
                <h3 id="blueprint-drawer-title" className="text-lg sm:text-xl font-bold text-[var(--ink)]">
                  Vision Thrive Execution Architecture
                </h3>
              </div>
            </div>
            <button
              onClick={onClose}
              aria-label="Close blueprint drawer"
              className="p-1.5 text-[var(--muted)] hover:text-[var(--ink)] bg-[var(--bone)] hover:bg-[var(--line-strong)] rounded-full transition-colors focus-visible:ring-2 focus-visible:ring-[var(--gold)] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Section Tabs (All 10 sections) */}
          <div className="flex flex-wrap gap-1.5 border-b border-[var(--line)] pb-4" role="tablist">
            {BLUEPRINT_SECTIONS.map((sec, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                role="tab"
                aria-selected={activeTab === idx}
                className={`px-2.5 py-1 text-[11px] font-mono transition-colors cursor-pointer ${
                  activeTab === idx
                    ? 'bg-[var(--gold)] text-[var(--on-gold)] font-bold shadow-sm'
                    : 'bg-[var(--bone)] text-[var(--muted)] hover:text-[var(--ink)] border border-[var(--line)]'
                }`}
              >
                {sec.title.split('.')[0]}
              </button>
            ))}
          </div>

          {/* Active Content */}
          <div className="space-y-4">
            <h4 className="text-xl font-bold text-[var(--ink)]">
              {BLUEPRINT_SECTIONS[activeTab].title}
            </h4>
            <div className="p-5 bg-[var(--bone)]/80 border border-[var(--line)] text-xs sm:text-sm text-[var(--body)] leading-relaxed font-sans whitespace-pre-line">
              {BLUEPRINT_SECTIONS[activeTab].content}
            </div>
          </div>

          {/* Evidence Boundary Note */}
          <div className="p-4 bg-[var(--bone)] border border-[var(--gold)]/30 text-xs text-[var(--muted)] space-y-1">
            <div className="font-bold text-[var(--gold-deep)] flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Evidence Register & Standards</span>
            </div>
            <p>
              Incorporating the 73-page brief specifications and the source audit of buzzinteractive.co.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-6 border-t border-[var(--line)] flex items-center justify-between text-xs text-[var(--muted)] font-mono">
          <span>Vision Thrive © 2026</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[var(--bone)] hover:bg-[var(--gold)] hover:text-[var(--on-gold)] text-[var(--ink)] font-sans uppercase tracking-wider text-xs transition-colors cursor-pointer"
          >
            Close Viewer
          </button>
        </div>

      </div>
    </div>
  );
};

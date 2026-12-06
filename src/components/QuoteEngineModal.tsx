import React, { useState, useEffect, useRef } from 'react';
import { X, Check, ArrowRight, Upload, FileCheck, Sparkles, AlertCircle, RefreshCw, Paperclip } from 'lucide-react';
import confetti from 'canvas-confetti';
import { ServiceFamily, QuoteFormData, AttachmentFileState, QuoteDraft } from '../types';
import { SERVICES } from '../data/content';
import { useBodyScrollLock } from '../motion';

interface QuoteEngineModalProps {
  isOpen: boolean;
  onClose: () => void;
  draft?: QuoteDraft;
}

const BUDGET_OPTIONS = [
  'Under $5,000',
  '$5,000 – $10,000',
  '$10,000 – $25,000',
  '$25,000 – $75,000',
  '$75,000+',
  'Not sure yet / Flexible'
];

const TIMELINE_OPTIONS = [
  'Urgent (< 3 Weeks)',
  '1 to 2 Months',
  'Quarterly Initiative (3–6 Months)',
  'Annual Retainer / RFP Contract',
  'Flexible'
];

// Map any service name or ID to canonical family
function getFamilyForService(serviceNameOrId: string): ServiceFamily {
  const match = SERVICES.find((s) => s.id === serviceNameOrId || s.name === serviceNameOrId);
  return match ? match.family : 'digital-growth';
}

export const QuoteEngineModal: React.FC<QuoteEngineModalProps> = ({
  isOpen,
  onClose,
  draft
}) => {
  useBodyScrollLock(isOpen);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedReceipt, setSubmittedReceipt] = useState<string | null>(null);
  const [serverTimestamp, setServerTimestamp] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [attachments, setAttachments] = useState<AttachmentFileState[]>([]);

  const modalRef = useRef<HTMLDivElement>(null);
  const previouslyFocusedElement = useRef<HTMLElement | null>(null);

  const [formData, setFormData] = useState<QuoteFormData>({
    serviceFamily: 'digital-growth',
    serviceName: 'Digital Marketing & Paid Media',
    serviceId: 'digital-marketing',
    productId: undefined,
    projectReference: undefined,
    organization: '',
    fullName: '',
    email: '',
    phone: '',
    office: 'Dubai',
    budgetRange: '$10,000 – $25,000',
    timeline: '1 to 2 Months',
    projectBrief: '',
    attachments: [],
    privacyConsent: false,
    marketingConsent: false
  });

  // Reset and synchronize draft on modal open
  useEffect(() => {
    if (isOpen) {
      previouslyFocusedElement.current = document.activeElement as HTMLElement;
      modalRef.current?.focus();

      // Reset submission state on each new open
      setSubmittedReceipt(null);
      setFormError(null);
      setStep(1);

      if (draft) {
        const initialService = draft.serviceName || 'Digital Marketing & Paid Media';
        const family = draft.serviceFamily || getFamilyForService(initialService);
        setFormData({
          serviceFamily: family,
          serviceName: initialService,
          serviceId: draft.serviceId || 'digital-marketing',
          productId: draft.productId,
          projectReference: draft.projectReference,
          organization: '',
          fullName: '',
          email: draft.email || '',
          phone: '',
          office: 'Dubai',
          budgetRange: '$10,000 – $25,000',
          timeline: '1 to 2 Months',
          projectBrief: draft.projectReference ? `Referencing project: ${draft.projectReference}` : draft.productId ? `Catalog item reference: ${draft.productId}` : '',
          attachments: [],
          privacyConsent: false,
          marketingConsent: false
        });
      }

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    } else if (previouslyFocusedElement.current) {
      previouslyFocusedElement.current.focus();
    }
  }, [isOpen, draft, onClose]);

  if (!isOpen) return null;

  // Handle service selection and automatically sync family
  const handleServiceSelect = (serviceName: string) => {
    const family = getFamilyForService(serviceName);
    const serviceObj = SERVICES.find((s) => s.name === serviceName);
    setFormData((prev) => ({
      ...prev,
      serviceName,
      serviceId: serviceObj?.id || prev.serviceId,
      serviceFamily: family
    }));
  };

  // Real File Upload to Server Endpoint
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];

    // File size check: 20MB limit
    if (file.size > 20 * 1024 * 1024) {
      setFormError('Attachment exceeds the 20 MB size limit.');
      return;
    }

    const newAttState: AttachmentFileState = {
      file,
      name: file.name,
      size: file.size,
      type: file.type || 'application/octet-stream',
      status: 'uploading'
    };

    setAttachments((prev) => [...prev, newAttState]);
    setFormError(null);

    // Read base64 and dispatch to /api/attachments
    try {
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const base64Data = (reader.result as string).split(',')[1];
          const res = await fetch('/api/attachments', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              fileName: file.name,
              mimeType: file.type,
              size: file.size,
              base64Data
            })
          });

          if (!res.ok) {
            const errData = await res.json().catch(() => ({}));
            throw new Error(errData.error || 'Server rejected file upload.');
          }

          const data = await res.json();
          setAttachments((prev) =>
            prev.map((item) =>
              item.file === file
                ? { ...item, status: 'uploaded', serverFileId: data.fileId }
                : item
            )
          );
        } catch (uploadErr: any) {
          setAttachments((prev) =>
            prev.map((item) =>
              item.file === file
                ? { ...item, status: 'failed', error: uploadErr.message || 'Upload failed' }
                : item
            )
          );
        }
      };
      reader.readAsDataURL(file);
    } catch (err: any) {
      setAttachments((prev) =>
        prev.map((item) =>
          item.file === file
            ? { ...item, status: 'failed', error: err.message || 'Read error' }
            : item
        )
      );
    }
  };

  const handleNext = () => {
    setFormError(null);
    if (step === 1) {
      if (!formData.serviceName) {
        setFormError('Please select a service focus.');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (!formData.fullName.trim()) {
        setFormError('Please enter your full name.');
        return;
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        setFormError('Please enter a valid email address.');
        return;
      }
      if (!formData.phone.trim()) {
        setFormError('Please provide a telephone or direct WhatsApp contact number.');
        return;
      }
      setStep(3);
    }
  };

  // Real Server Enquiry Submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!formData.privacyConsent) {
      setFormError('You must agree to the processing consent to submit your enquiry.');
      return;
    }

    if (!formData.projectBrief.trim()) {
      setFormError('Please provide a brief summary of your requirements.');
      return;
    }

    setIsSubmitting(true);

    try {
      const serverPayload = {
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        organization: formData.organization.trim(),
        phone: formData.phone.trim(),
        serviceName: formData.serviceName,
        serviceFamily: formData.serviceFamily,
        serviceId: formData.serviceId,
        productId: formData.productId,
        projectReference: formData.projectReference,
        office: formData.office,
        budgetRange: formData.budgetRange,
        timeline: formData.timeline,
        projectBrief: formData.projectBrief.trim(),
        attachments: attachments
          .filter((a) => a.status === 'uploaded')
          .map((a) => ({ fileId: a.serverFileId, name: a.name, size: a.size })),
        privacyConsent: formData.privacyConsent,
        marketingConsent: formData.marketingConsent
      };

      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(serverPayload)
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || 'Server error persisting enquiry.');
      }

      const result = await res.json();
      setSubmittedReceipt(result.receiptId);
      setServerTimestamp(result.timestamp);
      setIsSubmitting(false);

      confetti({
        particleCount: 90,
        spread: 65,
        origin: { y: 0.6 },
        colors: ['#F5CA12', '#FFD738', '#053E4A', '#FFFFFF']
      });
    } catch (err: any) {
      console.error('Submission failed:', err);
      setIsSubmitting(false);
      setFormError(err.message || 'Unable to connect to server. Please verify your connection.');
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-[fadeIn_0.2s_ease-out]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      ref={modalRef}
      tabIndex={-1}
    >
      <div className="relative w-full max-w-2xl bg-[#053E4A] border border-white/20 shadow-2xl p-6 sm:p-10 flex flex-col max-h-[90vh] overflow-y-auto focus:outline-none">
        
        {/* Top Header */}
        <div className="flex items-center justify-between pb-6 border-b border-white/10">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-[#F5CA12]">
              Verified Intake Protocol
            </div>
            <h3 id="quote-modal-title" className="text-xl sm:text-2xl font-bold text-white mt-1">
              Initiate Engagement with Vision Thrive
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close quote modal"
            className="p-1.5 text-slate-300 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors focus-visible:ring-2 focus-visible:ring-[#F5CA12] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submittedReceipt ? (
          /* Real Verified Server Confirmation */
          <div className="py-10 text-center space-y-6 animate-[fadeIn_0.3s_ease-out]">
            <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
              <Check className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <h4 className="text-2xl font-bold text-white">Enquiry Persisted & Receipt Issued</h4>
              <p className="text-sm text-slate-200 max-w-md mx-auto">
                Your submission has been securely written to system storage and routed to the <span className="text-[#F5CA12] font-semibold">{formData.office}</span> strategic hub.
              </p>
            </div>

            <div className="p-4 bg-[#032A33] border border-white/10 inline-block text-left font-mono text-xs text-slate-200 space-y-1">
              <div><span className="text-slate-400">Durable Receipt Ref:</span> <span className="text-[#F5CA12] font-bold">{submittedReceipt}</span></div>
              <div><span className="text-slate-400">Server Timestamp:</span> {serverTimestamp || new Date().toISOString()}</div>
              <div><span className="text-slate-400">Service Division:</span> {formData.serviceName}</div>
              <div><span className="text-slate-400">Assigned Hub:</span> Vision Thrive {formData.office}</div>
              <div><span className="text-slate-400">Contact Email:</span> {formData.email}</div>
              {attachments.filter(a => a.status === 'uploaded').length > 0 && (
                <div><span className="text-slate-400">Attachments Stored:</span> {attachments.filter(a => a.status === 'uploaded').length} File(s)</div>
              )}
            </div>

            <div className="pt-4">
              <button
                type="button"
                onClick={onClose}
                className="px-8 py-3 bg-[#F5CA12] text-[#053E4A] text-xs font-bold uppercase tracking-wider hover:bg-[#FFD738] transition-colors cursor-pointer"
              >
                Close Intake
              </button>
            </div>
          </div>
        ) : (
          /* Multi-Step Intake Form */
          <form onSubmit={handleSubmit} className="py-6 space-y-6">
            
            {/* Step Indicators */}
            <div className="flex items-center justify-between text-xs font-mono text-slate-300 pb-2">
              <span className={step >= 1 ? 'text-[#F5CA12] font-semibold' : ''}>01. Discipline</span>
              <span className="text-slate-500">———</span>
              <span className={step >= 2 ? 'text-[#F5CA12] font-semibold' : ''}>02. Contact</span>
              <span className="text-slate-500">———</span>
              <span className={step >= 3 ? 'text-[#F5CA12] font-semibold' : ''}>03. Scope & Files</span>
            </div>

            {formError && (
              <div className="p-3 bg-red-500/10 border border-red-500/30 text-red-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            {/* Step 1: Discipline & Hub */}
            {step === 1 && (
              <div className="space-y-4 animate-[fadeIn_0.2s_ease-out]">
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-200">
                  Select Primary Service Focus
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {SERVICES.map((srv) => (
                    <button
                      key={srv.id}
                      type="button"
                      onClick={() => handleServiceSelect(srv.name)}
                      className={`p-3 text-left text-xs font-medium border transition-colors flex items-center justify-between cursor-pointer focus-visible:ring-2 focus-visible:ring-[#F5CA12] ${
                        formData.serviceName === srv.name
                          ? 'border-[#F5CA12] bg-[#F5CA12]/20 text-white font-bold'
                          : 'border-white/10 bg-[#032A33]/70 text-slate-200 hover:border-white/30'
                      }`}
                    >
                      <span>{srv.name}</span>
                      {formData.serviceName === srv.name && <Check className="w-3.5 h-3.5 text-[#F5CA12] shrink-0" />}
                    </button>
                  ))}
                </div>

                <div className="pt-2">
                  <label className="block text-xs font-mono uppercase tracking-wider text-slate-200 mb-2">
                    Designated Coordination Hub
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['New York', 'Dubai', 'Lahore'] as const).map((hub) => (
                      <button
                        key={hub}
                        type="button"
                        onClick={() => setFormData({ ...formData, office: hub })}
                        className={`p-2.5 text-center text-xs font-medium border transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-[#F5CA12] ${
                          formData.office === hub
                            ? 'border-[#F5CA12] bg-[#F5CA12] text-[#053E4A] font-bold'
                            : 'border-white/10 bg-[#032A33]/70 text-slate-200 hover:border-white/30'
                        }`}
                      >
                        {hub}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Contact Details */}
            {step === 2 && (
              <div className="space-y-4 animate-[fadeIn_0.2s_ease-out]">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="quote-fullname" className="block text-xs font-mono uppercase tracking-wider text-slate-200 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="quote-fullname"
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="Jane Doe"
                      className="w-full bg-[#032A33] border border-white/15 px-4 py-2.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#F5CA12]"
                    />
                  </div>
                  <div>
                    <label htmlFor="quote-email" className="block text-xs font-mono uppercase tracking-wider text-slate-200 mb-1.5">
                      Corporate / Direct Email *
                    </label>
                    <input
                      id="quote-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="jane@company.com"
                      className="w-full bg-[#032A33] border border-white/15 px-4 py-2.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#F5CA12]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="quote-phone" className="block text-xs font-mono uppercase tracking-wider text-slate-200 mb-1.5">
                      Phone / Direct WhatsApp *
                    </label>
                    <input
                      id="quote-phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+1 (555) 000-0000"
                      className="w-full bg-[#032A33] border border-white/15 px-4 py-2.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#F5CA12]"
                    />
                  </div>
                  <div>
                    <label htmlFor="quote-org" className="block text-xs font-mono uppercase tracking-wider text-slate-200 mb-1.5">
                      Organization / Company (Optional)
                    </label>
                    <input
                      id="quote-org"
                      type="text"
                      value={formData.organization}
                      onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                      placeholder="e.g. Apex Global Corp"
                      className="w-full bg-[#032A33] border border-white/15 px-4 py-2.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#F5CA12]"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Scope, Attachments & Disclaimers */}
            {step === 3 && (
              <div className="space-y-4 animate-[fadeIn_0.2s_ease-out]">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="quote-budget" className="block text-xs font-mono uppercase tracking-wider text-slate-200 mb-1.5">
                      Budget Parameters
                    </label>
                    <select
                      id="quote-budget"
                      value={formData.budgetRange}
                      onChange={(e) => setFormData({ ...formData, budgetRange: e.target.value })}
                      className="w-full bg-[#032A33] border border-white/15 px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#F5CA12] cursor-pointer"
                    >
                      {BUDGET_OPTIONS.map((b) => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="quote-timeline" className="block text-xs font-mono uppercase tracking-wider text-slate-200 mb-1.5">
                      Timeline Target
                    </label>
                    <select
                      id="quote-timeline"
                      value={formData.timeline}
                      onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                      className="w-full bg-[#032A33] border border-white/15 px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#F5CA12] cursor-pointer"
                    >
                      {TIMELINE_OPTIONS.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="quote-brief" className="block text-xs font-mono uppercase tracking-wider text-slate-200 mb-1.5">
                    Project Requirements / Tender Brief *
                  </label>
                  <textarea
                    id="quote-brief"
                    rows={3}
                    required
                    value={formData.projectBrief}
                    onChange={(e) => setFormData({ ...formData, projectBrief: e.target.value })}
                    placeholder="Provide scope overview, quantities, or technical requirements..."
                    className="w-full bg-[#032A33] border border-white/15 p-3 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#F5CA12]"
                  />
                </div>

                {/* Real Server Attachment Upload Component */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-slate-200 mb-1.5">
                    Specification Documents (PDF, DWG, ZIP, JPG, PNG up to 20MB)
                  </label>
                  <div className="border border-dashed border-white/20 p-4 text-center bg-[#032A33]/50 hover:bg-[#032A33]/80 transition-colors relative">
                    <input
                      type="file"
                      id="quote-file-input"
                      onChange={handleFileChange}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                      aria-label="Upload specification file"
                    />
                    <Upload className="w-5 h-5 text-[#F5CA12] mx-auto mb-1.5" />
                    <span className="text-xs text-slate-200">Click to choose attachment for server storage</span>
                    <span className="block text-[10px] text-slate-400 mt-0.5">Dispatched to backend disk persistence upon selection</span>
                  </div>

                  {attachments.length > 0 && (
                    <div className="mt-2.5 space-y-1.5">
                      {attachments.map((att, i) => (
                        <div key={i} className="text-xs font-mono p-2 bg-[#032A33] border border-white/10 flex items-center justify-between">
                          <div className="flex items-center gap-2 truncate">
                            <Paperclip className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span className="text-slate-200 truncate">{att.name}</span>
                            <span className="text-slate-400 text-[10px]">({Math.round(att.size / 1024)} KB)</span>
                          </div>
                          <div>
                            {att.status === 'uploading' && (
                              <span className="text-[#F5CA12] flex items-center gap-1 text-[11px]">
                                <RefreshCw className="w-3 h-3 animate-spin" /> Uploading...
                              </span>
                            )}
                            {att.status === 'uploaded' && (
                              <span className="text-emerald-400 flex items-center gap-1 text-[11px]">
                                <FileCheck className="w-3 h-3" /> Stored
                              </span>
                            )}
                            {att.status === 'failed' && (
                              <span className="text-red-400 text-[11px]">Failed</span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Consent & Privacy per Approved Brief */}
                <div className="pt-2 space-y-2 border-t border-white/10">
                  <div className="flex items-start gap-2.5">
                    <input
                      type="checkbox"
                      id="privacy-consent"
                      required
                      checked={formData.privacyConsent}
                      onChange={(e) => setFormData({ ...formData, privacyConsent: e.target.checked })}
                      className="w-4 h-4 mt-0.5 text-[#F5CA12] accent-[#F5CA12] bg-[#032A33] border-white/20 cursor-pointer"
                    />
                    <label htmlFor="privacy-consent" className="text-xs text-slate-200 select-none leading-relaxed">
                      I consent to the collection and processing of my enquiry information in accordance with Vision Thrive privacy terms. *
                    </label>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <input
                      type="checkbox"
                      id="marketing-consent"
                      checked={formData.marketingConsent}
                      onChange={(e) => setFormData({ ...formData, marketingConsent: e.target.checked })}
                      className="w-4 h-4 mt-0.5 text-[#F5CA12] accent-[#F5CA12] bg-[#032A33] border-white/20 cursor-pointer"
                    />
                    <label htmlFor="marketing-consent" className="text-xs text-slate-300 select-none leading-relaxed">
                      Optional: Receive periodic market briefings and technical capability releases.
                    </label>
                  </div>
                  <div className="text-[11px] text-slate-400 font-mono pt-1">
                    Confidential scoping protocol. Mutual NDA agreement available upon request.
                  </div>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="pt-4 border-t border-white/10 flex items-center justify-between">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep((prev) => (prev - 1) as any)}
                  className="px-4 py-2 text-xs font-mono text-slate-300 hover:text-white cursor-pointer"
                >
                  ← Back
                </button>
              ) : (
                <div />
              )}

              {step < 3 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-6 py-2.5 bg-[#F5CA12] text-[#053E4A] text-xs font-bold uppercase tracking-wider hover:bg-[#FFD738] transition-colors flex items-center gap-2 active:scale-95 cursor-pointer focus-visible:ring-2 focus-visible:ring-[#F5CA12]"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-2.5 bg-[#F5CA12] text-[#053E4A] text-xs font-bold uppercase tracking-wider hover:bg-[#FFD738] transition-colors flex items-center gap-2 active:scale-95 disabled:opacity-50 cursor-pointer focus-visible:ring-2 focus-visible:ring-[#F5CA12]"
                >
                  <span>{isSubmitting ? 'Transmitting to Server...' : 'Submit Request'}</span>
                  <Sparkles className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

          </form>
        )}

      </div>
    </div>
  );
};

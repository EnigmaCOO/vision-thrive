import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUp, Mail, MessageCircle, RotateCcw, X } from 'lucide-react';
import { StarMark } from './StarMark';
import { sendLead } from '../app/leads';
import { CONTACT, mailtoLink, whatsappLink } from '../app/contact';
import { onOpenChat } from '../app/chat';

/**
 * The lead chat, after Buzz Interactive's: a bubble bottom-right, and a
 * scripted conversation that asks one thing at a time. It is not a live
 * chat and does not pretend to be — every message it collects is delivered
 * through Netlify Forms (src/app/leads.ts) to the team's inbox, and the
 * visitor can carry on over WhatsApp or email straight away.
 *
 * Three paths, matching what people actually arrive for:
 *   business -> name, service, budget, contact, note
 *   careers  -> name, role, portfolio, contact
 *   other    -> name, message, contact
 */

type Intent = 'business' | 'careers' | 'other';

type StepId =
  | 'intent'
  | 'name'
  | 'service'
  | 'budget'
  | 'role'
  | 'portfolio'
  | 'message'
  | 'contact'
  | 'note'
  | 'sending'
  | 'done'
  | 'failed';

interface Msg {
  from: 'bot' | 'user';
  text: string;
}

interface Step {
  ask: (a: Answers) => string;
  chips?: string[];
  input?: { placeholder: string; kind: 'text' | 'contact' | 'long' };
  optional?: boolean;
}

type Answers = Partial<Record<'intent' | 'name' | 'service' | 'budget' | 'role' | 'portfolio' | 'message' | 'contact' | 'note', string>>;

const INTENT_CHIPS: Record<string, Intent> = {
  'Grow my business 🚀': 'business',
  'Join the team 💼': 'careers',
  'Something else 💬': 'other'
};

const STEPS: Partial<Record<StepId, Step>> = {
  intent: {
    ask: () => 'How can we help you today?',
    chips: Object.keys(INTENT_CHIPS)
  },
  name: {
    ask: (a) =>
      a.intent === 'careers'
        ? "We're always looking for sharp people. What's your name?"
        : "Great — let's get the basics out of the way. What's your name?",
    input: { placeholder: 'Your name', kind: 'text' }
  },
  service: {
    ask: (a) => `Nice to meet you, ${first(a.name)}. What do you need help with?`,
    chips: [
      'Website or app',
      'Branding & design',
      'Meta / TikTok / Google ads',
      'SEO',
      'Video & 3D',
      'Trophies & awards',
      'Procurement / tenders',
      'Not sure yet'
    ]
  },
  budget: {
    ask: () => 'Roughly what budget are you working with?',
    chips: ['Under $1,000', '$1,000 – $5,000', '$5,000 – $10,000', '$10,000+', 'Not sure yet']
  },
  role: {
    ask: (a) => `Thanks, ${first(a.name)}. Which area are you in?`,
    chips: ['Design', 'Video & motion', 'Development', 'Marketing & ads', 'Sales', 'Other']
  },
  portfolio: {
    ask: () => 'Got a portfolio, LinkedIn or CV link? Paste it here, or skip.',
    input: { placeholder: 'https://…', kind: 'text' },
    optional: true
  },
  message: {
    ask: (a) => `Sure, ${first(a.name)}. What would you like to ask us?`,
    input: { placeholder: 'Type your message', kind: 'long' }
  },
  contact: {
    ask: () => "What's the best email or WhatsApp number to reach you on?",
    input: { placeholder: 'you@company.com or +92 300 1234567', kind: 'contact' }
  },
  note: {
    ask: () => 'Anything else we should know? A link, a deadline, a competitor you admire — or skip.',
    input: { placeholder: 'Optional', kind: 'long' },
    optional: true
  }
};

const FLOW: Record<Intent, StepId[]> = {
  business: ['name', 'service', 'budget', 'contact', 'note'],
  careers: ['name', 'role', 'portfolio', 'contact'],
  other: ['name', 'message', 'contact']
};

const first = (name?: string) => (name || '').trim().split(/\s+/)[0] || 'there';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[\d\s\-()]{7,20}$/;

const INTENT_LABEL: Record<Intent, string> = {
  business: 'New business',
  careers: 'Careers',
  other: 'General question'
};

/** Human-readable summary, used for the inbox, WhatsApp and email. */
const summarise = (a: Answers) =>
  [
    `${INTENT_LABEL[(a.intent as Intent) || 'other']} — via visionthrive.co chat`,
    a.name && `Name: ${a.name}`,
    a.contact && `Contact: ${a.contact}`,
    a.service && `Needs: ${a.service}`,
    a.budget && `Budget: ${a.budget}`,
    a.role && `Area: ${a.role}`,
    a.portfolio && `Portfolio: ${a.portfolio}`,
    a.message && `Message: ${a.message}`,
    a.note && `Note: ${a.note}`
  ]
    .filter(Boolean)
    .join('\n');

const TEASER_KEY = 'vt-chat-teaser-dismissed';

export const ChatWidget: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [step, setStep] = useState<StepId>('intent');
  const [answers, setAnswers] = useState<Answers>({});
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState('');
  const [error, setError] = useState<string | null>(null);

  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const started = useRef(false);

  // The teaser bubble, once per visit, after the visitor has had a look.
  useEffect(() => {
    if (sessionStorage.getItem(TEASER_KEY)) return;
    const t = window.setTimeout(() => setTeaser(true), 4000);
    return () => window.clearTimeout(t);
  }, []);

  const botSay = useCallback((text: string, then?: () => void) => {
    setTyping(true);
    window.setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, { from: 'bot', text }]);
      then?.();
    }, 650);
  }, []);

  const begin = useCallback(() => {
    if (started.current) return;
    started.current = true;
    setMsgs([{ from: 'bot', text: 'Hi! 👋 Welcome to Vision Thrive.' }]);
    botSay(STEPS.intent!.ask({}));
  }, [botSay]);

  const openPanel = useCallback(
    (intent?: Intent) => {
      setOpen(true);
      setTeaser(false);
      sessionStorage.setItem(TEASER_KEY, '1');
      // A button that already knows why the visitor is here (e.g. "Join
      // the team") answers the first question for them.
      if (intent && !started.current) {
        started.current = true;
        const chip = Object.keys(INTENT_CHIPS).find((k) => INTENT_CHIPS[k] === intent)!;
        setMsgs([
          { from: 'bot', text: 'Hi! 👋 Welcome to Vision Thrive.' },
          { from: 'bot', text: STEPS.intent!.ask({}) },
          { from: 'user', text: chip }
        ]);
        setAnswers({ intent });
        setStep('name');
        botSay(STEPS.name!.ask({ intent }));
        return;
      }
      begin();
    },
    [begin, botSay]
  );

  useEffect(() => onOpenChat((intent) => openPanel(intent)), [openPanel]);

  // Escape closes; keep the newest message in view.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [msgs, typing, step]);

  useEffect(() => {
    if (open && !typing && STEPS[step]?.input) inputRef.current?.focus();
  }, [open, typing, step]);

  const submit = useCallback(
    async (final: Answers) => {
      setStep('sending');
      botSay('Sending this to the team…');
      try {
        await sendLead('chat-lead', {
          intent: INTENT_LABEL[(final.intent as Intent) || 'other'],
          name: final.name || '',
          contact: final.contact || '',
          service: final.service || '',
          budget: final.budget || '',
          role: final.role || '',
          portfolio: final.portfolio || '',
          message: final.message || final.note || '',
          transcript: summarise(final)
        });
        window.setTimeout(() => {
          setStep('done');
          botSay(
            `Got it, ${first(final.name)}! Your message is with the team. ${CONTACT.replyPromise}`
          );
        }, 700);
      } catch {
        window.setTimeout(() => {
          setStep('failed');
          botSay(
            "Sorry — that didn't go through on our side. Tap below to send it by email instead; it's already written for you."
          );
        }, 700);
      }
    },
    [botSay]
  );

  const advance = useCallback(
    (key: keyof Answers, value: string, shown: string) => {
      setMsgs((m) => [...m, { from: 'user', text: shown }]);
      const next = { ...answers, [key]: value };
      setAnswers(next);

      const flow = FLOW[(next.intent as Intent) || 'other'];
      const at = key === 'intent' ? -1 : flow.indexOf(step);
      const nextStep = flow[at + 1];

      if (!nextStep) {
        submit(next);
        return;
      }
      setStep(nextStep);
      botSay(STEPS[nextStep]!.ask(next));
    },
    [answers, step, botSay, submit]
  );

  const pickChip = (chip: string) => {
    if (step === 'intent') {
      advance('intent', INTENT_CHIPS[chip], chip);
    } else {
      advance(step as keyof Answers, chip, chip);
    }
  };

  const sendDraft = (skip = false) => {
    const def = STEPS[step];
    if (!def?.input) return;
    const value = skip ? '' : draft.trim();
    if (!value && !def.optional) {
      setError('Please type an answer first.');
      return;
    }
    if (def.input.kind === 'contact' && !EMAIL.test(value) && !PHONE.test(value)) {
      setError("That doesn't look like an email or phone number.");
      return;
    }
    setError(null);
    setDraft('');
    advance(step as keyof Answers, value, value || 'Skip');
  };

  const restart = () => {
    started.current = false;
    setAnswers({});
    setStep('intent');
    setDraft('');
    setError(null);
    setMsgs([]);
    window.setTimeout(begin, 50);
  };

  const def = STEPS[step];
  const summary = summarise(answers);
  const wa = whatsappLink(summary);
  const finished = step === 'done' || step === 'failed';

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[60] flex flex-col items-end gap-3 font-sans">
      {open && (
        <div
          role="dialog"
          aria-label="Chat with Vision Thrive"
          className="w-[calc(100vw-2rem)] sm:w-[380px] h-[min(600px,calc(100vh-7rem))] flex flex-col bg-white text-[#0A0C0C] rounded-2xl shadow-[0_24px_80px_-12px_rgba(0,0,0,0.45)] border border-black/10 overflow-hidden origin-bottom-right animate-[chatIn_0.28s_cubic-bezier(0.16,1,0.3,1)]"
        >
          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3.5 bg-[#0A0C0C] text-white">
            <span className="relative grid place-items-center w-9 h-9 rounded-full bg-white/10">
              <StarMark className="h-5 text-white" />
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-[#0A0C0C]" />
            </span>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-bold leading-tight">Vision Thrive</div>
              <div className="text-[11px] text-white/60 leading-tight">{CONTACT.replyPromise}</div>
            </div>
            <button
              type="button"
              onClick={restart}
              aria-label="Start the chat again"
              className="p-1.5 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="p-1.5 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Conversation */}
          <div
            ref={listRef}
            aria-live="polite"
            className="flex-1 overflow-y-auto px-4 py-4 space-y-2.5 bg-[#F5F4F1]"
            data-lenis-prevent
          >
            {msgs.map((m, i) =>
              m.from === 'bot' ? (
                <div key={i} className="flex items-end gap-2 max-w-[88%]">
                  <span className="shrink-0 grid place-items-center w-6 h-6 rounded-full bg-[#0A0C0C]">
                    <StarMark className="h-3 text-white" />
                  </span>
                  <div className="px-3.5 py-2.5 rounded-2xl rounded-bl-md bg-white text-[13.5px] leading-snug shadow-sm whitespace-pre-line">
                    {m.text}
                  </div>
                </div>
              ) : (
                <div key={i} className="flex justify-end">
                  <div className="max-w-[80%] px-3.5 py-2.5 rounded-2xl rounded-br-md bg-[#CEA25A] text-[#0A0C0C] text-[13.5px] leading-snug font-medium whitespace-pre-line break-words">
                    {m.text}
                  </div>
                </div>
              )
            )}

            {typing && (
              <div className="flex items-end gap-2">
                <span className="shrink-0 grid place-items-center w-6 h-6 rounded-full bg-[#0A0C0C]">
                  <StarMark className="h-3 text-white" />
                </span>
                <div className="px-3.5 py-3 rounded-2xl rounded-bl-md bg-white shadow-sm flex gap-1" aria-label="Typing">
                  {[0, 1, 2].map((d) => (
                    <span
                      key={d}
                      className="w-1.5 h-1.5 rounded-full bg-black/35 animate-bounce"
                      style={{ animationDelay: `${d * 140}ms` }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Choices */}
            {!typing && def?.chips && (
              <div className="flex flex-wrap gap-2 pl-8 pt-1">
                {def.chips.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => pickChip(c)}
                    className="px-3.5 py-2 rounded-full border border-[#CEA25A] text-[#8A6726] bg-white hover:bg-[#CEA25A] hover:text-[#0A0C0C] text-[13px] font-medium transition-colors"
                  >
                    {c}
                  </button>
                ))}
              </div>
            )}

            {/* After sending: carry on elsewhere */}
            {!typing && finished && (
              <div className="flex flex-col gap-2 pl-8 pt-1">
                {wa && (
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#25D366] text-white text-[13px] font-bold hover:brightness-95 transition"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Continue on WhatsApp
                  </a>
                )}
                {(step === 'failed' || !wa) && (
                  <a
                    href={mailtoLink(`${INTENT_LABEL[(answers.intent as Intent) || 'other']} — ${answers.name || 'website chat'}`, summary)}
                    className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-[13px] font-bold transition ${
                      step === 'failed'
                        ? 'bg-[#0A0C0C] text-white hover:bg-black'
                        : 'border border-black/15 text-[#0A0C0C] hover:border-[#CEA25A]'
                    }`}
                  >
                    <Mail className="w-4 h-4" />
                    {step === 'failed' ? 'Send by email' : `Email ${CONTACT.email}`}
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Composer */}
          {def?.input && !typing && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendDraft();
              }}
              className="border-t border-black/10 bg-white px-3 py-2.5"
            >
              {error && <div className="px-1 pb-1.5 text-[12px] text-red-600">{error}</div>}
              <div className="flex items-end gap-2">
                <textarea
                  ref={inputRef}
                  rows={def.input.kind === 'long' ? 2 : 1}
                  value={draft}
                  onChange={(e) => {
                    setDraft(e.target.value);
                    if (error) setError(null);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      sendDraft();
                    }
                  }}
                  placeholder={def.input.placeholder}
                  aria-label={def.input.placeholder}
                  autoComplete={def.input.kind === 'contact' ? 'email' : step === 'name' ? 'name' : 'off'}
                  className="flex-1 resize-none bg-[#F5F4F1] rounded-xl px-3.5 py-2.5 text-[14px] outline-none focus:ring-2 focus:ring-[#CEA25A] placeholder:text-black/40"
                />
                <button
                  type="submit"
                  aria-label="Send"
                  className="shrink-0 grid place-items-center w-10 h-10 rounded-full bg-[#0A0C0C] text-white hover:bg-[#CEA25A] hover:text-[#0A0C0C] transition-colors"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
              </div>
              {def.optional && (
                <button
                  type="button"
                  onClick={() => sendDraft(true)}
                  className="mt-1.5 px-1 text-[12px] text-black/50 hover:text-black underline-offset-2 hover:underline"
                >
                  Skip
                </button>
              )}
            </form>
          )}
        </div>
      )}

      {/* Teaser + launcher */}
      <div className="flex items-center gap-3">
        {teaser && !open && (
          <button
            type="button"
            onClick={() => openPanel()}
            className="relative px-4 py-2.5 rounded-2xl rounded-br-md bg-white text-[#0A0C0C] text-[13.5px] font-medium shadow-[0_10px_30px_-8px_rgba(0,0,0,0.35)] border border-black/5 animate-[chatIn_0.35s_cubic-bezier(0.16,1,0.3,1)]"
          >
            Hi! Let's talk 👋
          </button>
        )}
        <button
          type="button"
          onClick={() => (open ? setOpen(false) : openPanel())}
          aria-label={open ? 'Close chat' : 'Chat with Vision Thrive'}
          aria-expanded={open}
          className="relative grid place-items-center w-14 h-14 rounded-full bg-[#0A0C0C] text-white shadow-[0_12px_32px_-8px_rgba(0,0,0,0.55)] ring-1 ring-white/15 hover:scale-105 active:scale-95 transition-transform"
        >
          {open ? <X className="w-5 h-5" /> : <StarMark className="h-6 text-white" />}
          {!open && (
            <span className="absolute top-0.5 right-0.5 w-3 h-3 rounded-full bg-emerald-400 ring-2 ring-[#0A0C0C]" />
          )}
        </button>
      </div>
    </div>
  );
};

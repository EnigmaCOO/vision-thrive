import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { QuoteEngineModal } from '../components/QuoteEngineModal';
import { QuoteDraft } from '../types';

/**
 * The proposal modal is mounted once for the whole app and opened through
 * context.
 *
 * Before routing, App passed `onOpenQuoteWithDraft` down to every section by
 * hand. With sections spread across eight routes that would mean threading the
 * same callback through every page component for no reason, so pages reach it
 * directly instead.
 */

interface QuoteApi {
  /** Open the proposal engine, optionally pre-filled for a service or project. */
  openQuote: (draft?: QuoteDraft) => void;
}

const QuoteContext = createContext<QuoteApi>({ openQuote: () => {} });

export const useQuote = (): QuoteApi => useContext(QuoteContext);

const GENERIC_DRAFT: QuoteDraft = {
  serviceId: 'digital-marketing',
  serviceName: 'Digital Marketing & Paid Media',
  serviceFamily: 'digital-growth'
};

export const QuoteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [draft, setDraft] = useState<QuoteDraft | undefined>(undefined);

  const openQuote = useCallback((next?: QuoteDraft) => {
    setDraft(next ?? GENERIC_DRAFT);
    setIsOpen(true);
  }, []);

  const api = useMemo(() => ({ openQuote }), [openQuote]);

  return (
    <QuoteContext.Provider value={api}>
      {children}
      <QuoteEngineModal isOpen={isOpen} onClose={() => setIsOpen(false)} draft={draft} />
    </QuoteContext.Provider>
  );
};

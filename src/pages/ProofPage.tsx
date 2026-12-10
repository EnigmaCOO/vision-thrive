import { PaidMediaProofSection } from '../components/PaidMediaProofSection';
import { useQuote } from '../app/quote';

export const ProofPage = () => {
  const { openQuote } = useQuote();
  return <PaidMediaProofSection onOpenQuoteWithDraft={openQuote} />;
};

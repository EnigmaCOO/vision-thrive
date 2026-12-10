import { GovernmentTenders3DSection } from '../components/GovernmentTenders3DSection';
import { useQuote } from '../app/quote';

export const TendersPage = () => {
  const { openQuote } = useQuote();
  return <GovernmentTenders3DSection onOpenQuoteWithDraft={openQuote} />;
};

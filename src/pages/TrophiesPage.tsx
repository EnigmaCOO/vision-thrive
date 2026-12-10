import { PcbFlagshipSection } from '../components/PcbFlagshipSection';
import { CatalogSection } from '../components/CatalogSection';
import { useQuote } from '../app/quote';

/** The commission and the catalogue belong together: both are manufactured goods. */
export const TrophiesPage = () => {
  const { openQuote } = useQuote();
  return (
    <>
      <PcbFlagshipSection onOpenQuoteWithDraft={openQuote} />
      <CatalogSection onSelectCatalogItemWithDraft={openQuote} />
    </>
  );
};

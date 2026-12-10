import { ServicesSection } from '../components/ServicesSection';
import { useQuote } from '../app/quote';

export const ServicesPage = () => {
  const { openQuote } = useQuote();
  return <ServicesSection onSelectServiceWithDraft={openQuote} />;
};

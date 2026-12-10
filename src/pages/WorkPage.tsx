import { DigitalWorkSection } from '../components/DigitalWorkSection';
import { useQuote } from '../app/quote';

export const WorkPage = () => {
  const { openQuote } = useQuote();
  return <DigitalWorkSection onSelectProjectForQuote={openQuote} />;
};

import { ShowreelHero } from '../components/ShowreelHero';
import { ClientMarquee } from '../components/ClientMarquee';
import {
  ContactCta,
  CredentialStrip,
  ProofBand,
  ServiceFamilies,
  WorkTiles
} from '../components/LandingSections';
import { useQuote } from '../app/quote';

/**
 * The landing page, Phase B of docs/landing-redesign-plan.md.
 *
 * Six blocks in the order a stranger needs them: the reel, what we have done
 * before, what we do, what it looked like, one number that can be checked,
 * and how to start. Each block summarises and routes onward; nothing on this
 * page is the full section.
 */
export const HomePage = () => {
  const { openQuote } = useQuote();

  return (
    <>
      <ShowreelHero onOpenQuote={() => openQuote()} />
      <CredentialStrip />
      <ClientMarquee />
      <ServiceFamilies />
      <WorkTiles />
      <ProofBand />
      <ContactCta onOpenQuote={() => openQuote()} />
    </>
  );
};

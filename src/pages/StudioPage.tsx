import { ReadingReveal } from '../components/ReadingReveal';

export const StudioPage = () => (
  <section className="py-24 sm:py-32 px-6 max-w-5xl mx-auto">
    <div className="text-xs font-mono uppercase tracking-widest text-[var(--gold-deep)] mb-4">
      Strategic Operating Model
    </div>
    <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-[var(--ink)] mb-10">
      One studio, three hubs, no handoffs.
    </h1>
    <ReadingReveal
      text="We discard conventional agency silos to operate as an integrated technical powerhouse. By uniting precision performance marketing, bespoke React web systems, photorealistic architectural CGI, and certified enterprise hardware procurement across three continents, we deliver verified commercial outcomes without communication friction."
      className="text-2xl sm:text-3xl md:text-4xl font-extrabold leading-snug tracking-tight text-[var(--ink)]"
    />
  </section>
);

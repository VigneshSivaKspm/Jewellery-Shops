import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section
      aria-label="Signature Call to Action"
      className="relative overflow-hidden bg-[#1B1420] py-24 text-[#FCF9F3] lg:py-32"
    >
      <img
        src="/images/cta-velvet.webp"
        alt="Diamond solitaire ring and delicate pendant resting on dark sculpted stone"
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1B1420]/95 via-[#302036]/80 to-[#1B1420]/90"
        aria-hidden="true"
      />

      <div
        className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8"
        data-aos="fade-up"
      >
        <div className="flex items-center justify-center gap-3">
          <span className="h-[1px] w-10 bg-[#C7A66A]" aria-hidden="true" />
          <span className="font-luxury-display text-xs uppercase tracking-[0.28em] text-[#C7A66A]">
            LEO Jewellers
          </span>
          <span className="h-[1px] w-10 bg-[#C7A66A]" aria-hidden="true" />
        </div>

        <h2 className="mt-5 font-luxury-serif text-[clamp(2.35rem,4.6vw,4.1rem)] font-medium leading-[1.08] text-[#FCF9F3]">
          Some Treasures Are Meant
          <span className="block italic text-[#C7A66A]">to Last a Lifetime.</span>
        </h2>

        <p className="mx-auto mt-5 max-w-xl font-luxury-sans text-base leading-relaxed text-[#E7D8CE]/90 sm:text-lg">
          Explore jewellery inspired by your story, your celebrations and the moments you
          will always remember.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#collections"
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-[3px] border border-[#C7A66A] bg-[#C7A66A] px-7 py-3.5 font-luxury-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#1B1420] transition-colors hover:bg-[#FCF9F3] hover:border-[#FCF9F3] sm:w-auto"
          >
            <span>Explore Jewellery Collections</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href="#contact"
            className="inline-flex w-full items-center justify-center rounded-[3px] border border-[#C7A66A]/65 bg-[#302036]/75 px-7 py-3.5 font-luxury-sans text-xs font-medium uppercase tracking-[0.2em] text-[#FCF9F3] transition-colors hover:border-[#C7A66A] hover:bg-[#302036] sm:w-auto"
          >
            Visit Our Showroom
          </a>
        </div>
      </div>
    </section>
  );
}

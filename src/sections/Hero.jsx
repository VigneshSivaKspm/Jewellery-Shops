import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#1B1420] text-[#FCF9F3]"
      aria-label="LEO Jewellers Hero"
    >
      {/* Subtle architectural background backdrop */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_22%_30%,rgba(199,166,106,0.12),transparent_55%),radial-gradient(circle_at_82%_75%,rgba(172,114,120,0.14),transparent_50%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 pb-16 pt-12 sm:px-6 md:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
        {/* Left Editorial Typography */}
        <div className="z-10 lg:col-span-6">
          <div className="hero-text-stagger-1 flex items-center gap-3">
            <span className="h-[1px] w-10 bg-[#C7A66A]" aria-hidden="true" />
            <span className="font-luxury-display text-xs uppercase tracking-[0.28em] text-[#C7A66A]">
              The House of Timeless Treasures
            </span>
          </div>

          <h1 className="hero-text-stagger-2 mt-5 font-luxury-serif text-[clamp(2.65rem,5.2vw,4.65rem)] font-medium leading-[1.06] tracking-[-0.015em] text-[#FCF9F3]">
            Jewellery That Becomes
            <span className="block italic text-[#C7A66A]">
              Part of Your Story.
            </span>
          </h1>

          <p className="hero-text-stagger-3 mt-6 max-w-xl font-luxury-sans text-base leading-relaxed text-[#E7D8CE]/90 sm:text-lg">
            Discover timeless gold, exquisite diamond creations and beautifully crafted
            jewellery inspired by life&apos;s most treasured moments.
          </p>

          <div className="hero-text-stagger-4 mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4">
            <a
              href="#collections"
              className="inline-flex items-center justify-center gap-2.5 rounded-[3px] border border-[#C7A66A] bg-[#C7A66A] px-7 py-3.5 font-luxury-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#1B1420] transition-all duration-300 hover:bg-[#FCF9F3] hover:border-[#FCF9F3]"
            >
              <span>Explore Our Collections</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#bridal"
              className="inline-flex items-center justify-center rounded-[3px] border border-[#C7A66A]/65 bg-[#302036]/60 px-7 py-3.5 font-luxury-sans text-xs font-medium uppercase tracking-[0.2em] text-[#FCF9F3] transition-all duration-300 hover:border-[#C7A66A] hover:bg-[#302036]"
            >
              Discover Bridal Jewellery
            </a>
          </div>
        </div>

        {/* Right Architectural Dual-Image Composition */}
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto max-w-lg lg:max-w-none">
            {/* Primary Arch-Framed Bridal Gold Necklace Composition */}
            <div className="hero-image-reveal relative overflow-hidden arch-frame border border-[#C7A66A]/45 bg-[#302036] shadow-[0_28px_70px_-20px_rgba(0,0,0,0.65)]">
              <div className="aspect-[4/4.6] sm:aspect-[4/4.4]">
                <img
                  src="/images/hero-bridal-necklace.webp"
                  alt="Intricate Indian bridal gold necklace, earrings and bangles displayed on deep fabric"
                  fetchPriority="high"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1B1420]/70 via-[#1B1420]/10 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between">
                <div>
                  <p className="font-luxury-display text-[11px] uppercase tracking-[0.22em] text-[#C7A66A]">
                    Curated Showcase
                  </p>
                  <p className="font-luxury-serif text-lg text-[#FCF9F3]">
                    Heritage Bridal Gold Suite
                  </p>
                </div>
              </div>
            </div>

            {/* Complementary Floating Diamond Inset */}
            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-left-8 sm:w-56 overflow-hidden rounded-[4px] border border-[#C7A66A]/55 bg-[#1B1420] shadow-2xl">
              <div className="aspect-[16/10] sm:aspect-[4/3]">
                <img
                  src="/images/cta-velvet.webp"
                  alt="Contemporary diamond solitaire ring and pendant resting on dark stone"
                  fetchPriority="high"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="border-t border-[#C7A66A]/30 bg-[#1B1420]/95 px-3.5 py-2.5">
                <p className="font-luxury-display text-[10px] uppercase tracking-[0.2em] text-[#C7A66A]">
                  Contemporary Solitaire
                </p>
                <p className="font-luxury-serif text-sm text-[#FCF9F3]">
                  Precision-Cut Brilliance
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

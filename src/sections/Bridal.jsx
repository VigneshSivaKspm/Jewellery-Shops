import { ArrowRight } from 'lucide-react';

const BRIDAL_CATEGORIES = [
  'Traditional South Indian Bridal',
  'Heritage Temple Jewellery',
  'Contemporary Bridal Diamonds',
  'Elegant Wedding Reception Jewellery',
  'Engagement Jewellery',
  'Coordinated Bridal Sets',
];

export default function Bridal({ onExploreBridal }) {
  return (
    <section
      id="bridal"
      className="relative overflow-hidden bg-[#1B1420] text-[#FCF9F3]"
      aria-label="The Bridal Jewellery Experience"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12">
        {/* Dramatic Bridal Jewellery Visual */}
        <div
          className="relative min-h-[420px] lg:col-span-6 lg:min-h-[640px]"
          data-aos="fade-right"
        >
          <img
            src="/images/occ-1.webp"
            alt="South Indian bride in red Kanjeevaram silk saree adorned with layered bridal gold choker, mango mala, temple haram and jhumkas"
            loading="lazy"
            className="h-full w-full object-cover object-top"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1B1420] via-[#1B1420]/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-[#1B1420]/25 lg:to-[#1B1420]"
            aria-hidden="true"
          />
        </div>

        {/* Rich Ivory Typography & Categories */}
        <div
          className="relative flex flex-col justify-center px-5 py-14 sm:px-10 lg:col-span-6 lg:px-14 lg:py-20"
          data-aos="fade-left"
        >
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-8 bg-[#C7A66A]" aria-hidden="true" />
            <span className="font-luxury-display text-xs uppercase tracking-[0.26em] text-[#C7A66A]">
              The Bridal Jewellery Experience
            </span>
          </div>

          <h2 className="mt-4 font-luxury-serif text-[clamp(2.1rem,3.8vw,3.5rem)] font-medium leading-[1.1] text-[#FCF9F3]">
            For the Day You Will
            <span className="block italic text-[#C7A66A]">Remember Forever.</span>
          </h2>

          <p className="mt-5 max-w-xl font-luxury-sans text-[15px] leading-relaxed text-[#E7D8CE]/90 sm:text-base">
            Every wedding carries a unique story. Explore bridal jewellery concepts
            inspired by tradition, personal style and the beauty of meaningful celebrations.
          </p>

          <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {BRIDAL_CATEGORIES.map((category) => (
              <li
                key={category}
                className="flex items-center gap-3 rounded-[3px] border border-[#C7A66A]/30 bg-[#302036]/55 px-4 py-3 font-luxury-sans text-sm text-[#FCF9F3]"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C7A66A]" aria-hidden="true" />
                <span>{category}</span>
              </li>
            ))}
          </ul>

          <div className="mt-9">
            <a
              href="#collections"
              onClick={onExploreBridal}
              className="inline-flex items-center gap-2.5 rounded-[3px] border border-[#C7A66A] bg-[#C7A66A] px-7 py-3.5 font-luxury-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#1B1420] transition-colors hover:bg-[#FCF9F3] hover:border-[#FCF9F3]"
            >
              <span>Discover Your Bridal Collection</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

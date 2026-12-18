import { ArrowRight } from 'lucide-react';

const CUSTOM_CONCEPTS = [
  'Initial pendants',
  'Personalised rings',
  'Special occasion jewellery',
  'Custom bridal necklace designs',
  'Coordinated jewellery sets',
  'Gemstone selection concepts',
  'Contemporary remodelling concepts',
  'Meaningful engraved accessories',
];

const DESIGN_JOURNEY = [
  'Discuss your design idea.',
  'Explore jewellery inspiration.',
  'Review material and styling concepts.',
  'Consider a proposed design.',
  'Discuss craftsmanship requirements.',
  'Review the finished design concept.',
];

export default function CustomJewellery() {
  return (
    <section id="custom-jewellery" className="bg-[#FCF9F3] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Content */}
          <div className="lg:col-span-6" data-aos="fade-up">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#C7A66A]" aria-hidden="true" />
              <span className="font-luxury-display text-xs uppercase tracking-[0.26em] text-[#756C70]">
                Custom &amp; Personalised Jewellery
              </span>
            </div>

            <h2 className="mt-4 font-luxury-serif text-[clamp(2rem,3.6vw,3.3rem)] font-medium leading-[1.12] text-[#302036]">
              Designed Around Your Story.
            </h2>

            <p className="mt-4 font-luxury-sans text-[15px] leading-relaxed text-[#756C70] sm:text-base">
              Explore bespoke jewellery concepts shaped around personal milestones,
              heirloom sentiments and individual styling preferences.
            </p>

            {/* Customisation Concepts */}
            <div className="mt-7">
              <h3 className="font-luxury-display text-xs uppercase tracking-[0.22em] text-[#AC7278]">
                Customisation Concepts
              </h3>
              <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {CUSTOM_CONCEPTS.map((concept) => (
                  <li
                    key={concept}
                    className="flex items-center gap-2.5 rounded-[3px] border border-[#DDD0BE] bg-[#F2ECE3]/65 px-3.5 py-2.5 font-luxury-sans text-sm text-[#29242A]"
                  >
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C7A66A]"
                      aria-hidden="true"
                    />
                    <span>{concept}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Demonstration Design Journey */}
            <div className="mt-8 border-t border-[#DDD0BE] pt-6">
              <h3 className="font-luxury-display text-xs uppercase tracking-[0.22em] text-[#302036]">
                Demonstration Design Journey
              </h3>
              <ol className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {DESIGN_JOURNEY.map((step, i) => (
                  <li
                    key={step}
                    className="flex items-start gap-2.5 font-luxury-sans text-sm text-[#29242A]"
                  >
                    <span className="font-luxury-serif text-base font-semibold text-[#C7A66A]">
                      {i + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-9">
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 rounded-[3px] border border-[#C7A66A]/65 bg-[#302036] px-7 py-3.5 font-luxury-sans text-xs font-medium uppercase tracking-[0.2em] text-[#FCF9F3] transition-colors hover:bg-[#1B1420]"
              >
                <span>Explore Custom Jewellery</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Workspace Visuals */}
          <div className="space-y-4 lg:col-span-6" data-aos="fade-up" data-aos-delay="120">
            <div className="overflow-hidden rounded-[4px] border border-[#DDD0BE] bg-[#1B1420] shadow-[0_18px_42px_-20px_rgba(48,32,54,0.2)]">
              <div className="aspect-[16/11]">
                <img
                  src="/images/col-custom.webp"
                  alt="Luxury jewellery design workbench with precision tools and materials"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="overflow-hidden rounded-[4px] border border-[#DDD0BE] bg-[#1B1420]">
                <div className="aspect-[4/3]">
                  <img
                    src="/images/craft-3.webp"
                    alt="Loose gemstone concepts displayed for bespoke selection"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className="overflow-hidden rounded-[4px] border border-[#DDD0BE] bg-[#1B1420]">
                <div className="aspect-[4/3]">
                  <img
                    src="/images/gifting-2.webp"
                    alt="Carefully arranged dark presentation ring boxes"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

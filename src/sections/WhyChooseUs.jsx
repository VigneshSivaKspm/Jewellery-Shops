import SectionHeading from '../components/SectionHeading';

const LEFT_ADVANTAGES = [
  {
    title: 'Thoughtfully Curated Collections',
    description:
      'Jewellery concepts organised around different styles, occasions and preferences.',
  },
  {
    title: 'Heritage-Inspired Craftsmanship',
    description:
      'Design inspiration drawn from traditional artistry and timeless forms.',
  },
  {
    title: 'Contemporary Elegance',
    description:
      'Modern jewellery concepts created for versatile styling.',
  },
];

const RIGHT_ADVANTAGES = [
  {
    title: 'Personalised Design Experience',
    description:
      'Exploration of custom jewellery concepts based on individual preferences.',
  },
  {
    title: 'Clear Jewellery Information',
    description:
      'Accessible explanations of material, design and gemstone considerations.',
  },
  {
    title: 'Showroom-Focused Experience',
    description:
      'An elegant customer journey centred on discovering and exploring jewellery.',
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      className="border-t border-[#DDD0BE] bg-[#F2ECE3] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose LEO Jewellers"
          title="The Art of Making Every Moment Meaningful."
        />

        <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left 3 Pillars */}
          <div className="space-y-8 lg:col-span-4" data-aos="fade-right">
            {LEFT_ADVANTAGES.map((item, idx) => (
              <div
                key={item.title}
                className="border-l-2 border-[#C7A66A] pl-5 lg:border-l-0 lg:border-r-2 lg:pl-0 lg:pr-5 lg:text-right"
              >
                <span className="font-luxury-display text-[11px] uppercase tracking-[0.22em] text-[#AC7278]">
                  0{idx + 1}
                </span>
                <h3 className="mt-1 font-luxury-serif text-2xl font-medium text-[#302036]">
                  {item.title}
                </h3>
                <p className="mt-2 font-luxury-sans text-sm leading-relaxed text-[#756C70]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Central Arch-Framed Jewellery Photograph */}
          <div className="lg:col-span-4" data-aos="zoom-in">
            <div className="mx-auto max-w-sm overflow-hidden arch-frame border border-[#C7A66A]/60 bg-[#1B1420] p-2 shadow-[0_24px_60px_-24px_rgba(48,32,54,0.3)]">
              <div className="overflow-hidden arch-frame aspect-[3/4]">
                <img
                  src="/images/gal-necklace-mannequin.webp"
                  alt="Sculpted gold necklace displayed on a matte dark boutique bust"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right 3 Pillars */}
          <div className="space-y-8 lg:col-span-4" data-aos="fade-left">
            {RIGHT_ADVANTAGES.map((item, idx) => (
              <div key={item.title} className="border-l-2 border-[#C7A66A] pl-5">
                <span className="font-luxury-display text-[11px] uppercase tracking-[0.22em] text-[#AC7278]">
                  0{idx + 4}
                </span>
                <h3 className="mt-1 font-luxury-serif text-2xl font-medium text-[#302036]">
                  {item.title}
                </h3>
                <p className="mt-2 font-luxury-sans text-sm leading-relaxed text-[#756C70]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

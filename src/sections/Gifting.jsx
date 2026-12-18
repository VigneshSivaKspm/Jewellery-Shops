import { ArrowRight, Gift } from 'lucide-react';

const GIFT_THEMES = [
  'Anniversary jewellery',
  'Birthday gifts',
  'Wedding gifts',
  'Personal milestones',
  'Festive gifts',
  'Thoughtful keepsakes',
];

export default function Gifting() {
  return (
    <section
      id="gifting"
      className="relative overflow-hidden bg-[#FCF9F3] py-20 lg:py-28"
    >
      {/* Subtle Antique Rose editorial wash */}
      <div
        className="pointer-events-none absolute right-0 top-0 h-full w-1/3 bg-[#E7D8CE]/35 hidden lg:block"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        <div className="lg:col-span-6" data-aos="fade-up">
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-8 bg-[#AC7278]" aria-hidden="true" />
            <span className="font-luxury-display text-xs uppercase tracking-[0.26em] text-[#AC7278]">
              Jewellery Gifting Experience
            </span>
          </div>

          <h2 className="mt-4 font-luxury-serif text-[clamp(2rem,3.6vw,3.3rem)] font-medium leading-[1.12] text-[#302036]">
            Give Something That Holds a Memory.
          </h2>

          <p className="mt-4 font-luxury-sans text-[15px] leading-relaxed text-[#756C70] sm:text-base">
            From a small expression of appreciation to an unforgettable celebration,
            discover jewellery concepts designed to make meaningful moments even more
            memorable.
          </p>

          <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {GIFT_THEMES.map((theme) => (
              <div
                key={theme}
                className="flex items-center gap-3 rounded-[3px] border border-[#AC7278]/35 bg-[#F2ECE3]/75 px-4 py-3"
              >
                <Gift className="h-4 w-4 shrink-0 text-[#AC7278]" aria-hidden="true" />
                <span className="font-luxury-sans text-sm text-[#29242A]">{theme}</span>
              </div>
            ))}
          </div>

          <div className="mt-9">
            <a
              href="#collections"
              className="inline-flex items-center gap-2.5 rounded-[3px] border border-[#AC7278] bg-[#AC7278] px-7 py-3.5 font-luxury-sans text-xs font-medium uppercase tracking-[0.2em] text-[#FCF9F3] transition-colors hover:bg-[#302036] hover:border-[#302036]"
            >
              <span>Discover Gift Collections</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-4 lg:col-span-6" data-aos="fade-left">
          <div className="col-span-7 overflow-hidden rounded-[4px] border border-[#AC7278]/35 bg-[#1B1420] shadow-[0_18px_42px_-20px_rgba(48,32,54,0.2)]">
            <div className="aspect-[4/4.6]">
              <img
                src="/images/col-kids.webp"
                alt="Gold and stone bracelet arranged in a cushioned luxury jewellery presentation box"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="col-span-5 flex flex-col justify-between gap-4">
            <div className="overflow-hidden rounded-[4px] border border-[#AC7278]/35 bg-[#1B1420]">
              <div className="aspect-[4/3]">
                <img
                  src="/images/gifting-2.webp"
                  alt="Fine rings presented inside classic velvet-lined gift boxes"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="overflow-hidden rounded-[4px] border border-[#AC7278]/35 bg-[#1B1420]">
              <div className="aspect-[4/4.2]">
                <img
                  src="/images/feat-pendant.webp"
                  alt="Delicate minimal gold pendant necklace prepared for gifting"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

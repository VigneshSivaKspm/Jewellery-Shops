import { ArrowRight, Info } from 'lucide-react';

const SHOWROOM_FEATURES = [
  'Dedicated collection displays',
  'Bridal jewellery consultation concept',
  'Personalised jewellery discovery',
  'Comfortable customer seating',
  'Elegant jewellery presentation',
  'Custom design discussion area',
];

export default function Showroom() {
  return (
    <section id="showroom" className="bg-[#FCF9F3] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Showroom Visual */}
          <div className="lg:col-span-6" data-aos="fade-right">
            <div className="relative overflow-hidden rounded-[4px] border border-[#C7A66A]/45 bg-[#1B1420] shadow-[0_24px_60px_-24px_rgba(48,32,54,0.28)]">
              <div className="aspect-[16/11]">
                <img
                  src="/images/craft-7.webp"
                  alt="Illustrative luxury jewellery boutique display vitrine with softly lit busts and bracelets"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="border-t border-[#C7A66A]/30 bg-[#1B1420]/95 px-5 py-3 flex items-center gap-2">
                <Info className="h-4 w-4 shrink-0 text-[#C7A66A]" aria-hidden="true" />
                <p className="font-luxury-sans text-xs text-[#E7D8CE]/85">
                  Illustrative demonstration showroom imagery — represents a conceptual
                  luxury boutique environment.
                </p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-6" data-aos="fade-left">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#C7A66A]" aria-hidden="true" />
              <span className="font-luxury-display text-xs uppercase tracking-[0.26em] text-[#756C70]">
                Premium Showroom Experience
              </span>
            </div>

            <h2 className="mt-4 font-luxury-serif text-[clamp(2rem,3.6vw,3.3rem)] font-medium leading-[1.12] text-[#302036]">
              Discover Beauty Beyond the Display.
            </h2>

            <p className="mt-4 font-luxury-sans text-[15px] leading-relaxed text-[#756C70] sm:text-base">
              Conceived as a tranquil, gallery-inspired boutique atmosphere where
              families and collectors can explore fine jewellery unhurriedly under warm,
              natural lighting.
            </p>

            <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {SHOWROOM_FEATURES.map((feature) => (
                <li
                  key={feature}
                  className="flex items-center gap-3 rounded-[3px] border border-[#DDD0BE] bg-[#F2ECE3]/75 px-4 py-3 font-luxury-sans text-sm text-[#29242A]"
                >
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C7A66A]"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 rounded-[3px] border border-[#C7A66A]/65 bg-[#302036] px-7 py-3.5 font-luxury-sans text-xs font-medium uppercase tracking-[0.2em] text-[#FCF9F3] transition-colors hover:bg-[#1B1420]"
              >
                <span>Explore the Showroom Experience</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

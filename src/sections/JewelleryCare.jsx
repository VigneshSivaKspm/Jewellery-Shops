import { ShieldCheck, Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const CARE_TIPS = [
  'Store jewellery separately to reduce scratching.',
  'Keep delicate jewellery in suitable protective boxes.',
  'Avoid unnecessary exposure to harsh chemicals.',
  'Remove jewellery before activities that may damage it.',
  'Handle gemstone-set pieces carefully.',
  'Seek appropriate professional cleaning for valuable or delicate pieces.',
];

export default function JewelleryCare() {
  return (
    <section
      id="jewellery-care"
      className="border-t border-[#DDD0BE] bg-[#F2ECE3] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6" data-aos="fade-right">
            <SectionHeading
              eyebrow="Jewellery Care Guide"
              title="Preserve the Beauty of Every Piece."
              description="Thoughtful everyday storage and gentle handling help protect surface lustre and delicate stone settings over time."
              align="left"
            />

            <ul className="mt-8 space-y-3">
              {CARE_TIPS.map((tip) => (
                <li
                  key={tip}
                  className="flex items-start gap-3 rounded-[3px] border border-[#DDD0BE] bg-[#FCF9F3] px-4 py-3.5"
                >
                  <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C7A66A]"
                    aria-hidden="true"
                  />
                  <span className="font-luxury-sans text-sm text-[#29242A]">{tip}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-start gap-2.5 rounded-[3px] border border-[#DDD0BE] bg-[#FCF9F3]/80 p-4">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#AC7278]" aria-hidden="true" />
              <p className="font-luxury-sans text-xs leading-relaxed text-[#756C70]">
                Jewellery care varies according to metal, gemstone, setting and finish.
                Always consult qualified jewellers before cleaning delicate, antique or
                stone-set heirlooms.
              </p>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-6" data-aos="fade-left">
            <div className="overflow-hidden rounded-[4px] border border-[#DDD0BE] bg-[#1B1420] shadow-[0_18px_42px_-20px_rgba(48,32,54,0.2)]">
              <div className="aspect-[16/11]">
                <img
                  src="/images/care-storage.webp"
                  alt="Suede-lined wooden jewellery keepsake box protecting fine gemstones"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="overflow-hidden rounded-[4px] border border-[#DDD0BE] bg-[#1B1420]">
              <div className="aspect-[16/8]">
                <img
                  src="/images/gifting-2.webp"
                  alt="Protective velvet-lined jewellery boxes for separate piece storage"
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

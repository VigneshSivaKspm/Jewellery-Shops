import { BRAND } from '../config/brand';

const STATS = [
  { figure: '500+', label: 'Jewellery Design Concepts' },
  { figure: '10+', label: 'Collection Categories' },
  { figure: '50+', label: 'Customisation Possibilities' },
  { figure: '15+ Years', label: 'Illustrative Industry Experience' },
];

export default function BrandStats() {
  return (
    <section
      aria-label="Demonstration Brand Statistics"
      className="bg-[#302036] py-16 text-[#FCF9F3] lg:py-20 border-y border-[#C7A66A]/35"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className="flex flex-col items-center text-center border-b border-[#C7A66A]/20 pb-6 lg:border-b-0 lg:border-r lg:pb-0 lg:last:border-r-0"
              data-aos="fade-up"
              data-aos-delay={idx * 80}
            >
              <p className="font-luxury-serif text-[clamp(2.25rem,4vw,3.5rem)] font-medium leading-none text-[#C7A66A]">
                {stat.figure}
              </p>
              <p className="mt-3 font-luxury-sans text-xs uppercase tracking-[0.18em] text-[#E7D8CE]/90 sm:text-[13px]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center font-luxury-sans text-xs text-[#E7D8CE]/70">
          {BRAND.notices.statsDemo}
        </p>
      </div>
    </section>
  );
}

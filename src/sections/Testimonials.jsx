import { Quote, Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { TESTIMONIALS } from '../data/testimonials';
import { BRAND } from '../config/brand';

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-[#FCF9F3] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Sample Customer Testimonials"
          title="Stories of Treasured Moments."
        />

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => (
            <blockquote
              key={item.id}
              className="flex flex-col justify-between rounded-[4px] border border-[#DDD0BE] bg-[#F2ECE3]/65 p-7 sm:p-8"
              data-aos="fade-up"
              data-aos-delay={idx * 100}
            >
              <div>
                <Quote className="h-6 w-6 text-[#C7A66A]" aria-hidden="true" />
                <p className="mt-5 font-luxury-serif text-xl italic leading-relaxed text-[#302036] sm:text-2xl">
                  {item.quote}
                </p>
              </div>

              <footer className="mt-7 border-t border-[#DDD0BE] pt-4">
                <p className="font-luxury-display text-sm tracking-[0.14em] text-[#302036]">
                  {item.name}
                </p>
                <p className="mt-0.5 font-luxury-sans text-xs uppercase tracking-[0.16em] text-[#756C70]">
                  {item.experience}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>

        <div className="mx-auto mt-8 flex max-w-xl items-center justify-center gap-2 rounded-[3px] border border-[#DDD0BE] bg-[#F2ECE3]/75 px-4 py-2.5 text-center">
          <Info className="h-4 w-4 shrink-0 text-[#C7A66A]" aria-hidden="true" />
          <p className="font-luxury-sans text-xs text-[#756C70]">
            {BRAND.notices.testimonialsDemo}
          </p>
        </div>
      </div>
    </section>
  );
}

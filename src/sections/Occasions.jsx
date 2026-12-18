import SectionHeading from '../components/SectionHeading';
import { OCCASIONS } from '../data/occasions';

export default function Occasions() {
  return (
    <section id="occasions" className="bg-[#FCF9F3] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Shop by Occasion"
          title="Every Moment Deserves Something Beautiful."
          description="Explore curated jewellery directions crafted around celebrations, personal milestones and understated everyday grace."
        />

        {/* Editorial Photographic Mosaic */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {OCCASIONS.map((occ, idx) => (
            <article
              key={occ.id}
              className="group relative overflow-hidden rounded-[4px] border border-[#DDD0BE] bg-[#1B1420]"
              data-aos="fade-up"
              data-aos-delay={(idx % 3) * 90}
            >
              <div className="aspect-[4/4.6] overflow-hidden">
                <img
                  src={occ.image}
                  alt={occ.alt}
                  loading="lazy"
                  className="luxury-image-hover h-full w-full object-cover"
                />
              </div>

              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1B1420]/90 via-[#1B1420]/35 to-transparent"
                aria-hidden="true"
              />

              <div className="absolute inset-x-0 bottom-0 p-6">
                <span className="inline-block font-luxury-display text-[10px] uppercase tracking-[0.24em] text-[#C7A66A]">
                  {occ.tag}
                </span>
                <h3 className="mt-1.5 font-luxury-serif text-2xl font-medium text-[#FCF9F3]">
                  {occ.title}
                </h3>
                <p className="mt-2 font-luxury-sans text-sm leading-relaxed text-[#E7D8CE]/90">
                  {occ.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

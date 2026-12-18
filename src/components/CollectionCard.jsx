export default function CollectionCard({ collection, index, featured = false }) {
  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-[4px] border border-[#DDD0BE]/90 bg-[#FCF9F3] transition-shadow duration-500 hover:shadow-[0_18px_42px_-18px_rgba(48,32,54,0.18)] ${
        featured ? 'md:col-span-2 md:grid md:grid-cols-12' : ''
      }`}
      data-aos="fade-up"
      data-aos-delay={Math.min((index % 3) * 100, 200)}
    >
      <div
        className={`relative overflow-hidden bg-[#1B1420] ${
          featured
            ? 'aspect-[4/3] md:col-span-7 md:aspect-auto md:min-h-[340px]'
            : collection.aspect === 'portrait'
            ? 'aspect-[4/5]'
            : collection.aspect === 'landscape'
            ? 'aspect-[16/11]'
            : 'aspect-[5/4]'
        }`}
      >
        <img
          src={collection.image}
          alt={collection.alt}
          loading="lazy"
          className="luxury-image-hover h-full w-full object-cover"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1B1420]/55 via-transparent to-transparent"
          aria-hidden="true"
        />
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
          <span className="inline-block rounded-[2px] border border-[#C7A66A]/60 bg-[#1B1420]/80 px-2.5 py-1 font-luxury-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#FCF9F3] backdrop-blur-xs">
            {collection.subtitle}
          </span>
        </div>
      </div>

      <div
        className={`flex flex-1 flex-col justify-between p-6 sm:p-7 ${
          featured ? 'md:col-span-5 md:p-8' : ''
        }`}
      >
        <div>
          <h3 className="font-luxury-serif text-2xl font-medium text-[#302036] sm:text-[1.7rem]">
            {collection.name}
          </h3>
          <div className="my-3 h-[1px] w-10 bg-[#C7A66A]" aria-hidden="true" />
          <p className="font-luxury-sans text-sm leading-relaxed text-[#756C70]">
            {collection.description}
          </p>

          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${collection.name} pieces`}>
            {collection.features.map((item) => (
              <li
                key={item}
                className="rounded-[2px] border border-[#DDD0BE]/80 bg-[#F2ECE3]/75 px-2.5 py-1 font-luxury-sans text-[11px] text-[#29242A]"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {collection.note && (
          <p className="mt-4 border-l-2 border-[#AC7278]/70 pl-3 font-luxury-sans text-[11px] leading-relaxed text-[#756C70]">
            {collection.note}
          </p>
        )}
      </div>
    </article>
  );
}

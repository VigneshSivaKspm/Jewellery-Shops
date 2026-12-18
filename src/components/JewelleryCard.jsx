import { Eye } from 'lucide-react';

export default function JewelleryCard({ item, index, onSelect }) {
  return (
    <article
      className="group flex flex-col overflow-hidden rounded-[4px] border border-[#DDD0BE] bg-[#FCF9F3] transition-all duration-300 hover:border-[#C7A66A] hover:shadow-[0_14px_34px_-16px_rgba(48,32,54,0.16)]"
      data-aos="zoom-in"
      data-aos-delay={Math.min((index % 4) * 80, 240)}
    >
      <div className="relative aspect-[4/4.3] overflow-hidden bg-[#1B1420]">
        <img
          src={item.image}
          alt={item.alt}
          loading="lazy"
          className="luxury-image-hover h-full w-full object-cover"
        />
        <span className="absolute left-3.5 top-3.5 rounded-[2px] border border-[#C7A66A]/65 bg-[#1B1420]/85 px-2.5 py-1 font-luxury-sans text-[10px] font-medium uppercase tracking-[0.18em] text-[#FCF9F3]">
          {item.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <h3 className="font-luxury-serif text-xl font-medium text-[#302036] sm:text-2xl">
            {item.name}
          </h3>
          <p className="mt-2 font-luxury-sans text-xs font-medium uppercase tracking-[0.14em] text-[#AC7278]">
            {item.illustrativeSpec}
          </p>
          <p className="mt-2.5 font-luxury-sans text-sm leading-relaxed text-[#756C70]">
            {item.shortDesc}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-[#DDD0BE]/70">
          <button
            type="button"
            onClick={() => onSelect(item)}
            className="inline-flex w-full items-center justify-center gap-2 rounded-[3px] border border-[#302036]/25 bg-transparent px-4 py-2.5 font-luxury-sans text-xs font-medium uppercase tracking-[0.18em] text-[#302036] transition-colors hover:border-[#302036] hover:bg-[#302036] hover:text-[#FCF9F3]"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>View Details</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export default function CollectionFilter({ filters, activeFilter, onChange }) {
  return (
    <div
      className="flex flex-wrap items-center justify-center gap-2 sm:gap-3"
      role="tablist"
      aria-label="Filter jewellery collections"
    >
      {filters.map((filter) => {
        const isActive = activeFilter === filter;
        return (
          <button
            key={filter}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(filter)}
            className={`rounded-[3px] border px-4 py-2 font-luxury-sans text-xs font-medium uppercase tracking-[0.18em] transition-all duration-300 sm:px-5 ${
              isActive
                ? 'border-[#302036] bg-[#302036] text-[#FCF9F3] shadow-sm'
                : 'border-[#DDD0BE] bg-[#FCF9F3] text-[#29242A] hover:border-[#C7A66A] hover:text-[#302036]'
            }`}
          >
            {filter}
          </button>
        );
      })}
    </div>
  );
}

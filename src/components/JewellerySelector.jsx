import { useState } from 'react';
import { Info } from 'lucide-react';
import { INTERACTIVE_PIECES } from '../data/specifications';
import { BRAND } from '../config/brand';

export default function JewellerySelector() {
  const [selectedId, setSelectedId] = useState(INTERACTIVE_PIECES[0].id);
  const current =
    INTERACTIVE_PIECES.find((piece) => piece.id === selectedId) ||
    INTERACTIVE_PIECES[0];

  return (
    <div className="mt-12">
      {/* Selector Tabs */}
      <div
        className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
        role="tablist"
        aria-label="Select illustrative jewellery piece"
      >
        {INTERACTIVE_PIECES.map((piece) => {
          const isSelected = piece.id === current.id;
          return (
            <button
              key={piece.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedId(piece.id)}
              className={`rounded-[3px] border px-4 py-2.5 font-luxury-sans text-xs font-medium uppercase tracking-[0.16em] transition-all duration-300 sm:px-5 ${
                isSelected
                  ? 'border-[#C7A66A] bg-[#302036] text-[#FCF9F3]'
                  : 'border-[#DDD0BE] bg-[#FCF9F3] text-[#29242A] hover:border-[#C7A66A]'
              }`}
            >
              {piece.tabLabel}
            </button>
          );
        })}
      </div>

      {/* Preview Panel */}
      <div className="mt-8 grid grid-cols-1 overflow-hidden rounded-[4px] border border-[#DDD0BE] bg-[#FCF9F3] shadow-[0_18px_46px_-22px_rgba(48,32,54,0.2)] lg:grid-cols-12">
        <div className="relative aspect-[4/3.6] overflow-hidden bg-[#1B1420] lg:col-span-6 lg:aspect-auto lg:min-h-[480px]">
          <img
            key={current.id}
            src={current.image}
            alt={current.alt}
            className="h-full w-full object-cover transition-opacity duration-500"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1B1420]/60 via-transparent to-transparent"
            aria-hidden="true"
          />
          <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
            <span className="rounded-[2px] border border-[#C7A66A]/65 bg-[#1B1420]/85 px-3 py-1 font-luxury-sans text-[10px] uppercase tracking-[0.2em] text-[#FCF9F3]">
              {current.category}
            </span>
          </div>
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-6">
          <div>
            <p className="font-luxury-display text-xs uppercase tracking-[0.22em] text-[#C7A66A]">
              Illustrative Specification Sheet
            </p>
            <h3 className="mt-1.5 font-luxury-serif text-3xl font-medium text-[#302036] sm:text-4xl">
              {current.title}
            </h3>
            <div className="my-4 h-[1px] w-14 bg-[#C7A66A]" aria-hidden="true" />

            <p className="font-luxury-sans text-sm leading-relaxed text-[#756C70]">
              {current.craftsmanshipDesc}
            </p>

            <dl className="mt-6 divide-y divide-[#DDD0BE]/80 border-y border-[#DDD0BE]/80">
              <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3">
                <dt className="font-luxury-sans text-xs font-medium uppercase tracking-[0.14em] text-[#756C70]">
                  Metal Concept
                </dt>
                <dd className="font-luxury-sans text-sm text-[#29242A] sm:col-span-2">
                  {current.metalType}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3">
                <dt className="font-luxury-sans text-xs font-medium uppercase tracking-[0.14em] text-[#756C70]">
                  Example Purity
                </dt>
                <dd className="font-luxury-sans text-sm text-[#29242A] sm:col-span-2">
                  {current.puritySpec}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3">
                <dt className="font-luxury-sans text-xs font-medium uppercase tracking-[0.14em] text-[#756C70]">
                  Design Inspiration
                </dt>
                <dd className="font-luxury-sans text-sm text-[#29242A] sm:col-span-2">
                  {current.inspiration}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3">
                <dt className="font-luxury-sans text-xs font-medium uppercase tracking-[0.14em] text-[#756C70]">
                  Finishing Style
                </dt>
                <dd className="font-luxury-sans text-sm text-[#29242A] sm:col-span-2">
                  {current.finishStyle}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3">
                <dt className="font-luxury-sans text-xs font-medium uppercase tracking-[0.14em] text-[#756C70]">
                  Gemstone Concept
                </dt>
                <dd className="font-luxury-sans text-sm text-[#29242A] sm:col-span-2">
                  {current.gemstoneConcept}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3">
                <dt className="font-luxury-sans text-xs font-medium uppercase tracking-[0.14em] text-[#756C70]">
                  Suitable Occasions
                </dt>
                <dd className="font-luxury-sans text-sm text-[#29242A] sm:col-span-2">
                  {current.occasions}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-6 flex items-start gap-2.5 rounded-[3px] border border-[#DDD0BE] bg-[#F2ECE3] p-3.5">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C7A66A]" aria-hidden="true" />
            <p className="font-luxury-sans text-xs leading-relaxed text-[#756C70]">
              {BRAND.notices.illustrativeSpecs}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

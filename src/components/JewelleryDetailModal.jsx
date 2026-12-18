import { useEffect } from 'react';
import { X, ArrowRight, Info } from 'lucide-react';
import { BRAND } from '../config/brand';

export default function JewelleryDetailModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [item, onClose]);

  if (!item) return null;

  const { modalDetails } = item;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-jewellery-title"
    >
      <div
        className="fixed inset-0 bg-[#1B1420]/75 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[4px] border border-[#C7A66A]/50 bg-[#FCF9F3] shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close jewellery details"
          className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-[3px] border border-[#DDD0BE] bg-[#FCF9F3]/95 text-[#302036] transition-colors hover:border-[#C7A66A]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Imagery */}
          <div className="relative aspect-[4/4.2] bg-[#1B1420] md:col-span-5 md:aspect-auto">
            <img
              src={item.image}
              alt={item.alt}
              className="h-full w-full object-cover"
            />
            <span className="absolute bottom-4 left-4 rounded-[2px] border border-[#C7A66A]/60 bg-[#1B1420]/85 px-3 py-1 font-luxury-sans text-[10px] uppercase tracking-[0.2em] text-[#FCF9F3]">
              Illustrative Concept
            </span>
          </div>

          {/* Specifications */}
          <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
            <div>
              <p className="font-luxury-display text-xs uppercase tracking-[0.22em] text-[#AC7278]">
                {item.category}
              </p>
              <h3
                id="modal-jewellery-title"
                className="mt-1 font-luxury-serif text-3xl font-medium text-[#302036]"
              >
                {item.name}
              </h3>
              <div className="my-4 h-[1px] w-12 bg-[#C7A66A]" aria-hidden="true" />

              <p className="font-luxury-sans text-sm leading-relaxed text-[#29242A]">
                {modalDetails.designOverview}
              </p>

              <dl className="mt-6 space-y-3 border-t border-[#DDD0BE] pt-5 text-sm">
                <div className="grid grid-cols-1 gap-1 sm:grid-cols-3">
                  <dt className="font-luxury-sans text-xs font-medium uppercase tracking-[0.14em] text-[#756C70]">
                    Example Material
                  </dt>
                  <dd className="font-luxury-sans text-[#29242A] sm:col-span-2">
                    {modalDetails.materialConcept}
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-1 sm:grid-cols-3">
                  <dt className="font-luxury-sans text-xs font-medium uppercase tracking-[0.14em] text-[#756C70]">
                    Stone Motif
                  </dt>
                  <dd className="font-luxury-sans text-[#29242A] sm:col-span-2">
                    {modalDetails.stoneConcept}
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-1 sm:grid-cols-3">
                  <dt className="font-luxury-sans text-xs font-medium uppercase tracking-[0.14em] text-[#756C70]">
                    Example Proportions
                  </dt>
                  <dd className="font-luxury-sans text-[#29242A] sm:col-span-2">
                    {modalDetails.dimensions}
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-1 sm:grid-cols-3">
                  <dt className="font-luxury-sans text-xs font-medium uppercase tracking-[0.14em] text-[#756C70]">
                    Surface Finish
                  </dt>
                  <dd className="font-luxury-sans text-[#29242A] sm:col-span-2">
                    {modalDetails.finish}
                  </dd>
                </div>
              </dl>

              <div className="mt-5">
                <p className="font-luxury-sans text-xs font-medium uppercase tracking-[0.14em] text-[#756C70]">
                  Recommended Styling Occasions
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {modalDetails.occasions.map((occ) => (
                    <span
                      key={occ}
                      className="rounded-[2px] border border-[#DDD0BE] bg-[#F2ECE3] px-3 py-1 font-luxury-sans text-xs text-[#302036]"
                    >
                      {occ}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-4 border-t border-[#DDD0BE] pt-5">
              <div className="flex items-start gap-2.5 rounded-[3px] border border-[#DDD0BE] bg-[#F2ECE3]/75 p-3">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C7A66A]" aria-hidden="true" />
                <p className="font-luxury-sans text-xs leading-relaxed text-[#756C70]">
                  {BRAND.notices.illustrativeSpecs}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-[3px] border border-[#DDD0BE] px-4 py-2.5 font-luxury-sans text-xs font-medium uppercase tracking-[0.16em] text-[#756C70] hover:border-[#302036] hover:text-[#302036]"
                >
                  Close
                </button>
                <a
                  href="#contact"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-[3px] border border-[#C7A66A]/65 bg-[#302036] px-5 py-2.5 font-luxury-sans text-xs font-medium uppercase tracking-[0.16em] text-[#FCF9F3] transition-colors hover:bg-[#1B1420]"
                >
                  <span>Enquire About This Concept</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

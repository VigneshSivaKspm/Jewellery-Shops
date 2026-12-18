import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onPrev,
  onNext,
}) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen) return null;

  const current = items[activeIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`Gallery view: ${current.caption}`}
    >
      <div
        className="fixed inset-0 bg-[#1B1420]/90 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 flex max-h-[90vh] w-full max-w-5xl flex-col items-center">
        <div className="flex w-full items-center justify-between pb-4 text-[#FCF9F3]">
          <span className="font-luxury-sans text-xs uppercase tracking-[0.22em] text-[#C7A66A]">
            {String(activeIndex + 1).padStart(2, '0')} /{' '}
            {String(items.length).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery lightbox"
            className="inline-flex h-10 w-10 items-center justify-center rounded-[3px] border border-[#C7A66A]/40 bg-[#1B1420] text-[#FCF9F3] transition-colors hover:border-[#C7A66A]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative flex w-full items-center justify-center overflow-hidden rounded-[4px] border border-[#C7A66A]/35 bg-[#1B1420]">
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous gallery photograph"
            className="absolute left-3 z-20 inline-flex h-11 w-11 items-center justify-center rounded-[3px] border border-[#C7A66A]/45 bg-[#1B1420]/80 text-[#FCF9F3] transition-colors hover:border-[#C7A66A] hover:bg-[#302036]"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <img
            src={current.image}
            alt={current.alt}
            className="max-h-[70vh] w-auto max-w-full object-contain"
          />

          <button
            type="button"
            onClick={onNext}
            aria-label="Next gallery photograph"
            className="absolute right-3 z-20 inline-flex h-11 w-11 items-center justify-center rounded-[3px] border border-[#C7A66A]/45 bg-[#1B1420]/80 text-[#FCF9F3] transition-colors hover:border-[#C7A66A] hover:bg-[#302036]"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 text-center">
          <p className="font-luxury-serif text-xl text-[#FCF9F3]">
            {current.caption}
          </p>
          <p className="mt-1 font-luxury-sans text-xs uppercase tracking-[0.18em] text-[#E7D8CE]/75">
            {current.category}
          </p>
        </div>
      </div>
    </div>
  );
}

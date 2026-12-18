import { useEffect } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import { BRAND } from '../config/brand';

export default function MobileMenu({ isOpen, onClose, onSelectCollectionFilter }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleLinkClick = (item) => {
    if (item.filter && onSelectCollectionFilter) {
      onSelectCollectionFilter(item.filter);
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#1B1420]/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 flex w-full max-w-sm flex-col justify-between bg-[#FCF9F3] px-6 py-6 shadow-2xl border-l border-[#DDD0BE]">
        <div>
          <div className="flex items-center justify-between border-b border-[#DDD0BE] pb-5">
            <div className="flex items-center gap-3">
              <img
                src={BRAND.logo.localPath}
                onError={(e) => {
                  e.currentTarget.src = BRAND.logo.officialUrl;
                }}
                alt={BRAND.logo.alt}
                className="h-9 w-auto object-contain"
                width="36"
                height="36"
              />
              <div>
                <p className="font-luxury-display text-base tracking-[0.16em] text-[#302036]">
                  {BRAND.name}
                </p>
                <p className="font-luxury-serif text-xs italic text-[#756C70]">
                  {BRAND.tagline}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[3px] border border-[#DDD0BE] text-[#302036] hover:border-[#C7A66A]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile Navigation Links" className="mt-6">
            <ul className="space-y-1">
              {BRAND.navigation.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={() => handleLinkClick(item)}
                    className="flex items-center justify-between border-b border-[#DDD0BE]/50 py-3.5 font-luxury-serif text-xl text-[#302036] transition-colors hover:text-[#AC7278]"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#C7A66A]" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="space-y-4 pt-6 border-t border-[#DDD0BE]">
          <a
            href="#contact"
            onClick={onClose}
            className="flex w-full items-center justify-center rounded-[3px] border border-[#C7A66A]/65 bg-[#302036] px-5 py-3.5 font-luxury-sans text-xs font-medium uppercase tracking-[0.18em] text-[#FCF9F3] transition-colors hover:bg-[#1B1420]"
          >
            Showroom Enquiry — Demo
          </a>
          <p className="text-center font-luxury-sans text-xs text-[#756C70]">
            {BRAND.contact.hours}
          </p>
        </div>
      </div>
    </div>
  );
}

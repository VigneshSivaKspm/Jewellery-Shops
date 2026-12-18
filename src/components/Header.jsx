import { useState, useEffect } from 'react';
import { Menu, MapPin, Sparkles } from 'lucide-react';
import { BRAND } from '../config/brand';
import MobileMenu from './MobileMenu';

export default function Header({ onSelectCollectionFilter }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 48);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (item) => {
    if (item.filter && onSelectCollectionFilter) {
      onSelectCollectionFilter(item.filter);
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-500 border-b border-[#DDD0BE]/80 ${
          isScrolled
            ? 'bg-[#FCF9F3]/95 backdrop-blur-md shadow-[0_8px_30px_-14px_rgba(48,32,54,0.12)]'
            : 'bg-[#FCF9F3]'
        }`}
      >
        {/* Desktop Upper Brand Tier — smoothly compacts on scroll */}
        <div
          className={`hidden lg:block overflow-hidden transition-all duration-500 border-b border-[#DDD0BE]/60 ${
            isScrolled ? 'max-h-0 opacity-0 border-b-0' : 'max-h-32 opacity-100'
          }`}
        >
          <div className="mx-auto grid max-w-7xl grid-cols-3 items-center px-8 py-4">
            {/* Left utility: Showroom Enquiry */}
            <div className="flex items-center">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#756C70] transition-colors hover:text-[#302036]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#C7A66A]" aria-hidden="true" />
                <span>Showroom Enquiry</span>
              </a>
            </div>

            {/* Center Brand Identity */}
            <a
              href="#home"
              className="group flex flex-col items-center text-center focus-visible:outline-none"
              aria-label="LEO Jewellers Home"
            >
              <div className="flex items-center gap-3">
                <img
                  src={BRAND.logo.localPath}
                  onError={(e) => {
                    e.currentTarget.src = BRAND.logo.officialUrl;
                  }}
                  alt={BRAND.logo.alt}
                  className="h-11 w-auto object-contain"
                  width="44"
                  height="44"
                />
                <div className="flex flex-col items-start">
                  <span className="font-luxury-display text-xl tracking-[0.18em] text-[#302036]">
                    {BRAND.name}
                  </span>
                  <span className="font-luxury-serif text-[13px] italic tracking-wide text-[#756C70]">
                    {BRAND.tagline}
                  </span>
                </div>
              </div>
            </a>

            {/* Right utility: Collection Access */}
            <div className="flex items-center justify-end">
              <a
                href="#collections"
                onClick={() => onSelectCollectionFilter?.('All')}
                className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#756C70] transition-colors hover:text-[#302036]"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#C7A66A]" aria-hidden="true" />
                <span>Explore Collections</span>
              </a>
            </div>
          </div>
        </div>

        {/* Desktop Navigation Tier */}
        <div className="hidden lg:block">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-3">
            {/* Compact brand mark visible only when scrolled */}
            <a
              href="#home"
              className={`flex items-center gap-2.5 transition-all duration-300 ${
                isScrolled
                  ? 'opacity-100 translate-x-0 pointer-events-auto'
                  : 'opacity-0 -translate-x-2 pointer-events-none w-0 overflow-hidden'
              }`}
              tabIndex={isScrolled ? 0 : -1}
            >
              <img
                src={BRAND.logo.localPath}
                onError={(e) => {
                  e.currentTarget.src = BRAND.logo.officialUrl;
                }}
                alt={BRAND.logo.alt}
                className="h-8 w-auto object-contain"
                width="32"
                height="32"
              />
              <span className="font-luxury-display text-sm tracking-[0.18em] text-[#302036] whitespace-nowrap">
                {BRAND.name}
              </span>
            </a>

            <nav aria-label="Primary Navigation" className="mx-auto">
              <ul className="flex items-center gap-7">
                {BRAND.navigation.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={() => handleNavClick(item)}
                      className="relative py-1 font-luxury-sans text-[13px] font-medium uppercase tracking-[0.16em] text-[#29242A] transition-colors hover:text-[#302036] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#C7A66A] after:transition-all after:duration-300 hover:after:w-full"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <a
              href="#showroom"
              className="inline-flex shrink-0 items-center justify-center rounded-[3px] border border-[#C7A66A]/65 bg-[#302036] px-5 py-2.5 font-luxury-sans text-xs font-medium uppercase tracking-[0.18em] text-[#FCF9F3] transition-all duration-300 hover:bg-[#1B1420] hover:border-[#C7A66A]"
            >
              Visit Our Showroom
            </a>
          </div>
        </div>

        {/* Mobile Header */}
        <div className="flex items-center justify-between px-4 py-3 sm:px-6 lg:hidden">
          <a href="#home" className="flex items-center gap-2.5 min-w-0">
            <img
              src={BRAND.logo.localPath}
              onError={(e) => {
                e.currentTarget.src = BRAND.logo.officialUrl;
              }}
              alt={BRAND.logo.alt}
              className="h-9 w-auto shrink-0 object-contain"
              width="36"
              height="36"
            />
            <span className="truncate font-luxury-display text-sm tracking-[0.15em] text-[#302036] sm:text-base">
              {BRAND.name}
            </span>
          </a>

          <div className="flex items-center gap-2.5">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center rounded-[3px] border border-[#C7A66A]/70 bg-[#302036] px-3.5 py-2 font-luxury-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[#FCF9F3]"
            >
              Enquiry
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-[3px] border border-[#DDD0BE] bg-[#FCF9F3] text-[#302036] transition-colors hover:border-[#C7A66A]"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onSelectCollectionFilter={onSelectCollectionFilter}
      />
    </>
  );
}

import { Globe, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { BRAND } from '../config/brand';
import DeveloperCredit from './DeveloperCredit';

export default function Footer({ onSelectCollectionFilter }) {
  return (
    <footer
      className="bg-[#1B1420] text-[#FCF9F3] border-t border-[#C7A66A]/30"
      data-aos="fade-in"
    >
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 lg:px-8 lg:pt-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1 — Brand Identity */}
          <div className="lg:col-span-4">
            <a href="#home" className="inline-flex items-center gap-3.5">
              <img
                src={BRAND.logo.localPath}
                onError={(e) => {
                  e.currentTarget.src = BRAND.logo.officialUrl;
                }}
                alt={BRAND.logo.alt}
                className="h-12 w-auto object-contain"
                width="48"
                height="48"
              />
              <div>
                <p className="font-luxury-display text-lg tracking-[0.18em] text-[#FCF9F3]">
                  {BRAND.name}
                </p>
                <p className="font-luxury-serif text-sm italic text-[#C7A66A]">
                  {BRAND.tagline}
                </p>
              </div>
            </a>

            <p className="mt-5 max-w-sm font-luxury-sans text-sm leading-relaxed text-[#E7D8CE]/80">
              A demonstration jewellery house celebrating traditional craftsmanship,
              contemporary elegance and life&apos;s meaningful moments.
            </p>
          </div>

          {/* Column 2 — Jewellery Collections */}
          <div className="lg:col-span-2">
            <h3 className="font-luxury-display text-xs uppercase tracking-[0.24em] text-[#C7A66A]">
              Jewellery Collections
            </h3>
            <ul className="mt-4 space-y-2.5 font-luxury-sans text-sm text-[#E7D8CE]/85">
              {[
                { label: 'Gold Jewellery', filter: 'Gold' },
                { label: 'Diamond Jewellery', filter: 'Diamond' },
                { label: 'Bridal Jewellery', filter: 'Bridal' },
                { label: 'Temple Jewellery', filter: 'Traditional' },
                { label: 'Silver Jewellery', filter: 'Silver' },
                { label: 'Contemporary Jewellery', filter: 'Contemporary' },
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href="#collections"
                    onClick={() => onSelectCollectionFilter?.(item.filter)}
                    className="transition-colors hover:text-[#C7A66A]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Customer Experience */}
          <div className="lg:col-span-3">
            <h3 className="font-luxury-display text-xs uppercase tracking-[0.24em] text-[#C7A66A]">
              Customer Experience
            </h3>
            <ul className="mt-4 space-y-2.5 font-luxury-sans text-sm text-[#E7D8CE]/85">
              <li>
                <a href="#custom-jewellery" className="transition-colors hover:text-[#C7A66A]">
                  Custom Jewellery
                </a>
              </li>
              <li>
                <a href="#jewellery-care" className="transition-colors hover:text-[#C7A66A]">
                  Jewellery Care
                </a>
              </li>
              <li>
                <a href="#education" className="transition-colors hover:text-[#C7A66A]">
                  Gold Purity Information
                </a>
              </li>
              <li>
                <a href="#showroom" className="transition-colors hover:text-[#C7A66A]">
                  Showroom Experience
                </a>
              </li>
              <li>
                <a href="#faq" className="transition-colors hover:text-[#C7A66A]">
                  Frequently Asked Questions
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4 — Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-luxury-display text-xs uppercase tracking-[0.24em] text-[#C7A66A]">
              Contact (Demo Placeholders)
            </h3>
            <ul className="mt-4 space-y-3 font-luxury-sans text-sm text-[#E7D8CE]/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C7A66A]" aria-hidden="true" />
                <span>{BRAND.contact.location}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#C7A66A]" aria-hidden="true" />
                <span>{BRAND.contact.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#C7A66A]" aria-hidden="true" />
                <span>{BRAND.contact.email}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#C7A66A]" aria-hidden="true" />
                <span>{BRAND.contact.hours}</span>
              </li>
            </ul>

            {/* Demonstration social media icons without fake external destinations */}
            <div className="mt-5 flex items-center gap-3">
              <span
                role="img"
                aria-label="Instagram (Demonstration Placeholder)"
                title="Instagram — Demonstration Placeholder"
                className="inline-flex h-9 w-9 items-center justify-center rounded-[3px] border border-[#C7A66A]/35 bg-[#302036]/60 text-[#E7D8CE]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </span>
              <span
                role="img"
                aria-label="Facebook (Demonstration Placeholder)"
                title="Facebook — Demonstration Placeholder"
                className="inline-flex h-9 w-9 items-center justify-center rounded-[3px] border border-[#C7A66A]/35 bg-[#302036]/60 text-[#E7D8CE]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </span>
              <span
                role="img"
                aria-label="Digital Lookbook (Demonstration Placeholder)"
                title="Digital Lookbook — Demonstration Placeholder"
                className="inline-flex h-9 w-9 items-center justify-center rounded-[3px] border border-[#C7A66A]/35 bg-[#302036]/60 text-[#E7D8CE]"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </div>
        </div>

        {/* Legal Information */}
        <div className="mt-12 border-t border-[#C7A66A]/20 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <p className="font-luxury-sans text-xs text-[#E7D8CE]/75">
              Copyright &copy; 2026 {BRAND.name}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-5 font-luxury-sans text-xs text-[#E7D8CE]/75">
              <span>Privacy Policy — Demo</span>
              <span className="h-3 w-[1px] bg-[#C7A66A]/35" aria-hidden="true" />
              <span>Terms and Conditions — Demo</span>
            </div>
          </div>

          <p className="mt-4 text-center font-luxury-sans text-xs leading-relaxed text-[#E7D8CE]/60 sm:text-left">
            {BRAND.notices.footerDisclaimer}
          </p>
        </div>

        {/* Mandatory Developer Credit */}
        <DeveloperCredit />
      </div>
    </footer>
  );
}

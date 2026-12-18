import { Info, Lock } from 'lucide-react';
import { BRAND } from '../config/brand';

const COLLECTION_OPTIONS = [
  'Gold Jewellery',
  'Diamond Jewellery',
  'Bridal Jewellery',
  'Temple Jewellery',
  'Everyday Jewellery',
  'Silver Jewellery',
  'Gemstone Jewellery',
  "Men's Jewellery",
  "Kids' Jewellery",
  'Custom Jewellery',
];

const JEWELLERY_TYPES = [
  'Necklace / Haram',
  'Bridal Set / Choker',
  'Ring',
  'Earrings / Jhumkas',
  'Bangles / Bracelet',
  'Pendant / Chain',
  'Anklet',
  'Bespoke Concept',
];

const OCCASIONS = [
  'Wedding Celebrations',
  'Engagement & Anniversary',
  'Festive Celebrations',
  'Birthday & Personal Gifting',
  'Everyday Elegance',
  'Special Achievements',
];

export default function DemoEnquiry() {
  return (
    <div className="rounded-[4px] border border-[#DDD0BE] bg-[#FCF9F3] p-6 shadow-[0_18px_46px_-22px_rgba(48,32,54,0.16)] sm:p-8 lg:p-10">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DDD0BE] pb-5">
        <div>
          <p className="font-luxury-display text-xs uppercase tracking-[0.22em] text-[#AC7278]">
            Static Interface Preview
          </p>
          <h3 className="mt-1 font-luxury-serif text-2xl font-medium text-[#302036] sm:text-3xl">
            Showroom Enquiry Form — Demo
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#DDD0BE] bg-[#F2ECE3] px-3 py-1 font-luxury-sans text-[11px] uppercase tracking-[0.16em] text-[#756C70]">
          <Lock className="h-3 w-3 text-[#C7A66A]" aria-hidden="true" />
          <span>Non-Submitting Demo</span>
        </span>
      </div>

      <div className="mt-5 flex items-start gap-2.5 rounded-[3px] border border-[#C7A66A]/45 bg-[#F2ECE3]/80 p-3.5">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#302036]" aria-hidden="true" />
        <p className="font-luxury-sans text-xs leading-relaxed text-[#29242A]">
          {BRAND.notices.enquiryDemo}
        </p>
      </div>

      <form
        onSubmit={(e) => e.preventDefault()}
        aria-label="Demonstration Showroom Enquiry Interface"
        className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2"
      >
        <div>
          <label
            htmlFor="demo-full-name"
            className="block font-luxury-sans text-xs font-medium uppercase tracking-[0.14em] text-[#756C70]"
          >
            Full Name
          </label>
          <input
            id="demo-full-name"
            type="text"
            disabled
            placeholder="Sample Visitor Name (Demo Only)"
            className="mt-1.5 w-full cursor-not-allowed rounded-[3px] border border-[#DDD0BE] bg-[#F2ECE3]/65 px-3.5 py-2.5 font-luxury-sans text-sm text-[#756C70] placeholder:text-[#756C70]/70"
          />
        </div>

        <div>
          <label
            htmlFor="demo-contact-number"
            className="block font-luxury-sans text-xs font-medium uppercase tracking-[0.14em] text-[#756C70]"
          >
            Contact Number
          </label>
          <input
            id="demo-contact-number"
            type="tel"
            disabled
            placeholder="+91 XXXXX XXXXX (Demo Only)"
            className="mt-1.5 w-full cursor-not-allowed rounded-[3px] border border-[#DDD0BE] bg-[#F2ECE3]/65 px-3.5 py-2.5 font-luxury-sans text-sm text-[#756C70] placeholder:text-[#756C70]/70"
          />
        </div>

        <div>
          <label
            htmlFor="demo-email"
            className="block font-luxury-sans text-xs font-medium uppercase tracking-[0.14em] text-[#756C70]"
          >
            Email Address
          </label>
          <input
            id="demo-email"
            type="email"
            disabled
            placeholder="visitor@example.com (Demo Only)"
            className="mt-1.5 w-full cursor-not-allowed rounded-[3px] border border-[#DDD0BE] bg-[#F2ECE3]/65 px-3.5 py-2.5 font-luxury-sans text-sm text-[#756C70] placeholder:text-[#756C70]/70"
          />
        </div>

        <div>
          <label
            htmlFor="demo-collection"
            className="block font-luxury-sans text-xs font-medium uppercase tracking-[0.14em] text-[#756C70]"
          >
            Jewellery Collection
          </label>
          <select
            id="demo-collection"
            disabled
            defaultValue="Bridal Jewellery"
            className="mt-1.5 w-full cursor-not-allowed rounded-[3px] border border-[#DDD0BE] bg-[#F2ECE3]/65 px-3.5 py-2.5 font-luxury-sans text-sm text-[#756C70]"
          >
            {COLLECTION_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="demo-type"
            className="block font-luxury-sans text-xs font-medium uppercase tracking-[0.14em] text-[#756C70]"
          >
            Preferred Jewellery Type
          </label>
          <select
            id="demo-type"
            disabled
            defaultValue="Bridal Set / Choker"
            className="mt-1.5 w-full cursor-not-allowed rounded-[3px] border border-[#DDD0BE] bg-[#F2ECE3]/65 px-3.5 py-2.5 font-luxury-sans text-sm text-[#756C70]"
          >
            {JEWELLERY_TYPES.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="demo-occasion"
            className="block font-luxury-sans text-xs font-medium uppercase tracking-[0.14em] text-[#756C70]"
          >
            Occasion
          </label>
          <select
            id="demo-occasion"
            disabled
            defaultValue="Wedding Celebrations"
            className="mt-1.5 w-full cursor-not-allowed rounded-[3px] border border-[#DDD0BE] bg-[#F2ECE3]/65 px-3.5 py-2.5 font-luxury-sans text-sm text-[#756C70]"
          >
            {OCCASIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="demo-visit-date"
            className="block font-luxury-sans text-xs font-medium uppercase tracking-[0.14em] text-[#756C70]"
          >
            Interested Showroom Visit Date
          </label>
          <input
            id="demo-visit-date"
            type="text"
            disabled
            placeholder="Preferred Date Placeholder (Non-Submitting Demo)"
            className="mt-1.5 w-full cursor-not-allowed rounded-[3px] border border-[#DDD0BE] bg-[#F2ECE3]/65 px-3.5 py-2.5 font-luxury-sans text-sm text-[#756C70] placeholder:text-[#756C70]/70"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="demo-custom-req"
            className="block font-luxury-sans text-xs font-medium uppercase tracking-[0.14em] text-[#756C70]"
          >
            Custom Design Requirements
          </label>
          <input
            id="demo-custom-req"
            type="text"
            disabled
            placeholder="Illustrative customisation notes placeholder (Demo Only)"
            className="mt-1.5 w-full cursor-not-allowed rounded-[3px] border border-[#DDD0BE] bg-[#F2ECE3]/65 px-3.5 py-2.5 font-luxury-sans text-sm text-[#756C70] placeholder:text-[#756C70]/70"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="demo-message"
            className="block font-luxury-sans text-xs font-medium uppercase tracking-[0.14em] text-[#756C70]"
          >
            Additional Message
          </label>
          <textarea
            id="demo-message"
            rows={3}
            disabled
            placeholder="Static demonstration message field — no data is collected or transmitted."
            className="mt-1.5 w-full cursor-not-allowed resize-none rounded-[3px] border border-[#DDD0BE] bg-[#F2ECE3]/65 px-3.5 py-2.5 font-luxury-sans text-sm text-[#756C70] placeholder:text-[#756C70]/70"
          />
        </div>

        <div className="sm:col-span-2 pt-2">
          <button
            type="button"
            disabled
            aria-disabled="true"
            className="inline-flex w-full cursor-not-allowed items-center justify-center rounded-[3px] border border-[#C7A66A]/40 bg-[#302036]/75 px-6 py-3.5 font-luxury-sans text-xs font-medium uppercase tracking-[0.2em] text-[#FCF9F3]/85"
          >
            Request Showroom Enquiry — Demo
          </button>
        </div>
      </form>
    </div>
  );
}

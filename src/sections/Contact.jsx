import { MapPin, Phone, Mail, Clock, Building2, Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import DemoEnquiry from '../components/DemoEnquiry';
import { BRAND } from '../config/brand';

export default function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-[#DDD0BE] bg-[#F2ECE3] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact & Showroom Enquiry"
          title="Your Jewellery Journey Begins Here."
          description="Preview how showroom contact details and enquiry interfaces are structured for a fine jewellery house. All details below are fictional demonstration placeholders."
        />

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column — Placeholder Contact Card & Static Showroom Location */}
          <div className="space-y-6 lg:col-span-5" data-aos="fade-right">
            <div className="rounded-[4px] border border-[#C7A66A]/45 bg-[#302036] p-7 text-[#FCF9F3] sm:p-8">
              <span className="font-luxury-display text-[11px] uppercase tracking-[0.24em] text-[#C7A66A]">
                Demonstration Contact Details
              </span>
              <h3 className="mt-1.5 font-luxury-serif text-3xl font-medium text-[#FCF9F3]">
                {BRAND.contact.businessName}
              </h3>
              <div className="my-4 h-[1px] w-12 bg-[#C7A66A]" aria-hidden="true" />

              <ul className="space-y-4 font-luxury-sans text-sm text-[#E7D8CE]/90">
                <li className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C7A66A]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#C7A66A]">
                      Location (Demo Placeholder)
                    </p>
                    <p className="mt-0.5">{BRAND.contact.location}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C7A66A]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#C7A66A]">
                      Phone (Demo Placeholder)
                    </p>
                    <p className="mt-0.5">{BRAND.contact.phone}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C7A66A]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#C7A66A]">
                      Email (Demo Placeholder)
                    </p>
                    <p className="mt-0.5">{BRAND.contact.email}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C7A66A]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#C7A66A]">
                      Showroom Hours (Demo Placeholder)
                    </p>
                    <p className="mt-0.5">{BRAND.contact.hours}</p>
                  </div>
                </li>
              </ul>

              <div className="mt-6 flex items-start gap-2 rounded-[3px] border border-[#C7A66A]/25 bg-[#1B1420]/55 p-3">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C7A66A]" aria-hidden="true" />
                <p className="font-luxury-sans text-xs text-[#E7D8CE]/80">
                  {BRAND.contact.placeholderNotice}
                </p>
              </div>
            </div>

            {/* Static Showroom Location Placeholder (No Live Map) */}
            <div className="rounded-[4px] border border-[#DDD0BE] bg-[#FCF9F3] p-6">
              <div className="flex items-center justify-between border-b border-[#DDD0BE] pb-3">
                <span className="font-luxury-display text-xs uppercase tracking-[0.22em] text-[#302036]">
                  Showroom Location Placeholder
                </span>
                <span className="font-luxury-sans text-[11px] uppercase tracking-[0.14em] text-[#AC7278]">
                  Static View
                </span>
              </div>
              <div className="mt-4 flex flex-col items-center justify-center rounded-[3px] border border-dashed border-[#C7A66A]/60 bg-[#F2ECE3]/70 px-6 py-10 text-center">
                <Building2 className="h-8 w-8 text-[#C7A66A]" aria-hidden="true" />
                <p className="mt-3 font-luxury-serif text-xl font-medium text-[#302036]">
                  Sample Jewellery Showroom
                </p>
                <p className="mt-1 font-luxury-sans text-sm text-[#756C70]">
                  Tamil Nadu, India (Fictional Demonstration Address)
                </p>
                <p className="mt-3 font-luxury-sans text-xs text-[#756C70]/85">
                  Interactive map services are intentionally omitted in this frontend-only
                  demonstration.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column — Demonstration Enquiry Form */}
          <div className="lg:col-span-7" data-aos="fade-left">
            <DemoEnquiry />
          </div>
        </div>
      </div>
    </section>
  );
}

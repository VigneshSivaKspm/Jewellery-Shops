import { Info } from 'lucide-react';
import { BRAND } from '../config/brand';

const DEMO_RATES = [
  { metal: '24K Gold', status: 'Live Rate Not Connected' },
  { metal: '22K Gold', status: 'Live Rate Not Connected' },
  { metal: '18K Gold', status: 'Live Rate Not Connected' },
  { metal: 'Silver', status: 'Live Rate Not Connected' },
];

export default function GoldRateDisplay() {
  return (
    <div className="mx-auto max-w-4xl rounded-[4px] border border-[#C7A66A]/45 bg-[#1B1420] p-6 text-[#FCF9F3] shadow-[0_20px_50px_-24px_rgba(27,20,32,0.5)] sm:p-8">
      <div className="flex flex-col gap-2 border-b border-[#C7A66A]/25 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="font-luxury-display text-[11px] uppercase tracking-[0.26em] text-[#C7A66A]">
            Demonstration Panel
          </span>
          <h3 className="mt-1 font-luxury-serif text-2xl font-medium text-[#FCF9F3] sm:text-3xl">
            Today&apos;s Gold Rate
          </h3>
        </div>
        <span className="inline-flex w-fit items-center rounded-[2px] border border-[#C7A66A]/40 bg-[#302036] px-3 py-1 font-luxury-sans text-[11px] uppercase tracking-[0.18em] text-[#E7D8CE]">
          Demo Status Only
        </span>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {DEMO_RATES.map((item) => (
          <div
            key={item.metal}
            className="flex items-center justify-between rounded-[3px] border border-[#C7A66A]/25 bg-[#302036]/55 px-4 py-3.5"
          >
            <span className="font-luxury-serif text-lg font-medium text-[#FCF9F3]">
              {item.metal}
            </span>
            <span className="font-luxury-sans text-xs tracking-wide text-[#C7A66A]">
              {item.status}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-start gap-2.5 rounded-[3px] border border-[#C7A66A]/20 bg-[#302036]/35 p-3.5">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C7A66A]" aria-hidden="true" />
        <p className="font-luxury-sans text-xs leading-relaxed text-[#E7D8CE]/85">
          {BRAND.notices.ratesDemo}
        </p>
      </div>
    </div>
  );
}

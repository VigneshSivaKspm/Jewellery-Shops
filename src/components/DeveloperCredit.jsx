import { BRAND } from '../config/brand';

export default function DeveloperCredit() {
  return (
    <div className="mt-12 border-t border-[#C7A66A]/25 pt-7">
      <p className="text-center font-luxury-sans text-sm font-semibold tracking-wide text-[#E7D8CE] whitespace-nowrap">
        <span>{BRAND.developer.prefix} </span>
        <a
          href={BRAND.developer.url}
          target="_blank"
          rel="noopener noreferrer"
          className="legendary-one-credit font-bold"
        >
          {BRAND.developer.name}
        </a>
      </p>
    </div>
  );
}

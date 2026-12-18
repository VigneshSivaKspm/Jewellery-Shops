export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  dark = false,
}) {
  const alignClasses =
    align === 'left'
      ? 'text-left items-start'
      : 'text-center items-center mx-auto';

  return (
    <div
      className={`flex max-w-3xl flex-col gap-3.5 ${alignClasses}`}
      data-aos="fade-up"
    >
      {eyebrow && (
        <div
          className={`flex items-center gap-3 ${
            align === 'center' ? 'justify-center' : 'justify-start'
          }`}
        >
          <span className="h-[1px] w-7 bg-[#C7A66A]" aria-hidden="true" />
          <span
            className={`font-luxury-display text-xs uppercase tracking-[0.26em] ${
              dark ? 'text-[#C7A66A]' : 'text-[#756C70]'
            }`}
          >
            {eyebrow}
          </span>
          {align === 'center' && (
            <span className="h-[1px] w-7 bg-[#C7A66A]" aria-hidden="true" />
          )}
        </div>
      )}

      <h2
        className={`font-luxury-serif text-[clamp(2rem,3.6vw,3.35rem)] font-medium leading-[1.12] tracking-[-0.01em] ${
          dark ? 'text-[#FCF9F3]' : 'text-[#302036]'
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`max-w-2xl font-luxury-sans text-[15px] leading-relaxed sm:text-base ${
            dark ? 'text-[#E7D8CE]/85' : 'text-[#756C70]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

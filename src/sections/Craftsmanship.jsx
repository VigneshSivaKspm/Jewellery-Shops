import SectionHeading from '../components/SectionHeading';

const STAGES = [
  {
    stage: 'Stage 01',
    title: 'Design Inspiration',
    description:
      'Explore traditional motifs, contemporary forms and personal design ideas.',
    image: '/images/gal-minimal-pendant.webp',
    alt: 'Minimal gold necklace draped thoughtfully beside studio reference notes',
  },
  {
    stage: 'Stage 02',
    title: 'Design Development',
    description:
      'Translate initial concepts into jewellery design sketches and technical concepts.',
    image: '/images/col-custom.webp',
    alt: 'Jeweller workbench prepared with design references and hand-shaping tools',
  },
  {
    stage: 'Stage 03',
    title: 'Material Selection',
    description:
      'Consider suitable metals, finishes and gemstone requirements for the intended design.',
    image: '/images/craft-2.webp',
    alt: 'Specialist using a jeweller loupe and tweezers to examine emerald gemstones beside a gold bezel',
  },
  {
    stage: 'Stage 04',
    title: 'Jewellery Crafting',
    description:
      'Illustrate the detailed formation, assembly and finishing of jewellery pieces.',
    image: '/images/craft-5.webp',
    alt: 'Artisan goldsmith using precision tweezers and micro-torch to form ornament links',
  },
  {
    stage: 'Stage 05',
    title: 'Stone Setting',
    description:
      'Show careful gemstone placement and setting techniques where relevant.',
    image: '/images/craft-6.webp',
    alt: 'Artisan hands using fine tweezers to position stones into a floral ring mount',
  },
  {
    stage: 'Stage 06',
    title: 'Polishing and Finishing',
    description:
      'Demonstrate refinement of surface appearance and final presentation.',
    image: '/images/about-artisan.webp',
    alt: 'Craftsman refining and finishing precious metal jewellery at the studio bench',
  },
  {
    stage: 'Stage 07',
    title: 'Final Inspection',
    description:
      'Illustrate the review of jewellery appearance, finish and design details.',
    image: '/images/craft-7.webp',
    alt: 'Finished necklaces and bracelets arranged inside an illuminated showroom case',
  },
];

export default function Craftsmanship() {
  return (
    <section
      id="craftsmanship"
      className="bg-[#1B1420] py-20 text-[#FCF9F3] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Craftsmanship and Jewellery Design"
          title="Where Artistry Meets Precision."
          description="An illustrative seven-stage craftsmanship journey tracing how inspired ideas evolve into finished jewellery pieces."
          dark
        />

        <div className="relative mt-14 space-y-6">
          {/* Subtle vertical connecting line on desktop */}
          <div
            className="pointer-events-none absolute bottom-10 left-8 top-10 hidden w-[1px] bg-gradient-to-b from-transparent via-[#C7A66A]/45 to-transparent lg:block"
            aria-hidden="true"
          />

          {STAGES.map((item, idx) => (
            <article
              key={item.stage}
              className="grid grid-cols-1 items-center gap-6 overflow-hidden rounded-[4px] border border-[#C7A66A]/25 bg-[#302036]/45 p-4 transition-colors hover:border-[#C7A66A]/60 sm:p-6 lg:grid-cols-12 lg:gap-8"
              data-aos="fade-up"
              data-aos-delay={(idx % 3) * 80}
            >
              <div className="flex items-center gap-4 lg:col-span-2">
                <span className="relative z-10 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[3px] border border-[#C7A66A]/65 bg-[#1B1420] font-luxury-display text-xs tracking-[0.18em] text-[#C7A66A]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="font-luxury-display text-xs uppercase tracking-[0.22em] text-[#C7A66A]">
                  {item.stage}
                </span>
              </div>

              <div className="lg:col-span-6">
                <h3 className="font-luxury-serif text-2xl font-medium text-[#FCF9F3] sm:text-[1.75rem]">
                  {item.title}
                </h3>
                <p className="mt-2 font-luxury-sans text-sm leading-relaxed text-[#E7D8CE]/85 sm:text-[15px]">
                  {item.description}
                </p>
              </div>

              <div className="overflow-hidden rounded-[3px] border border-[#C7A66A]/30 bg-[#1B1420] lg:col-span-4">
                <div className="aspect-[16/10]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-10 text-center font-luxury-sans text-xs tracking-wide text-[#E7D8CE]/70">
          Note: The stages above represent an illustrative jewellery craftsmanship concept
          for demonstration purposes.
        </p>
      </div>
    </section>
  );
}

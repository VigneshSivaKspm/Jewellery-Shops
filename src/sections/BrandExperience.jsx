import { Hammer, Sparkles, FileText, HeartHandshake } from 'lucide-react';

const PILLARS = [
  {
    icon: Hammer,
    title: 'Fine Craftsmanship',
    description:
      'Every motif is conceived with attention to proportion, surface finish and enduring structural grace.',
  },
  {
    icon: Sparkles,
    title: 'Timeless Designs',
    description:
      'Silhouettes balanced between South Indian heritage forms and understated contemporary elegance.',
  },
  {
    icon: FileText,
    title: 'Transparent Product Information',
    description:
      'Clear material education and illustrative specifications presented without ambiguous claims.',
  },
  {
    icon: HeartHandshake,
    title: 'Personalised Jewellery Experience',
    description:
      'Thoughtful guidance tailored around life’s celebrations, gifting milestones and bespoke ideas.',
  },
];

export default function BrandExperience() {
  return (
    <section
      aria-label="The LEO Jewellers Experience"
      className="border-b border-[#DDD0BE] bg-[#F2ECE3]"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="flex flex-col items-start border-l border-[#C7A66A]/45 pl-5"
                data-aos="fade-up"
                data-aos-delay={idx * 90}
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-[3px] border border-[#C7A66A]/45 bg-[#FCF9F3] text-[#302036]">
                  <Icon className="h-4.5 w-4.5 text-[#C7A66A]" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-luxury-serif text-xl font-medium text-[#302036]">
                  {pillar.title}
                </h3>
                <p className="mt-2 font-luxury-sans text-sm leading-relaxed text-[#756C70]">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

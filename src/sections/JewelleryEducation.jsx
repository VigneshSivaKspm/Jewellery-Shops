import { Info, ShieldAlert } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const PURITY_ROWS = [
  {
    purity: '24K',
    content: 'Nearly pure gold',
    context: 'Pure-gold products and selected jewellery designs',
  },
  {
    purity: '22K',
    content: 'Approximately 91.7%',
    context: 'Traditional gold jewellery',
  },
  {
    purity: '18K',
    content: '75%',
    context: 'Many gemstone-set and contemporary designs',
  },
  {
    purity: '14K',
    content: 'Approximately 58.3%',
    context: 'Selected everyday and contemporary jewellery',
  },
];

const FOUR_CS = [
  {
    title: 'Cut',
    description:
      'Refers to the proportions, symmetry and polish of a faceted diamond, influencing how light reflects through the stone.',
  },
  {
    title: 'Colour',
    description:
      'Evaluates the subtle absence or presence of tint across graded scales in colourless and fancy diamond categories.',
  },
  {
    title: 'Clarity',
    description:
      'Considers the visibility, position and nature of internal inclusions or external surface characteristics under magnification.',
  },
  {
    title: 'Carat Weight',
    description:
      'Measures the physical weight of a diamond, which interacts with cut proportions to determine visual presence.',
  },
];

export default function JewelleryEducation() {
  return (
    <section id="education" className="bg-[#FCF9F3] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Gold Purity & Jewellery Information"
          title="Understand the Details Behind Your Jewellery."
          description="General educational guidance on common gold purity concepts, diamond characteristics and hallmark verification practices."
        />

        {/* Gold Purity Concepts Table */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7" data-aos="fade-right">
            <h3 className="font-luxury-serif text-2xl font-medium text-[#302036] sm:text-3xl">
              Gold Purity Concepts
            </h3>
            <div className="mt-5 overflow-x-auto rounded-[4px] border border-[#DDD0BE] bg-[#FCF9F3]">
              <table className="w-full min-w-[460px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#DDD0BE] bg-[#F2ECE3]">
                    <th className="px-5 py-3.5 font-luxury-display text-xs uppercase tracking-[0.18em] text-[#302036]">
                      Gold Purity
                    </th>
                    <th className="px-5 py-3.5 font-luxury-display text-xs uppercase tracking-[0.18em] text-[#302036]">
                      Nominal Gold Content
                    </th>
                    <th className="px-5 py-3.5 font-luxury-display text-xs uppercase tracking-[0.18em] text-[#302036]">
                      General Jewellery Context
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DDD0BE]/70 font-luxury-sans text-sm">
                  {PURITY_ROWS.map((row) => (
                    <tr key={row.purity} className="hover:bg-[#F2ECE3]/40">
                      <td className="px-5 py-4 font-luxury-serif text-lg font-semibold text-[#302036]">
                        {row.purity}
                      </td>
                      <td className="px-5 py-4 text-[#29242A]">{row.content}</td>
                      <td className="px-5 py-4 text-[#756C70]">{row.context}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-4 flex items-start gap-2.5 rounded-[3px] border border-[#DDD0BE] bg-[#F2ECE3]/75 p-4">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C7A66A]" aria-hidden="true" />
              <p className="font-luxury-sans text-xs leading-relaxed text-[#756C70]">
                Actual material composition, purity, hallmarking and suitability depend on
                the specific jewellery item and should be confirmed through appropriate
                documentation.
              </p>
            </div>
          </div>

          {/* Hallmarking & Neutral Certification Education */}
          <div className="flex flex-col justify-between lg:col-span-5" data-aos="fade-left">
            <div className="rounded-[4px] border border-[#DDD0BE] bg-[#F2ECE3]/75 p-6 sm:p-8">
              <div className="flex items-center gap-2.5">
                <ShieldAlert className="h-5 w-5 text-[#C7A66A]" aria-hidden="true" />
                <h3 className="font-luxury-serif text-2xl font-medium text-[#302036]">
                  Hallmarking &amp; Documentation
                </h3>
              </div>
              <div className="my-4 h-[1px] w-12 bg-[#C7A66A]" aria-hidden="true" />
              <p className="font-luxury-sans text-sm leading-relaxed text-[#29242A]">
                When evaluating or purchasing fine jewellery in a real retail setting,
                customers should examine applicable hallmark markings and request relevant
                written documentation corresponding to the specific piece.
              </p>
              <p className="mt-3 font-luxury-sans text-xs leading-relaxed text-[#756C70]">
                Educational Notice: LEO Jewellers is a fictional demonstration brand. This
                website does not claim BIS registration, government approval, GIA or IGI
                certification, or verified hallmarking on any displayed imagery.
              </p>
            </div>

            <div className="mt-6 overflow-hidden rounded-[4px] border border-[#DDD0BE] bg-[#1B1420]">
              <div className="aspect-[16/9]">
                <img
                  src="/images/col-diamond.webp"
                  alt="Diamond pendant and earrings illustrating facet symmetry for general jewellery education"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Diamond Information — Four Cs */}
        <div className="mt-16 border-t border-[#DDD0BE] pt-14" data-aos="fade-up">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-luxury-display text-xs uppercase tracking-[0.24em] text-[#AC7278]">
                General Jewellery Education
              </span>
              <h3 className="mt-1 font-luxury-serif text-2xl font-medium text-[#302036] sm:text-3xl">
                Understanding Diamond Characteristics
              </h3>
            </div>
            <p className="max-w-md font-luxury-sans text-xs text-[#756C70]">
              Presented purely as general educational reference — not a verified
              assessment of any featured photograph or product concept.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FOUR_CS.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-[4px] border border-[#DDD0BE] bg-[#FCF9F3] p-6"
                data-aos="fade-up"
                data-aos-delay={idx * 75}
              >
                <span className="font-luxury-display text-xs uppercase tracking-[0.2em] text-[#C7A66A]">
                  0{idx + 1}
                </span>
                <h4 className="mt-2 font-luxury-serif text-2xl font-medium text-[#302036]">
                  {item.title}
                </h4>
                <p className="mt-2 font-luxury-sans text-sm leading-relaxed text-[#756C70]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

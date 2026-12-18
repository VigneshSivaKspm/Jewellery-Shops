import SectionHeading from '../components/SectionHeading';
import FAQAccordion from '../components/FAQAccordion';
import { FAQS } from '../data/faqs';

export default function FAQ() {
  return (
    <section id="faq" className="bg-[#FCF9F3] py-20 lg:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Frequently Asked Questions"
          title="Clarity on Every Detail."
          description="Answers regarding collections, illustrative specifications, demonstration pricing panels and showroom enquiries."
        />

        <div className="mt-12" data-aos="fade-up" data-aos-delay="100">
          <FAQAccordion items={FAQS} />
        </div>
      </div>
    </section>
  );
}

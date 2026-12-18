import SectionHeading from '../components/SectionHeading';
import JewellerySelector from '../components/JewellerySelector';

export default function JewelleryShowcase() {
  return (
    <section
      id="jewellery-showcase"
      className="border-t border-[#DDD0BE] bg-[#F2ECE3] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Interactive Jewellery Detail Experience"
          title="Beauty Is in the Details."
          description="Select an illustrative piece below to inspect its material composition concept, surface finish and occasion notes."
        />

        <div data-aos="fade-up" data-aos-delay="100">
          <JewellerySelector />
        </div>
      </div>
    </section>
  );
}

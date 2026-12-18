import { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import JewelleryCard from '../components/JewelleryCard';
import JewelleryDetailModal from '../components/JewelleryDetailModal';
import { FEATURED_JEWELLERY } from '../data/jewellery';
import { BRAND } from '../config/brand';

export default function FeaturedJewellery() {
  const [selectedPiece, setSelectedPiece] = useState(null);

  return (
    <section id="featured" className="border-t border-[#DDD0BE] bg-[#F2ECE3] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Jewellery Showcase"
          title="Exceptional Pieces. Extraordinary Details."
          description="Eight illustrative jewellery concepts showcasing form, surface finish and styling possibilities across gold, diamond, bridal, gemstone and silver categories."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_JEWELLERY.map((item, idx) => (
            <JewelleryCard
              key={item.id}
              item={item}
              index={idx}
              onSelect={setSelectedPiece}
            />
          ))}
        </div>

        <p className="mt-10 text-center font-luxury-sans text-xs text-[#756C70]">
          {BRAND.notices.illustrativeSpecs}
        </p>
      </div>

      <JewelleryDetailModal
        item={selectedPiece}
        onClose={() => setSelectedPiece(null)}
      />
    </section>
  );
}

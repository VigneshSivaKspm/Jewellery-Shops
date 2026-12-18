import { useState } from 'react';
import { Expand } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import GalleryLightbox from '../components/GalleryLightbox';

const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    image: '/images/hero-bridal-necklace.webp',
    alt: 'Traditional bridal gold choker necklace, earrings and bangles arranged on ceremonial tray',
    caption: 'Traditional Gold Necklace Suite',
    category: 'Gold Heritage',
    span: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'gal-2',
    image: '/images/bridal-saree.webp',
    alt: 'South Indian bride wearing layered temple haram and gold oddiyanam with silk saree',
    caption: 'Intricate South Indian Bridal Jewellery',
    category: 'Bridal Editorial',
    span: '',
  },
  {
    id: 'gal-3',
    image: '/images/feat-ring.webp',
    alt: 'Premium solitaire diamond engagement ring worn in soft natural light',
    caption: 'Premium Diamond Ring',
    category: 'Diamond Collection',
    span: '',
  },
  {
    id: 'gal-4',
    image: '/images/occ-5.webp',
    alt: 'Contemporary gold chain bracelet and delicate link detailing',
    caption: 'Contemporary Gold Bracelet & Chains',
    category: 'Modern Gold',
    span: '',
  },
  {
    id: 'gal-5',
    image: '/images/feat-bangles.webp',
    alt: 'Traditional engraved gold bangles resting on dark velvet',
    caption: 'Traditional Engraved Bangles',
    category: 'Gold Bangles',
    span: '',
  },
  {
    id: 'gal-6',
    image: '/images/col-temple.webp',
    alt: 'Detailed South Indian temple-inspired gold jhumka earring',
    caption: 'Detailed Temple Jewellery',
    category: 'Temple Craft',
    span: '',
  },
  {
    id: 'gal-7',
    image: '/images/gal-emerald-earrings.webp',
    alt: 'Emerald-inspired green gemstone drop earrings styled on cream pages',
    caption: 'Emerald-Inspired Gemstone Earrings',
    category: 'Coloured Gemstones',
    span: '',
  },
  {
    id: 'gal-8',
    image: '/images/gal-minimal-pendant.webp',
    alt: 'Minimal gold pendant resting softly in natural light',
    caption: 'Minimal Pendant Concept',
    category: 'Everyday Elegance',
    span: '',
  },
  {
    id: 'gal-9',
    image: '/images/feat-signet.webp',
    alt: 'Sculpted men’s ring photographed in crisp studio contrast',
    caption: "Men's Ring Concept",
    category: "Men's Jewellery",
    span: '',
  },
  {
    id: 'gal-10',
    image: '/images/col-silver.webp',
    alt: 'Traditional artisanal silver anklets with fine clasp motifs',
    caption: 'Silver Jewellery Collection',
    category: 'Artisanal Silver',
    span: '',
  },
  {
    id: 'gal-11',
    image: '/images/gifting-2.webp',
    alt: 'Luxury dark velvet-lined jewellery presentation boxes with fine rings',
    caption: 'Luxury Jewellery Presentation Box',
    category: 'Gifting & Presentation',
    span: '',
  },
  {
    id: 'gal-12',
    image: '/images/craft-7.webp',
    alt: 'Illuminated luxury jewellery showroom showcase displays',
    caption: 'Showroom Display Vitrine (Illustrative)',
    category: 'Boutique Experience',
    span: 'md:col-span-2',
  },
  {
    id: 'gal-13',
    image: '/images/gal-ruby-ring.webp',
    alt: 'Ruby-inspired crimson gemstone set in sculpted gold ring',
    caption: 'Crimson Gemstone Ring Study',
    category: 'Gemstone Artistry',
    span: '',
  },
];

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
    );
  };

  return (
    <section
      id="gallery"
      className="border-t border-[#DDD0BE] bg-[#F2ECE3] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Exclusive Jewellery Gallery"
          title="A World of Timeless Beauty."
          description="Thirteen distinct visual studies spanning traditional gold, bridal elegance, contemporary diamonds, gemstones, silver craft and boutique presentation."
        />

        <div className="mt-12 grid auto-rows-[240px] grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4 lg:gap-5">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`group relative overflow-hidden rounded-[4px] border border-[#DDD0BE] bg-[#1B1420] text-left focus-visible:ring-2 focus-visible:ring-[#C7A66A] ${item.span}`}
              data-aos="fade-up"
              data-aos-delay={(idx % 4) * 70}
              aria-label={`Open gallery image: ${item.caption}`}
            >
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                className="luxury-image-hover h-full w-full object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1B1420]/85 via-[#1B1420]/15 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
                aria-hidden="true"
              />
              <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-[3px] border border-[#C7A66A]/55 bg-[#1B1420]/75 text-[#FCF9F3] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <Expand className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="font-luxury-display text-[10px] uppercase tracking-[0.22em] text-[#C7A66A]">
                  {item.category}
                </p>
                <p className="mt-0.5 font-luxury-serif text-lg text-[#FCF9F3]">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <GalleryLightbox
        items={GALLERY_ITEMS}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
}

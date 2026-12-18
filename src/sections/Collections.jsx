import SectionHeading from '../components/SectionHeading';
import CollectionFilter from '../components/CollectionFilter';
import CollectionCard from '../components/CollectionCard';
import { COLLECTIONS, COLLECTION_FILTERS } from '../data/collections';

export default function Collections({ activeFilter, onFilterChange }) {
  const filteredCollections =
    activeFilter === 'All'
      ? COLLECTIONS
      : COLLECTIONS.filter((col) => col.categories.includes(activeFilter));

  return (
    <section id="collections" className="bg-[#FCF9F3] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Signature Jewellery Collections"
          title="Discover a Treasure for Every Story."
          description="From treasured traditional designs to refined contemporary creations, explore a world of jewellery curated for every style, celebration and meaningful moment."
        />

        <div className="mt-10" data-aos="fade-up" data-aos-delay="100">
          <CollectionFilter
            filters={COLLECTION_FILTERS}
            activeFilter={activeFilter}
            onChange={onFilterChange}
          />
        </div>

        {/* Exhibition-style asymmetric architectural grid */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:gap-8">
          {filteredCollections.map((collection, index) => (
            <CollectionCard
              key={collection.id}
              collection={collection}
              index={index}
              featured={index === 0 || (filteredCollections.length > 5 && index === 5)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

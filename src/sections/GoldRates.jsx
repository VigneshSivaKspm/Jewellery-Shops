import GoldRateDisplay from '../components/GoldRateDisplay';

export default function GoldRates() {
  return (
    <section
      id="gold-rates"
      className="border-y border-[#DDD0BE] bg-[#F2ECE3] py-16 lg:py-20"
      aria-label="Demonstration Gold Rate Information"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" data-aos="fade-up">
        <GoldRateDisplay />
      </div>
    </section>
  );
}

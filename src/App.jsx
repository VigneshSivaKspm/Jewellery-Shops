import { useEffect, useState } from 'react';
import AOS from 'aos';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import BrandExperience from './sections/BrandExperience';
import Collections from './sections/Collections';
import FeaturedJewellery from './sections/FeaturedJewellery';
import Bridal from './sections/Bridal';
import Occasions from './sections/Occasions';
import JewelleryShowcase from './sections/JewelleryShowcase';
import About from './sections/About';
import Craftsmanship from './sections/Craftsmanship';
import JewelleryEducation from './sections/JewelleryEducation';
import GoldRates from './sections/GoldRates';
import CustomJewellery from './sections/CustomJewellery';
import WhyChooseUs from './sections/WhyChooseUs';
import Gifting from './sections/Gifting';
import Gallery from './sections/Gallery';
import Showroom from './sections/Showroom';
import BrandStats from './sections/BrandStats';
import Testimonials from './sections/Testimonials';
import JewelleryCare from './sections/JewelleryCare';
import FAQ from './sections/FAQ';
import CTA from './sections/CTA';
import Contact from './sections/Contact';

export default function App() {
  const [collectionFilter, setCollectionFilter] = useState('All');

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    AOS.init({
      duration: prefersReducedMotion ? 0 : 850,
      offset: 80,
      easing: 'ease-out-cubic',
      once: true,
      disable: prefersReducedMotion,
    });
  }, []);

  useEffect(() => {
    AOS.refresh();
  }, [collectionFilter]);

  return (
    <div className="min-h-screen bg-[#FCF9F3] text-[#29242A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[3px] focus:bg-[#302036] focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-widest focus:text-[#FCF9F3]"
      >
        Skip to main content
      </a>

      <Header onSelectCollectionFilter={setCollectionFilter} />

      <main id="main-content">
        <Hero />
        <BrandExperience />
        <Collections
          activeFilter={collectionFilter}
          onFilterChange={setCollectionFilter}
        />
        <FeaturedJewellery />
        <Bridal onExploreBridal={() => setCollectionFilter('Bridal')} />
        <Occasions />
        <JewelleryShowcase />
        <About />
        <Craftsmanship />
        <JewelleryEducation />
        <GoldRates />
        <CustomJewellery />
        <WhyChooseUs />
        <Gifting />
        <Gallery />
        <Showroom />
        <BrandStats />
        <Testimonials />
        <JewelleryCare />
        <FAQ />
        <CTA />
        <Contact />
      </main>

      <Footer onSelectCollectionFilter={setCollectionFilter} />
    </div>
  );
}

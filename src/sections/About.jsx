export default function About() {
  return (
    <section id="about" className="bg-[#FCF9F3] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Dual Imagery */}
          <div className="grid grid-cols-12 gap-4 lg:col-span-6" data-aos="fade-right">
            <div className="col-span-7 overflow-hidden rounded-[4px] border border-[#DDD0BE] bg-[#1B1420] shadow-[0_18px_42px_-20px_rgba(48,32,54,0.2)]">
              <div className="aspect-[4/5]">
                <img
                  src="/images/about-artisan.webp"
                  alt="Jewellery artisan crafting fine metal details at a studio workbench"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="col-span-5 flex flex-col justify-end pt-10">
              <div className="overflow-hidden arch-frame border border-[#C7A66A]/55 bg-[#1B1420] shadow-[0_18px_42px_-20px_rgba(48,32,54,0.2)]">
                <div className="aspect-[3/4]">
                  <img
                    src="/images/craft-7.webp"
                    alt="Warmly lit luxury jewellery showroom display case"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Editorial Story, Mission & Vision */}
          <div className="lg:col-span-6" data-aos="fade-left">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#C7A66A]" aria-hidden="true" />
              <span className="font-luxury-display text-xs uppercase tracking-[0.26em] text-[#756C70]">
                About LEO Jewellers
              </span>
            </div>

            <h2 className="mt-4 font-luxury-serif text-[clamp(2rem,3.6vw,3.25rem)] font-medium leading-[1.12] text-[#302036]">
              A Celebration of Craft, Heritage and Individuality.
            </h2>

            <div className="my-6 h-[1px] w-16 bg-[#C7A66A]" aria-hidden="true" />

            <div className="space-y-4 font-luxury-sans text-[15px] leading-relaxed text-[#29242A]">
              <p>
                LEO Jewellers represents a contemporary jewellery house inspired by
                timeless artistry, cultural heritage and the meaningful role jewellery
                plays in people&apos;s lives.
              </p>
              <p>
                Our demonstration collection brings together traditional gold designs,
                refined diamond concepts, modern everyday jewellery and personalised
                creations for important milestones.
              </p>
              <p className="text-[#756C70]">
                With an emphasis on thoughtful design, craftsmanship and clear jewellery
                information, LEO Jewellers presents a premium showroom experience designed
                around every customer&apos;s unique story.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 border-t border-[#DDD0BE] pt-7 sm:grid-cols-2">
              <div className="rounded-[4px] border border-[#DDD0BE] bg-[#F2ECE3]/65 p-5">
                <h3 className="font-luxury-display text-xs uppercase tracking-[0.22em] text-[#AC7278]">
                  Our Mission
                </h3>
                <p className="mt-2 font-luxury-serif text-lg leading-snug text-[#302036]">
                  To celebrate meaningful moments through thoughtfully designed jewellery
                  and a refined customer experience.
                </p>
              </div>
              <div className="rounded-[4px] border border-[#DDD0BE] bg-[#F2ECE3]/65 p-5">
                <h3 className="font-luxury-display text-xs uppercase tracking-[0.22em] text-[#AC7278]">
                  Our Vision
                </h3>
                <p className="mt-2 font-luxury-serif text-lg leading-snug text-[#302036]">
                  To represent a modern jewellery destination where timeless heritage and
                  contemporary elegance exist together.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

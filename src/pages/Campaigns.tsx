import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Plus, Minus } from 'lucide-react';
import TealBorderDivider from '../components/TealBorderDivider';
import ProductsSection from '../components/ProductsSection';
import heritageImg from '../assets/images/program_cultural_heritage_1795673842713.jpg';
import livelihoodsImg from '../assets/images/program_artisan_livelihoods_1795673843738.jpg';

const CAMPAIGN_PILLARS = [
  {
    number: '01',
    title: 'Preserving Cultural Heritage',
    desc: "We safeguard northern Pakistan's centuries-old weaving, needlework, wool-felting, and woodcarving traditions, bringing heritage crafts such as Shoqa, Pakol, Khoi, Khalta, Banain, and Lae to wider audiences so traditional artistry continues to thrive.",
    img: heritageImg,
    alt: 'Traditional northern Pakistani weaver crafting geometric wool fabric on a wooden handloom',
  },
  {
    number: '02',
    title: 'Creating Job Opportunities',
    desc: 'Every handcrafted piece creates dignified, reliable employment for local artisans, weavers, knitters, and embroiders. Makers are paid directly and fairly for their craftsmanship, strengthening household incomes across mountain villages.',
    img: livelihoodsImg,
    alt: 'Local artisans crafting traditional wool Pakol caps and hand-embroidered textiles in a sunlit workshop',
  },
];

const CAMPAIGN_FAQS = [
  {
    q: 'How do Artisan products work, and what percentage goes to the Artisans vs. ESPA Foundation?',
    a: 'Our handcrafted cultural collection (Shoqa, Pakol, Khoi, Khalta, Banain, and Lae) is made directly by artisans in northern Pakistan. From every sale, 60% goes directly to the Artisans as fair pay for their craftsmanship and labor, while ESPA Foundation keeps 30% strictly for its educational cause (building rural community libraries and funding need- and merit-based scholarships). The remaining 10% covers packaging, delivery coordination, and payment handling.',
  },
  {
    q: 'What payment methods are accepted at checkout?',
    a: 'On our checkout page, you can pay conveniently using Cash on Delivery (COD) anywhere across Pakistan, scan and pay online via QR Code (Raast, JazzCash, Easypaisa, or bank app), or pay online via Debit/Credit Card. Orders of Rs. 5,000 or more qualify for free delivery.',
  },
  {
    q: "How is ESPA Foundation's 30% share from product sales used?",
    a: 'Funds dedicated from Heritage to Opportunities orders directly support the construction of rural community libraries, digital cataloguing laptops, and need- and merit-based student scholarships.',
  },
];

export default function Campaigns() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div className="bg-white">
      <Helmet>
        <title>Heritage to Opportunities | Campaigns | ESPA Foundation</title>
        <meta
          name="description"
          content="Heritage to Opportunities is ESPA Foundation's campaign preserving traditional craftsmanship while creating dignified artisan jobs and supporting children's education."
        />
        <meta property="og:title" content="Heritage to Opportunities | ESPA Foundation" />
      </Helmet>

      {/* HERITAGE TO OPPORTUNITIES Campaign Hero */}
      <section className="relative min-h-[65dvh] w-full overflow-hidden bg-white flex flex-col pt-16 sm:pt-20 pb-16 md:pb-24">
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-6 my-auto">
          <h1 className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-[#8A302B] tracking-tight max-w-5xl leading-[1.05] whitespace-pre-line">
            {'HERITAGE TO\nOPPORTUNITIES'}
          </h1>
          <p className="font-sans mt-6 sm:mt-8 text-base sm:text-lg md:text-xl font-normal text-[#8A302B]/80 max-w-2xl px-2 leading-relaxed">
            Preserving living cultural heritage while turning traditional craftsmanship into local jobs and educational opportunities.
          </p>
        </div>
      </section>

      <TealBorderDivider />

      {/* Artisan Products Collection */}
      <ProductsSection variant="crimson" id="heritage-collection" />

      <TealBorderDivider />

      {/* 2-Pillar Heritage & Job Opportunities Section */}
      <section className="bg-white py-16 md:py-24 transition-colors duration-300">
        <div className="max-w-6xl mx-auto px-4 md:px-16">
          <div className="mb-12 md:mb-16 text-center max-w-3xl mx-auto">
            <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-[#8A302B] mb-3 [text-wrap:balance]">
              How Heritage Creates Opportunity
            </h2>
            <p className="font-sans text-lg md:text-xl font-normal text-[#8A302B]/75 leading-relaxed">
              Every handcrafted item in this collection bridges cultural preservation and fair artisan livelihoods.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
            {CAMPAIGN_PILLARS.map((pillar) => (
              <article key={pillar.number} className="flex flex-col group">
                <div className="w-full aspect-[4/3] rounded-3xl overflow-hidden bg-[#8A302B]/5 border border-[#8A302B]/12 mb-6 relative">
                  {!failedImages[pillar.number] ? (
                    <img
                      src={pillar.img}
                      alt={pillar.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [pillar.number]: true }))
                      }
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-6 text-center bg-[#FAF6EA] text-[#8A302B] font-display font-bold text-lg">
                      {pillar.number}. {pillar.title}
                    </div>
                  )}
                </div>

                <div className="flex flex-col flex-grow">
                  <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-3 text-[#8A302B]">
                    <span className="tabular-nums text-[#8A302B]/55 mr-2">{pillar.number}.</span>
                    {pillar.title}
                  </h3>
                  <p className="text-justify font-sans text-base md:text-lg font-normal text-[#8A302B]/75 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <TealBorderDivider />

      {/* Transparent 60/30/10 Breakdown & Campaign FAQs */}
      <section className="bg-[#8A302B] text-white py-16 md:py-24 px-4 md:px-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight mb-4 text-white [text-wrap:balance]">
              Transparent Revenue Breakdown
            </h2>
            <p className="font-sans text-lg md:text-xl font-normal text-white/85 leading-relaxed">
              Every order under the Heritage to Opportunities campaign divides proceeds transparently between local artisans and children&apos;s education.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-16 md:mb-20">
            <div className="p-7 rounded-3xl bg-[#63201C] border border-white/10">
              <div className="font-display text-3xl md:text-4xl font-bold text-white tabular-nums mb-2">
                60%
              </div>
              <h3 className="font-display text-lg font-bold text-white mb-2">
                Direct to Artisans
              </h3>
              <p className="text-sm text-white/80 leading-relaxed">
                Paid directly to weavers, knitters, and craftspeople in Gilgit-Baltistan to safeguard heritage crafts and sustain family livelihoods.
              </p>
            </div>

            <div className="p-7 rounded-3xl bg-[#63201C] border border-white/10">
              <div className="font-display text-3xl md:text-4xl font-bold text-white tabular-nums mb-2">
                30%
              </div>
              <h3 className="font-display text-lg font-bold text-white mb-2">
                ESPA Education Cause
              </h3>
              <p className="text-sm text-white/80 leading-relaxed">
                Dedicated to building rural community libraries and funding need- and merit-based scholarships for deserving students.
              </p>
            </div>

            <div className="p-7 rounded-3xl bg-[#63201C] border border-white/10">
              <div className="font-display text-3xl md:text-4xl font-bold text-white tabular-nums mb-2">
                10%
              </div>
              <h3 className="font-display text-lg font-bold text-white mb-2">
                Packaging & Delivery
              </h3>
              <p className="text-sm text-white/80 leading-relaxed">
                Covers protective packaging, quality verification, nationwide dispatch coordination, and secure payment handling.
              </p>
            </div>
          </div>

          <div className="max-w-4xl mx-auto">
            <h3 className="font-display text-2xl md:text-3xl font-bold text-center text-white mb-8">
              Campaign Questions
            </h3>
            <div className="flex flex-col gap-3">
              {CAMPAIGN_FAQS.map((faq, idx) => (
                <div key={idx} className="border-b border-white/15 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                    className="w-full py-5 flex items-center justify-between text-left focus:outline-none cursor-pointer group"
                  >
                    <span className="font-display text-lg md:text-xl font-bold pr-8 text-white group-hover:text-white/80 transition-colors">
                      {faq.q}
                    </span>
                    <span className="flex-shrink-0 text-white/70 group-hover:text-white transition-colors">
                      {openFaqIndex === idx ? <Minus size={22} /> : <Plus size={22} />}
                    </span>
                  </button>
                  {openFaqIndex === idx && (
                    <p className="text-justify pb-5 font-sans text-base md:text-lg text-white/80 leading-relaxed">
                      {faq.a}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <TealBorderDivider />
    </div>
  );
}

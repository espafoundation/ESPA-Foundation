import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import About from '../components/About';

export default function OurMission() {
  return (
    <div className="bg-white min-h-[60vh]">
      <Helmet>
        <title>Our Mission | ESPA Foundation</title>
        <meta
          name="description"
          content="Explore ESPA Foundation's mission: scholarships, digital community libraries, and artisan-crafted traditional goods funding education."
        />
        <meta property="og:title" content="Our Mission | ESPA Foundation" />
      </Helmet>

      <About variant="light" />

      <section className="pb-16 md:pb-24 px-6 md:px-12 bg-white">
        <div className="max-w-4xl mx-auto pt-10 border-t border-[#004B36]/15">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="p-6 rounded-2xl border border-[#004B36]/12 bg-[#EBF5F1]/45">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#004B36]/65 mb-2">
                01. Fair Artisan Pay
              </div>
              <p className="text-sm text-[#004B36]/80 leading-relaxed">
                Local weavers, knitters, and woodcarvers receive 60% of every sale directly for their traditional craftsmanship.
              </p>
            </div>
            <div className="p-6 rounded-2xl border border-[#004B36]/12 bg-[#EBF5F1]/45">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#004B36]/65 mb-2">
                02. Dedicated Cause Share
              </div>
              <p className="text-sm text-[#004B36]/80 leading-relaxed">
                30% of every product order is dedicated directly to ESPA Foundation scholarships and library development.
              </p>
            </div>
            <div className="p-6 rounded-2xl border border-[#004B36]/12 bg-[#EBF5F1]/45">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#004B36]/65 mb-2">
                03. Direct Donations
              </div>
              <p className="text-sm text-[#004B36]/80 leading-relaxed">
                Traditional direct donations remain open for supporters who wish to fund scholarships and school libraries directly.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/campaigns/heritage-to-opportunities"
              className="px-7 py-3.5 rounded-full bg-[#004B36] text-white text-sm font-semibold hover:bg-[#00281c] transition-colors whitespace-nowrap shrink-0"
            >
              Explore Heritage to Opportunities
            </Link>
            <Link
              to="/donate"
              className="px-7 py-3.5 rounded-full bg-white text-[#004B36] border border-[#004B36] text-sm font-semibold hover:bg-[#004B36] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Make a Direct Donation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

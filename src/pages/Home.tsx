import React from 'react';
import Hero from '../components/Hero';
import ProductsSection from '../components/ProductsSection';

import Programs from '../components/Programs';
import Partners from '../components/Partners';
import Team from '../components/Team';
import GetInvolved from '../components/GetInvolved';
import FAQ from '../components/FAQ';
import TealBorderDivider from '../components/TealBorderDivider';
import { Helmet } from 'react-helmet-async';

export default function Home() {
  return (
    <>
      <Helmet>
        <title>ESPA Foundation | HERITAGE TO OPPORTUNITIES</title>
        <meta name="description" content="ESPA Foundation bridges the gap in education through scholarships, community libraries, and handcrafted traditional artisan goods." />
        <meta property="og:title" content="ESPA Foundation | HERITAGE TO OPPORTUNITIES" />
        <meta property="og:description" content="ESPA Foundation bridges the gap in education through scholarships, community libraries, and handcrafted traditional artisan goods." />
      </Helmet>
      <Hero />
      <TealBorderDivider />
      <div className="flex flex-col">
        <ProductsSection variant="crimson" />
        <TealBorderDivider />
        <Programs />
        <TealBorderDivider />
        <Team />
        {/* Hidden for now: <Partners /> */}
        <TealBorderDivider />
        <GetInvolved />
        <TealBorderDivider />
        <FAQ />
      </div>
    </>
  );
}

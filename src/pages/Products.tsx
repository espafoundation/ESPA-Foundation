import React from 'react';
import { Helmet } from 'react-helmet-async';
import ProductsSection from '../components/ProductsSection';

export default function Products() {
  return (
    <div className="bg-white min-h-[60vh]">
      <Helmet>
        <title>Products | ESPA Foundation</title>
        <meta
          name="description"
          content="Shop handcrafted traditional robes, caps, wallets, sweaters, and decoratives. Artisans are paid directly while a percentage supports children's education."
        />
        <meta property="og:title" content="Products | ESPA Foundation" />
      </Helmet>

      <ProductsSection
        variant="light"
        headingAs="h1"
      />
    </div>
  );
}

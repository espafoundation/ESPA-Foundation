import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ARTISAN_PRODUCTS, ArtisanProduct, formatPkr } from '../data/products';
import { useCart } from '../contexts/CartContext';

interface ProductsSectionProps {
  variant?: 'primary' | 'light' | 'crimson';
  headingAs?: 'h1' | 'h2';
  id?: string;
}

export default function ProductsSection({
  variant = 'primary',
  headingAs = 'h2',
  id = 'products',
}: ProductsSectionProps) {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const isLight = variant === 'light';
  const isCrimson = variant === 'crimson';
  const isDarkSurface = !isLight;
  const HeadingTag = headingAs;

  const sectionColorClasses = isCrimson
    ? 'bg-[#8A302B] text-white'
    : isLight
    ? 'bg-white text-[#004B36]'
    : 'bg-[#004B36] text-white';

  const headingColorClass = isDarkSurface ? 'text-white' : 'text-[#004B36]';
  const subtitleColorClass = isDarkSurface ? 'text-white/85' : 'text-[#004B36]/80';

  const cardClasses = isCrimson
    ? 'bg-[#63201C] border border-white/10 text-white shadow-sm'
    : isLight
    ? 'bg-white border border-[#004B36]/15 text-[#004B36] shadow-sm'
    : 'bg-[#00281c] border border-white/10 text-white shadow-sm';

  const fallbackTileClasses = isCrimson
    ? 'bg-[#FAF6EA] text-[#8A302B]'
    : 'bg-[#EBF5F1] text-[#004B36]';

  const cardDescColorClass = isDarkSurface ? 'text-white/80' : 'text-[#004B36]/75';

  const buyButtonClasses = isCrimson
    ? 'bg-white text-[#8A302B] hover:bg-[#FAF6EA]'
    : isLight
    ? 'bg-[#004B36] text-white hover:bg-[#00281c]'
    : 'bg-white text-[#004B36] hover:bg-[#EBF5F1]';

  const handleBuy = (product: ArtisanProduct) => {
    addToCart(product.id);
    toast.success(`Added ${product.title} to your cart`);
    navigate('/checkout');
  };

  return (
    <section
      id={id}
      className={`${sectionColorClasses} py-16 md:py-24 transition-colors duration-300`}
    >
      <div className="max-w-6xl mx-auto px-4 md:px-16">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <HeadingTag
            className={`font-display text-3xl md:text-5xl font-bold tracking-tight mb-4 [text-wrap:balance] ${headingColorClass}`}
          >
            Products
          </HeadingTag>
          <p
            className={`font-sans text-lg md:text-xl font-normal leading-relaxed ${subtitleColorClass}`}
          >
            Beyond traditional donations, ESPA Foundation now empowers education through fair artisan commerce. Every handcrafted robe, cap, wallet, sweater, and decorative piece pays its maker directly while dedicating a percentage of every sale to our cause.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {ARTISAN_PRODUCTS.map((product) => (
            <article
              key={product.id}
              className={`rounded-3xl overflow-hidden flex flex-col h-full transition-transform duration-200 hover:-translate-y-0.5 ${cardClasses}`}
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-stone-100 relative">
                {!failedImages[product.id] ? (
                  <img
                    src={product.image}
                    alt={product.title}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [product.id]: true }))
                    }
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                ) : (
                  <div className={`w-full h-full flex flex-col items-center justify-center p-6 text-center ${fallbackTileClasses}`}>
                    <span className="font-display font-bold text-lg">{product.title}</span>
                  </div>
                )}
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h3 className="font-display text-lg font-bold leading-snug">
                    {product.title}
                  </h3>
                  <span className="font-display text-lg font-bold tabular-nums whitespace-nowrap shrink-0">
                    {formatPkr(product.pricePkr)}
                  </span>
                </div>

                <p
                  className={`text-sm leading-relaxed mb-6 flex-grow ${cardDescColorClass}`}
                >
                  {product.shortDesc}
                </p>

                <button
                  type="button"
                  onClick={() => handleBuy(product)}
                  className={`w-full py-3 px-6 rounded-full text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${buyButtonClasses}`}
                >
                  Buy
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

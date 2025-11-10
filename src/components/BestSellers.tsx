import { ProductCard, Product } from './ProductCard';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface BestSellersProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onAddToWishlist: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export function BestSellers({ products, onAddToCart, onAddToWishlist, onQuickView }: BestSellersProps) {
  const [startIndex, setStartIndex] = useState(0);
  const itemsPerPage = 4;

  const bestSellers = products.filter(p => p.isBestSeller || p.isNew).slice(0, 8);

  const handlePrev = () => {
    setStartIndex(Math.max(0, startIndex - itemsPerPage));
  };

  const handleNext = () => {
    setStartIndex(Math.min(bestSellers.length - itemsPerPage, startIndex + itemsPerPage));
  };

  const visibleProducts = bestSellers.slice(startIndex, startIndex + itemsPerPage);

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <div>
            <p className="text-sm tracking-[0.3em] mb-2" style={{ color: '#C9A24A' }}>
              TRENDING NOW
            </p>
            <h2 className="text-4xl" style={{ color: '#0D0D0D' }}>
              Best Sellers & New Arrivals
            </h2>
          </div>

          <div className="hidden md:flex gap-2">
            <button
              onClick={handlePrev}
              disabled={startIndex === 0}
              className="p-3 border-2 border-gray-300 hover:border-[#C9A24A] hover:bg-[#C9A24A] hover:text-white transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              disabled={startIndex >= bestSellers.length - itemsPerPage}
              className="p-3 border-2 border-gray-300 hover:border-[#C9A24A] hover:bg-[#C9A24A] hover:text-white transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onAddToWishlist={onAddToWishlist}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

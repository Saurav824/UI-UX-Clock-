import { Heart, ShoppingCart, Eye } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  brand: string;
  rating: number;
  reviews: number;
  isNew?: boolean;
  isBestSeller?: boolean;
  description: string;
  sku: string;
  material: string;
  type: string;
}

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onAddToWishlist: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart, onAddToWishlist, onQuickView }: ProductCardProps) {
  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="group relative bg-white border border-gray-200 hover:border-[#C9A24A] transition-all duration-300 hover:shadow-lg">
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-gray-50">
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isNew && (
            <Badge className="bg-[#C9A24A] text-white border-0">NEW</Badge>
          )}
          {product.isBestSeller && (
            <Badge className="bg-[#0D0D0D] text-white border-0">BEST SELLER</Badge>
          )}
          {discount > 0 && (
            <Badge className="bg-red-600 text-white border-0">-{discount}%</Badge>
          )}
        </div>

        {/* Quick Actions */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onAddToWishlist(product)}
            className="p-2 bg-white rounded-full hover:bg-[#C9A24A] hover:text-white transition-colors shadow-md"
          >
            <Heart className="w-5 h-5" />
          </button>
          <button
            onClick={() => onQuickView(product)}
            className="p-2 bg-white rounded-full hover:bg-[#C9A24A] hover:text-white transition-colors shadow-md"
          >
            <Eye className="w-5 h-5" />
          </button>
        </div>

        {/* Add to Cart Button */}
        <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            onClick={() => onAddToCart(product)}
            className="w-full bg-[#0D0D0D] hover:bg-[#C9A24A] text-white"
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            ADD TO CART
          </Button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4">
        <p className="text-xs tracking-wider mb-1" style={{ color: '#C9A24A' }}>
          {product.brand}
        </p>
        <h3 className="mb-2 line-clamp-2 min-h-[3rem]" style={{ color: '#0D0D0D' }}>
          {product.name}
        </h3>
        
        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <span
                key={i}
                className="text-sm"
                style={{ color: i < Math.floor(product.rating) ? '#C9A24A' : '#E0E0E0' }}
              >
                ★
              </span>
            ))}
          </div>
          <span className="text-xs text-gray-500">({product.reviews})</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="text-xl" style={{ color: '#0D0D0D' }}>
            ${product.price}
          </span>
          {product.originalPrice && (
            <span className="text-sm line-through text-gray-400">
              ${product.originalPrice}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

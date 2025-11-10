import { X, Heart, ShoppingCart, Star } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Product } from './ProductCard';
import { useState } from 'react';

interface ProductDetailsProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onAddToWishlist: (product: Product) => void;
  relatedProducts: Product[];
  onRelatedClick: (product: Product) => void;
}

export function ProductDetails({ 
  product, 
  onClose, 
  onAddToCart, 
  onAddToWishlist,
  relatedProducts,
  onRelatedClick 
}: ProductDetailsProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  // Mock multiple images (in real scenario, product would have multiple images)
  const images = [product.image, product.image];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-6xl max-h-[90vh] overflow-y-auto relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="grid md:grid-cols-2 gap-8 p-8">
          {/* Image Gallery */}
          <div>
            <div className="aspect-square bg-gray-50 mb-4 overflow-hidden">
              <ImageWithFallback
                src={images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-2">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`aspect-square border-2 ${
                    selectedImage === idx ? 'border-[#C9A24A]' : 'border-gray-200'
                  }`}
                >
                  <ImageWithFallback
                    src={img}
                    alt={`${product.name} ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <p className="text-sm tracking-wider mb-2" style={{ color: '#C9A24A' }}>
              {product.brand}
            </p>
            <h2 className="text-3xl mb-4" style={{ color: '#0D0D0D' }}>
              {product.name}
            </h2>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5"
                    fill={i < Math.floor(product.rating) ? '#C9A24A' : 'none'}
                    style={{ color: i < Math.floor(product.rating) ? '#C9A24A' : '#E0E0E0' }}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-600">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl" style={{ color: '#0D0D0D' }}>
                ${product.price}
              </span>
              {product.originalPrice && (
                <>
                  <span className="text-xl line-through text-gray-400">
                    ${product.originalPrice}
                  </span>
                  <Badge className="bg-red-600 text-white">
                    SAVE ${product.originalPrice - product.price}
                  </Badge>
                </>
              )}
            </div>

            {/* Description */}
            <p className="text-gray-700 mb-6 leading-relaxed">
              {product.description}
            </p>

            {/* Product Details */}
            <div className="border-t border-b border-gray-200 py-4 mb-6 space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">SKU:</span>
                <span>{product.sku}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Category:</span>
                <span className="capitalize">{product.category.replace('-', ' ')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Material:</span>
                <span>{product.material}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Type:</span>
                <span>{product.type}</span>
              </div>
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-4 mb-6">
              <span className="text-sm">Quantity:</span>
              <div className="flex items-center border border-gray-300">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 hover:bg-gray-100"
                >
                  -
                </button>
                <span className="px-6 py-2 border-x border-gray-300">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 hover:bg-gray-100"
                >
                  +
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 mb-8">
              <Button
                onClick={() => onAddToCart(product, quantity)}
                className="flex-1 bg-[#0D0D0D] hover:bg-[#C9A24A] text-white py-6"
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                ADD TO CART
              </Button>
              <Button
                onClick={() => onAddToWishlist(product)}
                variant="outline"
                className="px-6 py-6 border-[#0D0D0D] hover:bg-[#0D0D0D] hover:text-white"
              >
                <Heart className="w-5 h-5" />
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 text-center text-sm">
              <div className="border border-gray-200 p-3">
                <p className="text-xs text-gray-600">Free Shipping</p>
              </div>
              <div className="border border-gray-200 p-3">
                <p className="text-xs text-gray-600">2 Year Warranty</p>
              </div>
              <div className="border border-gray-200 p-3">
                <p className="text-xs text-gray-600">Secure Payment</p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="border-t border-gray-200 p-8">
            <h3 className="text-2xl mb-6">Related Products</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {relatedProducts.slice(0, 4).map((relatedProduct) => (
                <div
                  key={relatedProduct.id}
                  onClick={() => onRelatedClick(relatedProduct)}
                  className="cursor-pointer group"
                >
                  <div className="aspect-square bg-gray-50 mb-2 overflow-hidden">
                    <ImageWithFallback
                      src={relatedProduct.image}
                      alt={relatedProduct.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <p className="text-sm mb-1 line-clamp-2">{relatedProduct.name}</p>
                  <p style={{ color: '#C9A24A' }}>${relatedProduct.price}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

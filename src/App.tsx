import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FeaturedCategories } from './components/FeaturedCategories';
import { BestSellers } from './components/BestSellers';
import { BrandStory } from './components/BrandStory';
import { ShopPage } from './components/ShopPage';
import { ProductDetails } from './components/ProductDetails';
import { ShoppingCartDrawer } from './components/ShoppingCartDrawer';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';
import { Footer } from './components/Footer';
import { Product } from './components/ProductCard';
import { toast, SimpleToaster } from './components/SimpleToast';

interface CartItem extends Product {
  quantity: number;
}

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>();

  // Mock product data
  const products: Product[] = [
    {
      id: '1',
      name: 'Classic Leather Watch - Black',
      price: 299,
      originalPrice: 399,
      image: 'https://images.unsplash.com/photo-1640416822842-1d1cd0c6b9f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3cmlzdCUyMHdhdGNofGVufDF8fHx8MTc2Mjc1MzM0NXww&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'wrist-watches',
      brand: 'ChronoLux',
      rating: 4.8,
      reviews: 124,
      isNew: true,
      isBestSeller: true,
      description: 'An elegant timepiece featuring premium leather strap and precision quartz movement. Perfect for both formal and casual occasions.',
      sku: 'CLX-001-BLK',
      material: 'Stainless Steel, Leather',
      type: 'Analog',
    },
    {
      id: '2',
      name: 'Minimalist Wall Clock - White',
      price: 89,
      image: 'https://images.unsplash.com/photo-1740947852697-5a5c3d9ca40b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3YWxsJTIwY2xvY2t8ZW58MXx8fHwxNzYyNzUzMzQ1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'wall-clocks',
      brand: 'Moderna',
      rating: 4.5,
      reviews: 89,
      isNew: true,
      description: 'Clean, modern design that complements any interior. Silent sweep movement for peaceful environments.',
      sku: 'MOD-WC-001',
      material: 'Plastic, Glass',
      type: 'Analog',
    },
    {
      id: '3',
      name: 'Premium Smart Watch Series 5',
      price: 449,
      originalPrice: 549,
      image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMHdhdGNofGVufDF8fHx8MTc2MjcwMjM0MHww&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'smart-watches',
      brand: 'TechTime',
      rating: 4.7,
      reviews: 234,
      isBestSeller: true,
      description: 'Advanced fitness tracking, heart rate monitoring, and seamless smartphone integration. Water-resistant up to 50m.',
      sku: 'TT-SW5-001',
      material: 'Aluminum, Silicone',
      type: 'Digital',
    },
    {
      id: '4',
      name: 'Vintage Pocket Watch - Gold',
      price: 599,
      image: 'https://images.unsplash.com/photo-1677445166019-4fa91a090e49?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwd2F0Y2h8ZW58MXx8fHwxNzYyNzQyNTM3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'vintage',
      brand: 'Heritage',
      rating: 4.9,
      reviews: 67,
      isBestSeller: true,
      description: 'Classic pocket watch with intricate mechanical movement. Comes with elegant chain and presentation box.',
      sku: 'HRT-VPW-GLD',
      material: 'Brass, Gold Plated',
      type: 'Mechanical',
    },
    {
      id: '5',
      name: 'Sport Chronograph - Steel',
      price: 399,
      originalPrice: 499,
      image: 'https://images.unsplash.com/photo-1760532467609-45ed8016f795?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwdGltZXBpZWNlfGVufDF8fHx8MTc2MjY5MzAxOXww&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'wrist-watches',
      brand: 'SportMax',
      rating: 4.6,
      reviews: 156,
      description: 'Rugged chronograph perfect for active lifestyles. Features date display, luminous hands, and 100m water resistance.',
      sku: 'SPM-CH-STL',
      material: 'Stainless Steel',
      type: 'Analog',
    },
    {
      id: '6',
      name: 'Designer Collection Display',
      price: 899,
      image: 'https://images.unsplash.com/photo-1581062907096-a33728abe082?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRjaCUyMGNvbGxlY3Rpb24lMjBkaXNwbGF5fGVufDF8fHx8MTc2MjcxNDE2NHww&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'wrist-watches',
      brand: 'ChronoLux',
      rating: 4.8,
      reviews: 93,
      isNew: true,
      description: 'Exclusive limited edition timepiece from our designer collection. Handcrafted with premium materials.',
      sku: 'CLX-DSG-001',
      material: 'Titanium, Sapphire Crystal',
      type: 'Automatic',
    },
    {
      id: '7',
      name: 'Luxury Timepiece - Rose Gold',
      price: 1299,
      originalPrice: 1599,
      image: 'https://images.unsplash.com/photo-1554151447-b9d2197448f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3YXRjaCUyMGNsb3NlJTIwdXB8ZW58MXx8fHwxNzYyNzQ0ODMyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'wrist-watches',
      brand: 'Prestige',
      rating: 4.9,
      reviews: 201,
      isBestSeller: true,
      description: 'Ultimate luxury with Swiss automatic movement, rose gold case, and genuine diamond markers.',
      sku: 'PRS-LUX-RG',
      material: 'Rose Gold, Leather',
      type: 'Automatic',
    },
    {
      id: '8',
      name: 'Modern Desk Clock - Black',
      price: 129,
      image: 'https://images.unsplash.com/photo-1688731789548-d48e75c02894?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwY2xvY2t8ZW58MXx8fHwxNzYyNzIwMTM4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'wall-clocks',
      brand: 'Moderna',
      rating: 4.4,
      reviews: 78,
      description: 'Sleek minimalist design perfect for office or bedroom. LED display with alarm function.',
      sku: 'MOD-DC-BLK',
      material: 'Wood, LED',
      type: 'Digital',
    },
    {
      id: '9',
      name: 'Fitness Smart Watch Pro',
      price: 349,
      image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMHdhdGNofGVufDF8fHx8MTc2MjcwMjM0MHww&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'smart-watches',
      brand: 'TechTime',
      rating: 4.5,
      reviews: 312,
      isNew: true,
      description: 'Complete fitness companion with GPS, heart rate monitor, and 7-day battery life.',
      sku: 'TT-FIT-PRO',
      material: 'Plastic, Silicone',
      type: 'Digital',
    },
    {
      id: '10',
      name: 'Vintage Mantle Clock',
      price: 459,
      image: 'https://images.unsplash.com/photo-1677445166019-4fa91a090e49?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwd2F0Y2h8ZW58MXx8fHwxNzYyNzQyNTM3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'vintage',
      brand: 'Heritage',
      rating: 4.7,
      reviews: 45,
      description: 'Authentic vintage-style mantle clock with Westminster chime. Perfect centerpiece for any room.',
      sku: 'HRT-MNT-001',
      material: 'Wood, Brass',
      type: 'Mechanical',
    },
    {
      id: '11',
      name: 'Elegant Dress Watch - Silver',
      price: 249,
      image: 'https://images.unsplash.com/photo-1640416822842-1d1cd0c6b9f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3cmlzdCUyMHdhdGNofGVufDF8fHx8MTc2Mjc1MzM0NXww&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'wrist-watches',
      brand: 'ChronoLux',
      rating: 4.6,
      reviews: 167,
      description: 'Slim profile dress watch with mesh bracelet. Ideal for formal occasions and business wear.',
      sku: 'CLX-DRS-SLV',
      material: 'Stainless Steel',
      type: 'Analog',
    },
    {
      id: '12',
      name: 'Industrial Wall Clock - Copper',
      price: 179,
      originalPrice: 229,
      image: 'https://images.unsplash.com/photo-1740947852697-5a5c3d9ca40b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3YWxsJTIwY2xvY2t8ZW58MXx8fHwxNzYyNzUzMzQ1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'wall-clocks',
      brand: 'Moderna',
      rating: 4.7,
      reviews: 134,
      description: 'Statement piece with exposed gears and vintage industrial aesthetic. Battery operated.',
      sku: 'MOD-IND-CPR',
      material: 'Metal, Glass',
      type: 'Analog',
    },
  ];

  const handleAddToCart = (product: Product, quantity: number = 1) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
    toast.success(`${product.name} added to cart!`);
  };

  const handleAddToWishlist = (product: Product) => {
    if (!wishlist.find(item => item.id === product.id)) {
      setWishlist(prev => [...prev, product]);
      toast.success('Added to wishlist!');
    } else {
      toast.info('Already in wishlist!');
    }
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    setCartItems(prev =>
      prev.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.id !== productId));
    toast.success('Item removed from cart');
  };

  const handleCheckout = () => {
    toast.success('Proceeding to checkout... (Demo)');
    setIsCartOpen(false);
  };

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    setSelectedCategory(undefined);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category);
    setCurrentPage('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickView = (product: Product) => {
    setSelectedProduct(product);
  };

  const getRelatedProducts = (product: Product) => {
    return products
      .filter(p => p.category === product.category && p.id !== product.id)
      .slice(0, 4);
  };

  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-white">
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        cartItemCount={cartItemCount}
        wishlistCount={wishlist.length}
        onCartClick={() => setIsCartOpen(true)}
      />

      {currentPage === 'home' && (
        <>
          <Hero onShopNow={() => handleNavigate('shop')} />
          <FeaturedCategories onCategoryClick={handleCategoryClick} />
          <BestSellers
            products={products}
            onAddToCart={handleAddToCart}
            onAddToWishlist={handleAddToWishlist}
            onQuickView={handleQuickView}
          />
          <BrandStory onLearnMore={() => handleNavigate('about')} />
        </>
      )}

      {currentPage === 'shop' && (
        <ShopPage
          products={products}
          onAddToCart={handleAddToCart}
          onAddToWishlist={handleAddToWishlist}
          onQuickView={handleQuickView}
          selectedCategory={selectedCategory}
        />
      )}

      {currentPage === 'about' && <AboutPage />}

      {currentPage === 'contact' && <ContactPage />}

      <Footer />

      {selectedProduct && (
        <ProductDetails
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
          onAddToWishlist={handleAddToWishlist}
          relatedProducts={getRelatedProducts(selectedProduct)}
          onRelatedClick={handleQuickView}
        />
      )}

      <ShoppingCartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />

      <SimpleToaster />
    </div>
  );
}

export default App;

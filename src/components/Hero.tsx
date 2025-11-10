import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HeroProps {
  onShopNow: () => void;
}

export function Hero({ onShopNow }: HeroProps) {
  return (
    <section className="relative h-[600px] md:h-[700px] overflow-hidden bg-[#0A1A2F]">
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1760532467609-45ed8016f795?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwdGltZXBpZWNlfGVufDF8fHx8MTc2MjY5MzAxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Elegant timepiece"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0D]/80 to-transparent"></div>
      </div>
      
      <div className="relative container mx-auto px-4 h-full flex items-center">
        <div className="max-w-2xl text-white">
          <p className="text-sm tracking-[0.3em] mb-4" style={{ color: '#C9A24A' }}>
            PREMIUM TIMEPIECES
          </p>
          <h1 className="text-5xl md:text-7xl mb-6 leading-tight">
            Timeless Style for Every Moment
          </h1>
          <p className="text-lg md:text-xl mb-8 text-gray-300 max-w-xl">
            Discover our curated collection of luxury watches and elegant clocks. 
            Where craftsmanship meets precision.
          </p>
          <Button 
            onClick={onShopNow}
            className="bg-[#C9A24A] hover:bg-[#B8933D] text-white px-8 py-6 text-lg tracking-wider"
          >
            SHOP NOW
          </Button>
        </div>
      </div>
    </section>
  );
}

import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';

interface BrandStoryProps {
  onLearnMore: () => void;
}

export function BrandStory({ onLearnMore }: BrandStoryProps) {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="aspect-[4/3] overflow-hidden">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1554151447-b9d2197448f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3YXRjaCUyMGNsb3NlJTIwdXB8ZW58MXx8fHwxNzYyNzQ0ODMyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Craftsmanship"
              className="w-full h-full object-cover"
            />
          </div>

          <div>
            <p className="text-sm tracking-[0.3em] mb-4" style={{ color: '#C9A24A' }}>
              CRAFTSMANSHIP & HERITAGE
            </p>
            <h2 className="text-4xl mb-6" style={{ color: '#0D0D0D' }}>
              The Art of Timekeeping
            </h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              For over two decades, we've been committed to offering timepieces that represent 
              the perfect fusion of traditional craftsmanship and modern innovation. Each watch 
              in our collection is carefully selected for its exceptional quality, unique design, 
              and enduring value.
            </p>
            <p className="text-gray-700 mb-8 leading-relaxed">
              From the intricate mechanics of Swiss movements to the sleek sophistication of 
              contemporary designs, our curated selection ensures that you'll find the perfect 
              timepiece to complement your lifestyle and celebrate life's precious moments.
            </p>
            <Button 
              onClick={onLearnMore}
              variant="outline"
              className="border-[#0D0D0D] text-[#0D0D0D] hover:bg-[#0D0D0D] hover:text-white px-8 py-6"
            >
              LEARN MORE ABOUT US
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

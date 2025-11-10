import { ImageWithFallback } from './figma/ImageWithFallback';
import { Clock, Watch, Smartphone, History } from 'lucide-react';

interface FeaturedCategoriesProps {
  onCategoryClick: (category: string) => void;
}

export function FeaturedCategories({ onCategoryClick }: FeaturedCategoriesProps) {
  const categories = [
    {
      title: 'Wrist Watches',
      icon: Watch,
      image: 'https://images.unsplash.com/photo-1640416822842-1d1cd0c6b9f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3cmlzdCUyMHdhdGNofGVufDF8fHx8MTc2Mjc1MzM0NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'wrist-watches',
    },
    {
      title: 'Wall Clocks',
      icon: Clock,
      image: 'https://images.unsplash.com/photo-1740947852697-5a5c3d9ca40b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3YWxsJTIwY2xvY2t8ZW58MXx8fHwxNzYyNzUzMzQ1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'wall-clocks',
    },
    {
      title: 'Smart Watches',
      icon: Smartphone,
      image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMHdhdGNofGVufDF8fHx8MTc2MjcwMjM0MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'smart-watches',
    },
    {
      title: 'Vintage Collection',
      icon: History,
      image: 'https://images.unsplash.com/photo-1677445166019-4fa91a090e49?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwd2F0Y2h8ZW58MXx8fHwxNzYyNzQyNTM3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'vintage',
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-sm tracking-[0.3em] mb-2" style={{ color: '#C9A24A' }}>
            EXPLORE OUR COLLECTIONS
          </p>
          <h2 className="text-4xl md:text-5xl" style={{ color: '#0D0D0D' }}>
            Featured Categories
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.category}
              onClick={() => onCategoryClick(cat.category)}
              className="group cursor-pointer relative overflow-hidden bg-white border border-gray-200 hover:border-[#C9A24A] transition-all duration-300"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <ImageWithFallback
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/80 to-transparent"></div>
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <cat.icon className="w-8 h-8 mb-3" style={{ color: '#C9A24A' }} />
                <h3 className="text-2xl mb-2">{cat.title}</h3>
                <p className="text-sm tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
                  VIEW COLLECTION →
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

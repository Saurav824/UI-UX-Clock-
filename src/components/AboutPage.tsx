import { ImageWithFallback } from './figma/ImageWithFallback';
import { Clock, Award, Users, Globe } from 'lucide-react';

export function AboutPage() {
  const values = [
    {
      icon: Clock,
      title: 'Precision',
      description: 'Every timepiece is crafted with meticulous attention to detail and accuracy.',
    },
    {
      icon: Award,
      title: 'Quality',
      description: 'We source only the finest materials and partner with renowned manufacturers.',
    },
    {
      icon: Users,
      title: 'Service',
      description: 'Customer satisfaction is at the heart of everything we do.',
    },
    {
      icon: Globe,
      title: 'Heritage',
      description: 'Over 25 years of experience in the luxury timepiece industry.',
    },
  ];

  return (
    <div className="py-16">
      {/* Hero Section */}
      <div className="container mx-auto px-4 mb-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-sm tracking-[0.3em] mb-4" style={{ color: '#C9A24A' }}>
              OUR STORY
            </p>
            <h1 className="text-4xl md:text-5xl mb-6" style={{ color: '#0D0D0D' }}>
              A Legacy of Timeless Excellence
            </h1>
            <p className="text-lg text-gray-700 mb-4 leading-relaxed">
              Since 1998, ChronoLux has been dedicated to bringing the world's finest timepieces 
              to discerning collectors and watch enthusiasts. Our passion for horology drives us 
              to curate an exceptional collection that represents the pinnacle of craftsmanship 
              and design.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              From classic mechanical watches to cutting-edge smartwatches, we believe that the 
              perfect timepiece is more than just a way to tell time—it's a statement of style, 
              a symbol of achievement, and a companion for life's most important moments.
            </p>
          </div>
          <div className="aspect-[4/5] overflow-hidden">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1581062907096-a33728abe082?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRjaCUyMGNvbGxlY3Rpb24lMjBkaXNwbGF5fGVufDF8fHx8MTc2MjcxNDE2NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Watch collection"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-sm tracking-[0.3em] mb-2" style={{ color: '#C9A24A' }}>
              WHAT DRIVES US
            </p>
            <h2 className="text-4xl" style={{ color: '#0D0D0D' }}>
              Our Values
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <div key={value.title} className="text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white border-2 mb-4" style={{ borderColor: '#C9A24A' }}>
                  <value.icon className="w-10 h-10" style={{ color: '#C9A24A' }} />
                </div>
                <h3 className="text-xl mb-3" style={{ color: '#0D0D0D' }}>
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Timeline Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <p className="text-sm tracking-[0.3em] mb-2" style={{ color: '#C9A24A' }}>
            OUR JOURNEY
          </p>
          <h2 className="text-4xl" style={{ color: '#0D0D0D' }}>
            Milestones
          </h2>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="space-y-8">
            {[
              { year: '1998', title: 'Founded', description: 'ChronoLux was established with a vision to make luxury timepieces accessible.' },
              { year: '2005', title: 'Expansion', description: 'Opened our flagship store and launched online sales platform.' },
              { year: '2015', title: 'Innovation', description: 'Introduced smart watches and modern timepiece collections.' },
              { year: '2023', title: 'Global Reach', description: 'Now serving customers in over 50 countries worldwide.' },
            ].map((milestone, idx) => (
              <div key={idx} className="flex gap-6">
                <div className="flex-shrink-0 w-24 pt-1">
                  <span className="text-2xl" style={{ color: '#C9A24A' }}>
                    {milestone.year}
                  </span>
                </div>
                <div className="flex-1 border-l-2 pl-6 pb-8" style={{ borderColor: '#E0E0E0' }}>
                  <h3 className="text-xl mb-2" style={{ color: '#0D0D0D' }}>
                    {milestone.title}
                  </h3>
                  <p className="text-gray-600">
                    {milestone.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-[#0A1A2F] text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl mb-6">
            Experience the Difference
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Visit our showroom or browse our online collection to find your perfect timepiece.
          </p>
        </div>
      </div>
    </div>
  );
}

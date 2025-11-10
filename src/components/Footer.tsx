import { Mail } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { useState } from 'react';

export function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for subscribing!');
    setEmail('');
  };

  return (
    <footer className="bg-[#0D0D0D] text-white">
      {/* Newsletter Section */}
      <div className="border-b border-gray-800">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-2xl mx-auto text-center">
            <Mail className="w-12 h-12 mx-auto mb-4" style={{ color: '#C9A24A' }} />
            <h3 className="text-2xl mb-2">Stay Updated</h3>
            <p className="text-gray-400 mb-6">
              Subscribe to our newsletter for exclusive offers and new arrivals
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-white/10 border-gray-700 text-white placeholder:text-gray-500"
              />
              <Button 
                type="submit"
                className="bg-[#C9A24A] hover:bg-[#B8933D] text-white px-6"
              >
                SUBSCRIBE
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl mb-4">
              CHRONO<span style={{ color: '#C9A24A' }}>LUX</span>
            </h3>
            <p className="text-gray-400 mb-4 leading-relaxed">
              Your destination for premium timepieces. 
              Quality, precision, and timeless style since 1998.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-[#C9A24A] transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-[#C9A24A] transition-colors">Shop</a></li>
              <li><a href="#" className="hover:text-[#C9A24A] transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-[#C9A24A] transition-colors">Blog</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="mb-4">Customer Service</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-[#C9A24A] transition-colors">Shipping Info</a></li>
              <li><a href="#" className="hover:text-[#C9A24A] transition-colors">Returns</a></li>
              <li><a href="#" className="hover:text-[#C9A24A] transition-colors">Warranty</a></li>
              <li><a href="#" className="hover:text-[#C9A24A] transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400">
              <li>123 Luxury Avenue</li>
              <li>New York, NY 10001</li>
              <li className="pt-2">
                <a href="tel:+15551234567" className="hover:text-[#C9A24A] transition-colors">
                  +1 (555) 123-4567
                </a>
              </li>
              <li>
                <a href="mailto:info@chronolux.com" className="hover:text-[#C9A24A] transition-colors">
                  info@chronolux.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © 2024 ChronoLux. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-400">
            <a href="#" className="hover:text-[#C9A24A] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#C9A24A] transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-[#C9A24A] transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

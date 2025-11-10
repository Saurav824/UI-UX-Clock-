import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { useState } from 'react';

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Us',
      details: ['123 Luxury Avenue', 'New York, NY 10001', 'United States'],
    },
    {
      icon: Phone,
      title: 'Call Us',
      details: ['+1 (555) 123-4567', 'Mon-Fri: 9AM - 6PM', 'Sat: 10AM - 4PM'],
    },
    {
      icon: Mail,
      title: 'Email Us',
      details: ['info@chronolux.com', 'support@chronolux.com', 'Response within 24h'],
    },
    {
      icon: Clock,
      title: 'Hours',
      details: ['Monday - Friday: 9AM - 6PM', 'Saturday: 10AM - 4PM', 'Sunday: Closed'],
    },
  ];

  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-sm tracking-[0.3em] mb-2" style={{ color: '#C9A24A' }}>
            GET IN TOUCH
          </p>
          <h1 className="text-4xl md:text-5xl mb-4" style={{ color: '#0D0D0D' }}>
            Contact Us
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Have a question about our timepieces? We're here to help. 
            Reach out to our team and we'll get back to you as soon as possible.
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactInfo.map((info) => (
            <div key={info.title} className="bg-white border border-gray-200 p-6 text-center hover:border-[#C9A24A] transition-colors">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-50 mb-4">
                <info.icon className="w-8 h-8" style={{ color: '#C9A24A' }} />
              </div>
              <h3 className="mb-3" style={{ color: '#0D0D0D' }}>
                {info.title}
              </h3>
              <div className="text-sm text-gray-600 space-y-1">
                {info.details.map((detail, idx) => (
                  <p key={idx}>{detail}</p>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Contact Form & Map */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Form */}
          <div className="bg-white border border-gray-200 p-8">
            <h2 className="text-2xl mb-6" style={{ color: '#0D0D0D' }}>
              Send us a Message
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm mb-2" style={{ color: '#0D0D0D' }}>
                  Name *
                </label>
                <Input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm mb-2" style={{ color: '#0D0D0D' }}>
                  Email *
                </label>
                <Input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="your.email@example.com"
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm mb-2" style={{ color: '#0D0D0D' }}>
                  Subject
                </label>
                <Input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="How can we help?"
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm mb-2" style={{ color: '#0D0D0D' }}>
                  Message *
                </label>
                <Textarea
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Your message..."
                  className="w-full min-h-[150px]"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-[#0D0D0D] hover:bg-[#C9A24A] text-white py-6"
              >
                SEND MESSAGE
              </Button>
            </form>
          </div>

          {/* Map */}
          <div className="bg-gray-100 border border-gray-200 h-[500px] flex items-center justify-center">
            <div className="text-center p-8">
              <MapPin className="w-16 h-16 mx-auto mb-4" style={{ color: '#C9A24A' }} />
              <p className="text-xl mb-2" style={{ color: '#0D0D0D' }}>
                Visit Our Showroom
              </p>
              <p className="text-gray-600">
                123 Luxury Avenue<br />
                New York, NY 10001
              </p>
              <p className="text-sm text-gray-500 mt-4">
                [Interactive map would be embedded here]
              </p>
            </div>
          </div>
        </div>

        {/* Social Media */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl mb-6" style={{ color: '#0D0D0D' }}>
            Follow Us
          </h3>
          <div className="flex justify-center gap-4">
            {['Facebook', 'Instagram', 'Twitter', 'Pinterest'].map((platform) => (
              <button
                key={platform}
                className="w-12 h-12 border-2 rounded-full flex items-center justify-center hover:bg-[#0D0D0D] hover:text-white hover:border-[#0D0D0D] transition-colors"
                style={{ borderColor: '#E0E0E0' }}
              >
                {platform[0]}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

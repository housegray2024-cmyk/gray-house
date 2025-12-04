import React, { useState, useEffect } from 'react';
import { 
  Menu, X, Star, Wifi, Car, Coffee, Key, MapPin, 
  ChevronRight, Instagram, Mail, Phone,
  Calendar, Clock, Snowflake, Flame, Droplets
} from 'lucide-react';
import { IMAGES, REVIEWS, FAQS, CONTACT_INFO } from './constants';

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openBooking = () => {
    window.open(CONTACT_INFO.whatsapp, '_blank');
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-900">
      
      {/* Navigation */}
      <nav 
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          <a href="#" className={`font-serif text-2xl font-bold tracking-tight uppercase ${isScrolled ? 'text-brand-900' : 'text-white'}`}>
            The Gray House
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {['About', 'Rates', 'Gallery', 'Reviews', 'Location'].map((item) => (
              <button 
                key={item}
                onClick={() => scrollToSection(item.toLowerCase() === 'rates' ? 'rooms' : item.toLowerCase())}
                className={`text-sm font-medium hover:text-brand-500 transition-colors ${isScrolled ? 'text-gray-700' : 'text-white/90'}`}
              >
                {item}
              </button>
            ))}
            <button 
              onClick={openBooking}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                isScrolled 
                  ? 'bg-brand-900 text-white hover:bg-black' 
                  : 'bg-white text-brand-900 hover:bg-gray-100'
              }`}
            >
              Book Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-brand-900"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen 
              ? <X className={`w-6 h-6 ${isScrolled ? 'text-gray-900' : 'text-white'}`} /> 
              : <Menu className={`w-6 h-6 ${isScrolled ? 'text-gray-900' : 'text-white'}`} />
            }
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-xl md:hidden flex flex-col py-4 px-6 space-y-4">
             {['About', 'Rates', 'Gallery', 'Reviews', 'Location', 'FAQ'].map((item) => (
              <button 
                key={item}
                onClick={() => scrollToSection(item.toLowerCase() === 'rates' ? 'rooms' : item.toLowerCase())}
                className="text-left text-gray-800 font-medium py-2 border-b border-gray-50"
              >
                {item}
              </button>
            ))}
            <button 
              onClick={openBooking}
              className="w-full bg-brand-900 text-white py-3 rounded-lg font-bold mt-2"
            >
              Book Your Stay
            </button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <header id="home" className="relative h-screen min-h-[600px] flex items-center justify-center text-center px-4">
        {/* Hero Background - Using the Sunny Terrace/Balcony image for an "Escape" feel */}
        <div className="absolute inset-0 z-0">
          <img 
            src={IMAGES.find(img => img.id === 'balcony-2')?.url} 
            alt="Sunny Balcony View" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/60" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto space-y-6 animate-fade-in-up">
          <span className="inline-block py-1 px-3 border border-white/30 rounded-full text-white/90 text-sm font-medium tracking-wider backdrop-blur-sm mb-2">
            PREMIUM GUEST HOUSE
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-tight">
            Your Modern <br /> Escape Awaits
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto font-light leading-relaxed">
            Experience the perfect blend of comfort, privacy, and convenience. 
            A serene retreat designed for travelers who value quality.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <button 
              onClick={openBooking}
              className="px-8 py-4 bg-white text-brand-900 rounded-lg font-bold text-lg shadow-lg hover:bg-gray-100 transition-all transform hover:-translate-y-1"
            >
              Check Availability
            </button>
            <button 
              onClick={() => scrollToSection('rooms')}
              className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-bold text-lg hover:bg-white/10 transition-all"
            >
              View Rates
            </button>
          </div>
          
          {/* Trust Indicators */}
          <div className="pt-12 flex flex-wrap justify-center gap-6 md:gap-12 text-white/80 text-sm font-medium tracking-wide">
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-gray-300 fill-gray-300" />
              <span>5-Star Rated</span>
            </div>
            <div className="flex items-center gap-2">
              <Key className="w-5 h-5" />
              <span>Self Check-in</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              <span>Prime Location</span>
            </div>
          </div>
        </div>
      </header>

      {/* About / Features Section */}
      <section id="about" className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2 space-y-8">
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 leading-tight">
                Designed for <span className="text-brand-500">Living</span>,<br />
                Built for Relaxation.
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                The Gray House isn't just a place to sleep—it's a fully equipped home away from home. 
                Whether you're here for a weekend getaway or a long-term remote work stay, 
                we provide everything you need for a flawless experience.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                {[
                  { icon: Wifi, title: 'Fast Wi-Fi', desc: 'Fiber optics for work & play' },
                  { icon: Snowflake, title: 'AC & Cooling', desc: 'Climate control included' },
                  { icon: Flame, title: 'Heating System', desc: 'Radiators in every room' },
                  { icon: Droplets, title: 'Hot Water', desc: 'Available 24/7' },
                  { icon: Coffee, title: 'Modern Kitchen', desc: 'Fully equipped for chefs' },
                  { icon: Car, title: 'Free Parking', desc: 'Secure spot included' },
                  { icon: Key, title: 'Smart Access', desc: 'Hassle-free entry' },
                  { icon: MapPin, title: 'Prime Location', desc: 'Close to local attractions' },
                ].map((feature, idx) => (
                  <div key={idx} className="flex flex-col gap-2 p-4 rounded-xl bg-gray-50 border border-gray-100 hover:border-brand-200 transition-colors">
                    <feature.icon className="w-6 h-6 text-brand-600" />
                    <h3 className="font-bold text-gray-900">{feature.title}</h3>
                    <p className="text-sm text-gray-500">{feature.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="grid grid-cols-2 gap-4">
                <img 
                  src={IMAGES.find(img => img.id === 'living-wide')?.url} 
                  alt="Living Area" 
                  className="rounded-2xl shadow-xl w-full h-64 object-cover mt-8"
                />
                 <img 
                  src={IMAGES.find(img => img.id === 'kitchen-main')?.url} 
                  alt="Kitchen" 
                  className="rounded-2xl shadow-xl w-full h-64 object-cover"
                />
              </div>
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-brand-900 text-white p-6 rounded-xl shadow-xl hidden md:block">
                <p className="text-4xl font-serif font-bold">100%</p>
                <p className="text-sm uppercase tracking-wider opacity-80">Guest Satisfaction</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rates Section (Formerly Rooms) */}
      <section id="rooms" className="py-20 bg-brand-50">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-6">Rates & Booking</h2>
            <p className="text-gray-600 text-lg">
              Experience the entire Gray House. Simple, transparent pricing for your perfect stay.
            </p>
          </div>

          <div className="flex justify-center">
             {/* Rates & Packages Card */}
            <div className="w-full max-w-lg bg-brand-900 rounded-xl overflow-hidden shadow-xl border border-brand-800 flex flex-col relative group text-white">
              <div className="relative h-64 overflow-hidden opacity-80">
                <img 
                  src={IMAGES.find(img => img.id === 'living-1')?.url} 
                  alt="Full Apartment" 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500 filter grayscale"
                />
                <div className="absolute inset-0 bg-brand-900/60"></div>
                 <div className="absolute top-4 right-4 bg-white text-brand-900 px-3 py-1 rounded-full text-sm font-bold shadow-sm">
                  Entire Property
                </div>
              </div>
              
              <div className="p-8 flex flex-col relative z-10 -mt-20">
                 <div className="bg-brand-800/90 backdrop-blur-md p-6 rounded-xl border border-white/10 shadow-lg mb-6">
                    <h3 className="text-2xl font-serif font-bold mb-2 text-white text-center">Rental Rates</h3>
                    <p className="text-gray-300 text-center text-sm">
                      Full access to all amenities.
                    </p>
                 </div>
                 
                 <div className="space-y-4 mb-8">
                   <div className="flex justify-between items-center p-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                      <div className="flex items-center text-base"><Calendar className="w-5 h-5 mr-3 text-brand-200" /> Daily Rate</div>
                      <div className="font-bold text-2xl">$120</div>
                   </div>
                   <div className="flex justify-between items-center p-4 rounded-lg bg-white/10 border border-white/20 relative overflow-hidden shadow-sm">
                      <div className="absolute top-0 right-0 bg-brand-500 text-[10px] px-2 py-0.5 rounded-bl font-bold uppercase tracking-wider">Most Popular</div>
                      <div className="flex items-center text-base font-medium"><Clock className="w-5 h-5 mr-3 text-white" /> Weekly</div>
                      <div className="font-bold text-2xl">$500</div>
                   </div>
                   <div className="flex justify-between items-center p-4 rounded-lg bg-gradient-to-r from-brand-700 to-brand-800 border border-white/20 shadow-md">
                      <div className="flex items-center text-base font-medium"><Star className="w-5 h-5 mr-3 text-yellow-400" /> Monthly</div>
                      <div className="font-bold text-2xl">$2,100</div>
                   </div>
                 </div>

                 <button 
                   onClick={openBooking}
                   className="w-full bg-white text-brand-900 hover:bg-gray-100 px-6 py-4 rounded-lg text-lg font-bold transition-all duration-300 shadow-xl transform hover:-translate-y-1"
                 >
                   Check Availability
                 </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-4">Gallery</h2>
              <p className="text-gray-600">Take a closer look at our property.</p>
            </div>
            <button 
              onClick={() => setLightboxImage(IMAGES[0].url)} // Simple trigger
              className="text-brand-600 font-semibold hover:text-brand-800 flex items-center mt-4 md:mt-0"
            >
              View Full Gallery <ChevronRight className="w-4 h-4 ml-1" />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-[600px] md:h-[500px]">
            {/* Featured Large Image */}
            <div 
              className="col-span-2 row-span-2 relative rounded-2xl overflow-hidden cursor-pointer group"
              onClick={() => setLightboxImage(IMAGES.find(i => i.id === 'living-1')?.url || '')}
            >
              <img 
                src={IMAGES.find(i => i.id === 'living-1')?.url} 
                alt="Main Living" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
            </div>

            {/* Grid Images */}
            {[
              'kitchen-bar', 'bathroom-vanity', 
              'balcony-1', 'bathroom-shower'
            ].map((id, idx) => {
              const img = IMAGES.find(i => i.id === id);
              if (!img) return null;
              return (
                <div 
                  key={id} 
                  className="relative rounded-2xl overflow-hidden cursor-pointer group h-full"
                  onClick={() => setLightboxImage(img.url)}
                >
                  <img 
                    src={img.url} 
                    alt={img.alt} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-20 bg-brand-900 text-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-center mb-16">Guest Experiences</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS.map((review) => (
              <div key={review.id} className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10">
                <div className="flex gap-1 mb-4 text-brand-500">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current text-white" />
                  ))}
                </div>
                <p className="text-gray-300 italic mb-6 leading-relaxed">"{review.text}"</p>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white">{review.name}</span>
                  <span className="text-xs text-gray-400 uppercase tracking-wider">{review.source}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl font-serif font-bold text-gray-900 mb-10 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {FAQS.map((faq, idx) => (
              <div key={idx} className="border border-gray-100 rounded-lg p-6 hover:shadow-sm transition-shadow">
                <h3 className="font-bold text-lg text-gray-900 mb-2">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking CTA */}
      <section className="py-24 bg-brand-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-gray-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-gray-900 mb-6">
            Ready for your escape?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Dates fill up fast. Secure your preferred dates now and look forward to a relaxing stay.
          </p>
          <button 
            onClick={openBooking}
            className="px-10 py-5 bg-brand-900 text-white rounded-full text-lg font-bold shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            Book Now via WhatsApp
          </button>
          <p className="mt-4 text-sm text-gray-500">Fast response • Direct booking rates</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 border-t border-gray-800">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <h3 className="font-serif text-2xl font-bold mb-6 uppercase">The Gray House</h3>
              <p className="text-gray-400 mb-6">
                Premium short-term rental offering comfort, style, and convenience.
              </p>
              <div className="flex space-x-4">
                <a href={CONTACT_INFO.instagram} target="_blank" rel="noopener noreferrer" className="p-2 bg-gray-800 rounded-full hover:bg-brand-600 transition-colors"><Instagram className="w-5 h-5" /></a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-6 uppercase tracking-wider text-sm">Contact</h4>
              <ul className="space-y-4 text-gray-400">
                <li className="flex items-center hover:text-white transition-colors">
                  <Mail className="w-4 h-4 mr-3" /> 
                  <a href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a>
                </li>
                <li className="flex items-center hover:text-white transition-colors">
                  <Phone className="w-4 h-4 mr-3" />
                  <a href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`}>{CONTACT_INFO.phone}</a>
                </li>
                <li className="flex items-center">
                  <MapPin className="w-4 h-4 mr-3" />
                  {CONTACT_INFO.address}
                </li>
              </ul>
            </div>

            <div>
               <h4 className="font-bold mb-6 uppercase tracking-wider text-sm">Links</h4>
               <ul className="space-y-2 text-gray-400">
                 <li><button onClick={() => scrollToSection('about')} className="hover:text-white">About Us</button></li>
                 <li><button onClick={() => scrollToSection('rooms')} className="hover:text-white">Rates</button></li>
                 <li><button onClick={() => scrollToSection('faq')} className="hover:text-white">FAQ</button></li>
                 <li><button onClick={openBooking} className="hover:text-white">Book Now</button></li>
               </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm">
            © {new Date().getFullYear()} The Gray House. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div 
          className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <button 
            className="absolute top-6 right-6 text-white hover:text-gray-300"
            onClick={() => setLightboxImage(null)}
          >
            <X className="w-8 h-8" />
          </button>
          <img 
            src={lightboxImage} 
            alt="Full view" 
            className="max-h-[90vh] max-w-full rounded shadow-2xl"
            onClick={(e) => e.stopPropagation()} 
          />
        </div>
      )}

    </div>
  );
}

export default App;
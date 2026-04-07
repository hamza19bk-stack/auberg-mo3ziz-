import React, { useState, useEffect } from 'react';
import { Globe, ChevronRight, Menu, X, MapPin, Phone, Mail, Instagram, Facebook, Calendar, Users, Star } from 'lucide-react';

const translations = {
  en: {
    nav: ['Hotel', 'Restaurant', 'Coffee', 'Pool'],
    bookNow: 'Book Now',
    welcome: 'Welcome to Auberge Tourtite',
    heroDesc: 'Discover a world-class destination featuring a luxury hotel, fine dining, artisanal coffee, and an Olympic pool.',
    explore: 'Explore Amenities',
    gallery: 'View Gallery',
    scroll: 'Scroll',
    introTitle: 'Everything You Need in One Place',
    introDesc: "AUBERGE TOURTITE is designed to cater to every aspect of your escape to nature. Whether you're seeking a peaceful retreat in our cozy mountain rooms, a traditional culinary adventure in our authentic restaurant, or a refreshing dip in our outdoor pool surrounded by greenery, we provide a unique and soul-soothing experience tailored just for you.",
    features: [
      {
        title: "Luxury Hotel",
        desc: "Experience ultimate comfort in our elegantly designed rooms. Every detail has been carefully curated to provide a serene and luxurious environment, complete with premium amenities and exceptional room service, ensuring your stay is nothing short of perfect."
      },
      {
        title: "Fine Dining Restaurant",
        desc: "Savor exquisite culinary creations crafted by our master chefs. Using only the freshest local ingredients, our restaurant offers a gastronomic journey that delights all the senses."
      },
      {
        title: "Artisanal Coffee Shop",
        desc: "Start your day right or take a midday pause at our cozy coffee shop. Enjoy expertly brewed artisanal coffee, freshly baked pastries, and a relaxing atmosphere perfect for unwinding or catching up."
      },
      {
        title: "Olympic Swimming Pool",
        desc: "Dive into luxury in our temperature-controlled Olympic-size swimming pool. Whether you are swimming laps for fitness or lounging by the water with a cocktail, it is the ultimate aquatic escape."
      }
    ],
    footerDesc: "A premier destination combining luxury accommodation, fine dining, and world-class sports facilities in one stunning location.",
    exploreTitle: "Explore",
    contactTitle: "Contact Us",
    rights: "© 2026 AUBERGE TOURTITE. All rights reserved.",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    reviewsTitle: "Guest Experiences",
    reviews: [
      { text: "An unforgettable stay! The mountain views and the luxury of the rooms are unmatched.", author: "Sarah L." },
      { text: "The food at the restaurant is exquisite. A perfect blend of traditional and modern flavors.", author: "Mohammed K." },
      { text: "Loved the Olympic pool and the artisanal coffee. The perfect weekend getaway.", author: "Emma W." }
    ],
    bookingTitle: "Ready to Book Your Stay?",
    bookingDesc: "Contact us directly to reserve your room and experience the ultimate retreat.",
    callToBook: "Call to Book: 0535433938"
  },
  fr: {
    nav: ['Hôtel', 'Restaurant', 'Café', 'Piscine'],
    bookNow: 'Réserver',
    welcome: "Bienvenue à l'Auberge Tourtite",
    heroDesc: "Découvrez une destination de classe mondiale comprenant un hôtel de luxe, une cuisine raffinée, un café artisanal et une piscine olympique.",
    explore: 'Explorer les installations',
    gallery: 'Voir la galerie',
    scroll: 'Défiler',
    introTitle: 'Tout ce dont vous avez besoin en un seul endroit',
    introDesc: "L'AUBERGE TOURTITE est conçue pour répondre à tous les aspects de votre évasion dans la nature. Que vous recherchiez une retraite paisible dans nos chambres de montagne confortables, une aventure culinaire traditionnelle dans notre restaurant authentique, ou une baignade rafraîchissante dans notre piscine extérieure entourée de verdure, nous vous offrons une expérience unique et apaisante sur mesure.",
    features: [
      {
        title: "Hôtel de Luxe",
        desc: "Découvrez le confort ultime dans nos chambres élégamment conçues. Chaque détail a été soigneusement pensé pour offrir un environnement serein et luxueux, avec des équipements haut de gamme et un service d'étage exceptionnel, garantissant un séjour parfait."
      },
      {
        title: "Restaurant Gastronomique",
        desc: "Savourez des créations culinaires exquises préparées par nos maîtres chefs. Utilisant uniquement les ingrédients locaux les plus frais, notre restaurant offre un voyage gastronomique qui ravit tous les sens."
      },
      {
        title: "Café Artisanal",
        desc: "Commencez bien votre journée ou faites une pause à midi dans notre café chaleureux. Dégustez un café artisanal préparé par des experts, des pâtisseries fraîchement cuites et une atmosphère relaxante parfaite pour se détendre ou se retrouver."
      },
      {
        title: "Piscine Olympique",
        desc: "Plongez dans le luxe dans notre piscine olympique chauffée. Que vous fassiez des longueurs pour rester en forme ou que vous vous prélassiez au bord de l'eau avec un cocktail, c'est l'évasion aquatique ultime."
      }
    ],
    footerDesc: "Une destination de choix alliant hébergement de luxe, gastronomie et installations sportives de classe mondiale dans un cadre exceptionnel.",
    exploreTitle: "Explorer",
    contactTitle: "Contactez-nous",
    rights: "© 2026 AUBERGE TOURTITE. Tous droits réservés.",
    privacy: "Politique de confidentialité",
    terms: "Conditions d'utilisation",
    reviewsTitle: "Expériences des Clients",
    reviews: [
      { text: "Un séjour inoubliable ! La vue sur les montagnes et le luxe des chambres sont incomparables.", author: "Sarah L." },
      { text: "La nourriture au restaurant est exquise. Un mélange parfait de saveurs traditionnelles et modernes.", author: "Mohammed K." },
      { text: "J'ai adoré la piscine olympique et le café artisanal. L'escapade parfaite pour le week-end.", author: "Emma W." }
    ],
    bookingTitle: "Prêt à réserver votre séjour ?",
    bookingDesc: "Contactez-nous directement pour réserver votre chambre et vivre une retraite ultime.",
    callToBook: "Appeler pour réserver : 0535433938"
  }
};

const galleryImages = [
  'https://i.ibb.co/sdTgc154/Capture-d-cran-2026-04-07-161517.png',
  'https://i.ibb.co/6cyF0WYH/Capture-d-cran-2026-04-07-161621.png',
  'https://i.ibb.co/rRRm1nH2/Capture-d-cran-2026-04-07-161903.png',
  'https://i.ibb.co/ZRPCKYqr/Capture-d-cran-2026-04-07-161924.png',
  'https://i.ibb.co/zHHSZY28/Capture-d-cran-2026-04-07-162047.png',
  'https://i.ibb.co/XxFNwNhH/Capture-d-cran-2026-04-07-161712.png',
  'https://i.ibb.co/279FyR9C/Save-Clip-App-625050165-18072426206124268-1820668055755133972-n.jpg',
  'https://i.ibb.co/Y4nKP4Sr/Save-Clip-App-621601625-18041631902720085-3633253095517095239-n.jpg'
];

const Navbar = ({ lang, setLang, t }: { lang: 'en'|'fr', setLang: (l: 'en'|'fr')=>void, t: any }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleLang = () => {
    setLang(lang === 'en' ? 'fr' : 'en');
  };

  return (
    <nav className="sticky top-0 w-full z-50 bg-white shadow-sm py-3 md:py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img 
              src="https://i.ibb.co/60RHSGyN/Gemini-Generated-Image-mvony8mvony8mvon.png" 
              alt="Auberge Tourtite Logo" 
              className="w-10 h-10 md:w-14 md:h-14 object-contain"
              referrerPolicy="no-referrer"
            />
            <span className="text-lg md:text-xl font-serif font-bold tracking-widest text-[#b48e4b] uppercase">
              Auberge Tourtite
            </span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-8">
            {t.nav.map((item: string, idx: number) => (
              <a 
                key={idx} 
                href={`#section-${idx}`} 
                className="text-xs font-bold uppercase tracking-widest text-gray-800 hover:text-[#b48e4b] transition-colors"
              >
                {item}
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-6">
            <button onClick={toggleLang} className="flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-gray-800 hover:text-[#b48e4b] transition-colors">
              <Globe size={16} />
              {lang === 'en' ? 'FR' : 'EN'}
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden flex items-center gap-4">
            <button onClick={toggleLang} className="text-xs font-bold uppercase tracking-widest text-gray-800">
              {lang === 'en' ? 'FR' : 'EN'}
            </button>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-gray-900">
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 py-6 px-6 flex flex-col gap-6">
          {t.nav.map((item: string, idx: number) => (
            <a 
              key={idx} 
              href={`#section-${idx}`} 
              className="text-sm font-bold uppercase tracking-widest text-gray-800 hover:text-[#b48e4b]"
              onClick={() => setMobileMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

const BookingBar = ({ t }: { t: any }) => {
  return (
    <div className="bg-white shadow-2xl p-4 md:p-6 flex flex-col md:flex-row items-center gap-4 max-w-5xl mx-auto -mt-16 relative z-20 mx-4 md:mx-auto">
      <div className="flex-1 w-full flex items-center border-b md:border-b-0 md:border-r border-gray-200 pb-4 md:pb-0 md:pr-4">
        <Calendar className="text-[#b48e4b] mr-4" size={28} strokeWidth={1.5} />
        <div className="flex flex-col">
          <span className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mb-1">Check-in</span>
          <span className="text-sm font-medium text-gray-900">Select Date</span>
        </div>
      </div>
      <div className="flex-1 w-full flex items-center border-b md:border-b-0 md:border-r border-gray-200 pb-4 md:pb-0 md:px-4">
        <Calendar className="text-[#b48e4b] mr-4" size={28} strokeWidth={1.5} />
        <div className="flex flex-col">
          <span className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mb-1">Check-out</span>
          <span className="text-sm font-medium text-gray-900">Select Date</span>
        </div>
      </div>
      <div className="flex-1 w-full flex items-center border-b md:border-b-0 md:border-r border-gray-200 pb-4 md:pb-0 md:px-4">
        <Users className="text-[#b48e4b] mr-4" size={28} strokeWidth={1.5} />
        <div className="flex flex-col">
          <span className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mb-1">Guests</span>
          <span className="text-sm font-medium text-gray-900">2 Adults, 0 Children</span>
        </div>
      </div>
      <div className="w-full md:w-auto md:pl-4">
        <a href="tel:0535433938" className="block w-full bg-[#222] hover:bg-black text-white text-center px-10 py-4 text-xs font-bold uppercase tracking-widest transition-colors">
          {t.bookNow}
        </a>
      </div>
    </div>
  );
};

const Hero = ({ t }: { t: any }) => {
  return (
    <div className="w-full h-[60vh] md:h-[85vh] bg-gray-100">
      <img 
        src="https://i.ibb.co/279FyR9C/Save-Clip-App-625050165-18072426206124268-1820668055755133972-n.jpg" 
        alt="Auberge Tourtite Exterior" 
        className="w-full h-full object-cover object-center"
        referrerPolicy="no-referrer"
      />
    </div>
  );
};

const Intro = ({ t }: { t: any }) => {
  return (
    <section className="py-20 md:py-32 bg-[#f9f9f9] text-center px-4">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-xs md:text-sm font-bold tracking-[0.2em] text-[#b48e4b] uppercase mb-4">
          Welcome
        </h2>
        <h3 className="text-3xl md:text-5xl font-serif text-[#222] mb-8 leading-tight">
          {t.introTitle}
        </h3>
        <p className="text-base md:text-lg text-gray-600 leading-relaxed font-light">
          {t.introDesc}
        </p>
      </div>
    </section>
  );
};

const FeatureSection = ({ 
  id,
  title, 
  description, 
  image, 
  reverse = false 
}: { 
  id: string,
  title: string, 
  description: string, 
  image: string, 
  reverse?: boolean 
}) => {
  return (
    <section id={id} className="py-12 md:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-24 ${reverse ? 'lg:flex-row-reverse' : ''}`}>
          
          {/* Image */}
          <div className="flex-1 w-full">
            <div className="relative overflow-hidden group">
              <img 
                src={image} 
                alt={title} 
                className="w-full h-[400px] md:h-[600px] object-cover transition-transform duration-1000 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Text Content */}
          <div className="flex-1 w-full flex flex-col justify-center">
            <h3 className="text-3xl md:text-4xl font-serif text-[#222] mb-6">{title}</h3>
            <div className="w-12 h-0.5 bg-[#b48e4b] mb-6"></div>
            <p className="text-base md:text-lg text-gray-600 leading-relaxed font-light mb-8">
              {description}
            </p>
            <a href="tel:0535433938" className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-[#222] hover:text-[#b48e4b] transition-colors group">
              Discover More 
              <ChevronRight size={16} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};

const GallerySection = ({ t, onOpenGallery }: { t: any, onOpenGallery: () => void }) => {
  return (
    <section className="py-24 bg-white text-center px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-serif text-[#222] mb-8">
          Gallery
        </h2>
        <p className="text-gray-600 mb-10 max-w-2xl mx-auto font-light text-lg">
          Take a visual journey through Auberge Tourtite. Explore our luxurious rooms, exquisite dining, and stunning surroundings.
        </p>
        <button onClick={onOpenGallery} className="bg-transparent border border-[#b48e4b] text-[#b48e4b] hover:bg-[#b48e4b] hover:text-white px-10 py-4 text-xs font-bold uppercase tracking-widest transition-colors">
          {t.gallery}
        </button>
      </div>
    </section>
  );
};

const ReviewsSection = ({ t }: { t: any }) => {
  return (
    <section className="py-24 bg-[#f9f9f9] text-center px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-serif text-[#222] mb-16">
          {t.reviewsTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.reviews.map((review: any, idx: number) => (
            <div key={idx} className="bg-white p-8 shadow-sm border border-gray-100 flex flex-col items-center">
              <div className="flex gap-1 text-[#b48e4b] mb-6">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-gray-600 italic mb-6 font-light leading-relaxed">"{review.text}"</p>
              <p className="text-sm font-bold tracking-widest uppercase text-[#222] mt-auto">{review.author}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const BookingSection = ({ t }: { t: any }) => {
  return (
    <section className="py-20 bg-[#222] text-center px-4">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-serif text-white mb-6">
          {t.bookingTitle}
        </h2>
        <p className="text-gray-400 mb-10 font-light text-lg">
          {t.bookingDesc}
        </p>
        <a href="tel:0535433938" className="inline-flex items-center justify-center gap-3 bg-[#b48e4b] hover:bg-[#9a783d] text-white px-10 py-4 text-sm font-bold uppercase tracking-widest transition-colors">
          <Phone size={20} />
          {t.callToBook}
        </a>
      </div>
    </section>
  );
};

const Footer = ({ t }: { t: any }) => {
  return (
    <footer className="bg-[#f9f9f9] text-gray-900 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6 lg:col-span-2">
            <div className="flex items-center gap-3">
              <img 
                src="https://i.ibb.co/60RHSGyN/Gemini-Generated-Image-mvony8mvony8mvon.png" 
                alt="Auberge Tourtite Logo" 
                className="w-12 h-12 object-contain"
                referrerPolicy="no-referrer"
              />
              <span className="text-xl font-serif font-bold tracking-widest text-[#b48e4b] uppercase">
                Auberge Tourtite
              </span>
            </div>
            <p className="text-gray-600 leading-relaxed text-sm max-w-md font-light">
              {t.footerDesc}
            </p>
            <div className="flex gap-4 pt-4">
              <a href="https://www.instagram.com/aubergetourtite_ifrane/" target="_blank" rel="noreferrer" className="text-gray-600 hover:text-[#b48e4b] transition-colors">
                <Instagram size={20} />
              </a>
              <a href="https://www.facebook.com/profile.php?id=100054454181446" target="_blank" rel="noreferrer" className="text-gray-600 hover:text-[#b48e4b] transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-6 text-gray-800">{t.exploreTitle}</h4>
            <ul className="space-y-4">
              {t.nav.map((item: string, idx: number) => (
                <li key={idx}>
                  <a href={`#section-${idx}`} className="text-gray-600 hover:text-[#b48e4b] transition-colors text-sm font-light">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-6 text-gray-800">{t.contactTitle}</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-600 text-sm font-light">
                <MapPin size={18} className="text-gray-500 shrink-0 mt-0.5" />
                <a href="https://maps.app.goo.gl/oXpP3HHqpsiiBrcV6" target="_blank" rel="noreferrer" className="hover:text-[#b48e4b] transition-colors">
                  Auberge Tourtite, Ifrane
                </a>
              </li>
              <li className="flex items-center gap-3 text-gray-600 text-sm font-light">
                <Phone size={18} className="text-gray-500 shrink-0" />
                <a href="tel:0535433938" className="hover:text-[#b48e4b] transition-colors">0535433938</a>
              </li>
              <li className="flex items-center gap-3 text-gray-600 text-sm font-light">
                <Mail size={18} className="text-gray-500 shrink-0" />
                <a href="mailto:aubergetourtite@gmail.com" className="hover:text-[#b48e4b] transition-colors">aubergetourtite@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500 font-light">
          <p>{t.rights}</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#b48e4b] transition-colors">{t.privacy}</a>
            <a href="#" className="hover:text-[#b48e4b] transition-colors">{t.terms}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const GalleryModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/95 flex flex-col">
      <div className="flex justify-end p-6">
        <button onClick={onClose} className="text-white hover:text-[#b48e4b] transition-colors">
          <X size={32} />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto p-4 sm:p-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-12">
          {galleryImages.map((img, idx) => (
            <div key={idx} className="aspect-square overflow-hidden bg-gray-900">
              <img 
                src={img} 
                alt={`Gallery image ${idx + 1}`} 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [lang, setLang] = useState<'en' | 'fr'>('en');
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const t = translations[lang];

  return (
    <div className="min-h-screen font-sans text-gray-900 bg-white selection:bg-[#b48e4b] selection:text-white">
      <Navbar lang={lang} setLang={setLang} t={t} />
      <Hero t={t} />
      <Intro t={t} />
      
      <div className="pb-12 bg-[#f9f9f9]">
        <FeatureSection 
          id="section-0"
          title={t.features[0].title}
          description={t.features[0].desc}
          image="https://i.ibb.co/Ngdvt2R2/Capture-d-cran-2026-04-07-161557.png"
          reverse={false}
        />

        <FeatureSection 
          id="section-1"
          title={t.features[1].title}
          description={t.features[1].desc}
          image="https://i.ibb.co/zTCKWgGw/Capture-d-cran-2026-04-07-162000.png"
          reverse={true}
        />

        <FeatureSection 
          id="section-2"
          title={t.features[2].title}
          description={t.features[2].desc}
          image="https://i.ibb.co/9xYMDFV/Capture-d-cran-2026-04-07-161848.png"
          reverse={false}
        />

        <FeatureSection 
          id="section-3"
          title={t.features[3].title}
          description={t.features[3].desc}
          image="https://i.ibb.co/q3nWGdgt/Capture-d-cran-2026-04-07-161640.png"
          reverse={true}
        />
      </div>

      <ReviewsSection t={t} />
      <GallerySection t={t} onOpenGallery={() => setIsGalleryOpen(true)} />
      <BookingSection t={t} />
      <Footer t={t} />
      <GalleryModal isOpen={isGalleryOpen} onClose={() => setIsGalleryOpen(false)} />
    </div>
  );
}

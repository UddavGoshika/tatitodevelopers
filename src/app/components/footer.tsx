import { Linkedin, Twitter, Instagram, MessageSquare, ArrowUp, Mail, Phone, MapPin, Facebook, Youtube, AtSign } from 'lucide-react';
import { Link } from 'react-router-dom';

// @ts-ignore
import navlogo from './figma/images/navlogo112.png';

import { useLocation } from 'react-router-dom';

export function Footer() {
  const { pathname } = useLocation();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleContactClick = (e: React.MouseEvent) => {
    if (pathname === '/') {
      e.preventDefault();
      const element = document.getElementById('contact');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="bg-[#050505]/99 backdrop-blur-xl pt-10 pb-6 px-8 relative overflow-hidden border-t border-[#C6A75E]/20">
      {/* 1. LARGE SUBTLE LOGO WATERMARK */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.02] text-[20rem] font-bold select-none pointer-events-none uppercase tracking-widest whitespace-nowrap" style={{ fontFamily: "'Playfair Display', serif" }}>
        TATITO
      </div>

      <div className="max-w-[1440px] mx-auto relative z-10">

        {/* Main Footer Layout: Brand & Quick Discovery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-8">

          {/* Logo Brand Segment */}
          <div className="lg:col-span-3 space-y-4">
            <div className="space-y-2">
              <Link to="/" className="block">
                <img
                  src={navlogo}
                  alt="Tatito Logo"
                  className="h-28 w-auto brightness-110 contrast-125 object-contain hover:scale-105 transition-transform duration-500 drop-shadow-[0_0_15px_rgba(198,167,94,0.2)]"
                />
              </Link>
            </div>
            <p className="max-w-xs text-[#7A7A7A] text-[10px] leading-relaxed font-light tracking-widest uppercase">
              Discover premium open plots, apartments, villas, interiors, and farm lands in prime locations.
              We help you find the perfect property for living, investment, and future growth.            </p>
          </div>

          {/* Tattio Nodes Nav Group */}
          <div id="ecosystem" className="lg:col-span-2 space-y-6 scroll-mt-32">
            <h4 className="text-[10px] tracking-[4px] uppercase text-[#C6A75E] font-bold">Tattio EcoSystem</h4>
            <ul className="space-y-3 text-[10px] font-light tracking-widest text-[#B5B5B5]">
              <li className="hover:text-[#C6A75E] transition-colors"><Link to="/">Tatito Projetcs</Link></li>
              <li className="hover:text-[#C6A75E] transition-colors"><Link to="/">Tatito Edverse</Link></li>
              <li className="hover:text-[#C6A75E] transition-colors"><Link to="/">Tattio Career Hub</Link></li>
              <li className="hover:text-[#C6A75E] transition-colors"><Link to="/">Tatito Nexus</Link></li>
              <li className="hover:text-[#C6A75E] transition-colors"><Link to="/">Tattio Fashions</Link></li>
              <li className="hover:text-[#C6A75E] transition-colors">
                <a href="https://eadvocateservices.com" target="_blank" rel="noopener noreferrer">
                  Tatito Civic One
                </a>
              </li>

              <li className="hover:text-[#C6A75E] transition-colors">
                <a href="https://eadvocateservices.com" target="_blank" rel="noopener noreferrer">
                  Eadvocate Services
                </a>
              </li>
              <li className="hover:text-[#C6A75E] transition-colors"><Link to="/">Tattio Health+</Link></li>
            </ul>
          </div>

          {/* Quick Links Nav Group */}
          <div className="lg:col-span-2 space-y-6">
            <h4 className="text-[10px] tracking-[4px] uppercase text-[#C6A75E] font-bold">Quick Links</h4>
            <ul className="space-y-3 text-[10px] font-light tracking-widest text-[#B5B5B5]">
              <li className="hover:text-[#C6A75E] transition-colors"><Link to="/">Home</Link></li>
              <li className="hover:text-[#C6A75E] transition-colors"><Link to="/about">About Us</Link></li>
              <li className="hover:text-[#C6A75E] transition-colors"><Link to="/open-plots">Open Plots</Link></li>
              <li className="hover:text-[#C6A75E] transition-colors"><Link to="/category/apartments">Apartments</Link></li>
              <li className="hover:text-[#C6A75E] transition-colors"><Link to="/category/villas">Villas</Link></li>
              <li className="hover:text-[#C6A75E] transition-colors"><Link to="/interiors">Interiors</Link></li>
              <li className="hover:text-[#C6A75E] transition-colors"><Link to="/category/duplex">Individal Houses</Link></li>
              <li className="hover:text-[#C6A75E] transition-colors"><Link to="/category/farms">Farm Lands</Link></li>
              <li className="hover:text-[#C6A75E] transition-colors"><Link to="/#contact" onClick={handleContactClick}>Invest</Link></li>
            </ul>
          </div>

          {/* Legal Pages Group */}
          <div className="lg:col-span-2 space-y-6">
            <h4 className="text-[10px] tracking-[4px] uppercase text-[#C6A75E] font-bold">Legal</h4>
            <ul className="space-y-3 text-[10px] font-light tracking-widest text-[#B5B5B5]">
              <li className="hover:text-[#C6A75E] transition-colors"><Link to="/privacy-policy">Privacy Policy</Link></li>
              <li className="hover:text-[#C6A75E] transition-colors"><Link to="/cookie-policy">Cookie Policy</Link></li>
              <li className="hover:text-[#C6A75E] transition-colors"><Link to="/fraud-alert">Fraud Alert</Link></li>
              <li className="hover:text-[#C6A75E] transition-colors"><Link to="/terms-conditions">Terms & Conditions</Link></li>
              <li className="hover:text-[#C6A75E] transition-colors"><Link to="/thirdpartytas">Third Party Terms & Conditions</Link></li>
              <li className="hover:text-[#C6A75E] transition-colors"><Link to="/disclaimer">Disclaimer</Link></li>
              <li className="hover:text-[#C6A75E] transition-colors"><Link to="/summons">Summons/Notices</Link></li>
              <li className="hover:text-[#C6A75E] transition-colors"><Link to="/grievances">Grievances</Link></li>
            </ul>
          </div>

          {/* Core Contact Segment */}
          <div className="lg:col-span-3 space-y-6">
            <h4 className="text-[10px] tracking-[4px] uppercase text-[#C6A75E] font-bold">Headquarters</h4>
            <div className="space-y-4">
              <div className="flex gap-4">
                <MapPin className="w-3 h-3 text-[#C6A75E] mt-1 shrink-0" />
                <a
                  href="https://www.google.com/maps/search/?api=1&query=19-3-2/G11+KANIKA+SIDDAIAH+COLONY+Tirupati+Andhra+Pradesh+517501"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-all hover:text-[#C6A75E] hover:underline flex-1"
                >
                  <p className="text-[10px] leading-relaxed tracking-widest uppercase">
                    Tatito Projects : 19-3-2/G11, KANIKA SIDDAIAH COLONY, Tirupati, Andhra Pradesh 517501
                  </p>
                </a>
              </div>
              <div className="flex gap-4">
                <Phone className="w-3 h-3 text-[#C6A75E] shrink-0 mt-0.5" />
                <a href="tel:+917093704706" className="text-[10px] text-[#B5B5B5] tracking-widest transition-all hover:text-[#C6A75E] hover:underline uppercase">
                  Call us: +91 70937 04706
                </a>
              </div>
              <div className="flex gap-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-3 h-3 text-[#C6A75E] shrink-0 mt-0.5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 2.11.55 4.16 1.6 5.97L0 24l6.19-1.63A11.93 11.93 0 0012 24c6.63 0 12-5.37 12-12S18.63 0 12 0zm6.48 17.06c-.27.75-1.6 1.43-2.2 1.5-.57.07-1.28.1-2.07-.15-.48-.15-1.1-.36-1.9-.71-3.34-1.44-5.52-4.8-5.69-5.03-.16-.22-1.35-1.79-1.35-3.41 0-1.62.85-2.42 1.15-2.75.3-.33.65-.41.86-.41.22 0 .43.01.62.02.2.01.47-.08.74.56.27.65.93 2.23 1.01 2.39.08.16.14.35.03.56-.11.22-.16.35-.32.54-.16.19-.33.42-.47.56-.16.16-.33.33-.14.65.19.33.84 1.39 1.8 2.25 1.24 1.11 2.29 1.46 2.62 1.62.33.16.52.14.71-.08.19-.22.82-.96 1.04-1.29.22-.33.44-.27.74-.16.3.11 1.92.91 2.25 1.07.33.16.55.24.63.38.08.14.08.83-.19 1.58z" />
                </svg>
                <a href="https://wa.me/917093704706" target="_blank" rel="noopener noreferrer" className="text-[10px] text-[#B5B5B5] tracking-widest transition-all hover:text-[#C6A75E] hover:underline uppercase">
                  WhatsApp: +91 70937 04706
                </a>
              </div>
              <div className="flex gap-4">
                <Mail className="w-3 h-3 text-[#C6A75E] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <a href="mailto:tatitodevelopersandpromoters@gmail.com" className="block text-[9px] text-[#B5B5B5] tracking-widest transition-all hover:text-[#C6A75E] hover:underline uppercase">
                    tatitodevelopersandpromoters@gmail.com
                  </a>
                  <a href="mailto:support@tatitodevelopersandpromoters.com" className="block text-[9px] text-[#B5B5B5] tracking-widest transition-all hover:text-[#C6A75E] hover:underline uppercase">
                    support@tatitodevelopersandpromoters.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. THIN GOLD SEPARATOR */}
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#C6A75E]/30 to-transparent mb-4" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Left: Scroll To Top */}
          <div className="order-3 md:order-1">
            <button
              onClick={scrollToTop}
              className="w-10 h-10 border border-[#C6A75E]/40 rounded-full flex items-center justify-center text-[#7A7A7A] hover:bg-[#C6A75E] hover:text-black hover:border-[#C6A75E] transition-all duration-700 hover:shadow-[0_0_20px_rgba(198,167,94,0.4)]"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

          {/* Center: Copyright */}
          <div className="order-2 text-[8px] md:text-[9px] tracking-[2px] md:tracking-[3px] uppercase text-[#7A7A7A] text-center">
            © 2026 TATITO Developers and Promoters. All rights reserved. A Project by Tatito Projects
          </div>

          {/* Right: Contact Us Socials */}
          <div className="order-1 md:order-3 flex flex-col items-center md:items-end gap-2">
            <span className="text-[9px] text-[#B5B5B5] tracking-[4px] uppercase font-bold">Follow Us on:</span>
            <div className="flex gap-4">
              {[
                { Icon: Mail, href: 'mailto:tatitodevelopersandpromoters@gmail.com', label: 'Gmail' },
                { Icon: Instagram, href: 'https://www.instagram.com/tatitodevelopersandpromoters/', label: 'Instagram' },
                { Icon: Facebook, href: 'https://www.facebook.com/tatitodevelopersandpromoters', label: 'Facebook' },
                { Icon: AtSign, href: 'https://www.threads.com/@tatitodevelopersandpromoters', label: 'Threads' },
                { Icon: Linkedin, href: 'https://www.linkedin.com/company/tatito-developers-promoters/', label: 'LinkedIn' },
                { Icon: Twitter, href: 'https://x.com/TatitoPromoters', label: 'X' },
                { Icon: Youtube, href: 'https://www.youtube.com/channel/UCR6TzUQnfWGVHcy9qEHkTkw', label: 'Youtube' },
                { Icon: MessageSquare, href: 'https://wa.me/917093704706', label: 'Whatsapp' }
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#7A7A7A] hover:text-[#C6A75E] transition-colors"
                  title={social.label}
                >
                  <social.Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

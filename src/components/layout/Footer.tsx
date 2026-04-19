import React from 'react';
import Link from 'next/link';
import { Instagram, Smartphone, Mail, MapPin, ExternalLink } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Col */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center space-x-2">
              <span className="text-2xl font-serif font-bold tracking-tight">
                LIWALA <span className="text-gold">PROPERTIES</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Luxury real estate investment company based in Nairobi. We don&apos;t sell houses. We enrich lives through strategic property solutions.
            </p>
            <div className="flex items-center space-x-4">
              <a href="https://instagram.com/liwalaproperties_kenya" target="_blank" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold hover:text-navy transition-all">
                <Instagram size={20} />
              </a>
              <a href="https://tiktok.com/@liwalaproperties" target="_blank" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold hover:text-navy transition-all">
                <span className="font-bold text-xs">TT</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gold font-serif font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link href="/listings" className="hover:text-white transition-colors">Residential Sales</Link></li>
              <li><Link href="/airbnb" className="hover:text-white transition-colors">Airbnb Management</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About the Director</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Consultation Booking</Link></li>
              <li><a href="#" className="hover:text-white transition-colors flex items-center">Market Reports <ExternalLink size={12} className="ml-1" /></a></li>
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h4 className="text-gold font-serif font-bold text-lg mb-6">Our Presence</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>Westlands, Nairobi</li>
              <li>Kilimani & Kileleshwa</li>
              <li>Riverside</li>
              <li>Upperhill</li>
              <li>Lavington</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-gold font-serif font-bold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-gold shrink-0" />
                <span>Alta Towers, 3rd Floor, Nairobi, Kenya</span>
              </li>
              <li className="flex items-center space-x-3">
                <Smartphone size={18} className="text-gold shrink-0" />
                <a href="tel:+254728972685" className="hover:text-white transition-colors">+254 728 972 685</a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-gold shrink-0" />
                <a href="mailto:info@liwalaproperties.com" className="hover:text-white transition-colors">info@liwalaproperties.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 space-y-4 md:space-y-0 text-center md:text-left">
          <p>© {currentYear} Liwala Properties Kenya. All Rights Reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

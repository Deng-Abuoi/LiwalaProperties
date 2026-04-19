'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Phone } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Listings', href: '/listings' },
    { name: 'About', href: '/about' },
    { name: 'Rentals', href: '/airbnb' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4',
        isScrolled 
          ? 'bg-white/90 backdrop-blur-md shadow-sm py-3 border-b border-navy/5' 
          : 'bg-transparent text-white'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-2 group">
          <div className={cn(
            "w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300",
            isScrolled ? "bg-navy" : "bg-white/20 backdrop-blur-sm group-hover:bg-gold"
          )}>
            <span className={cn(
              "text-xl font-serif font-bold transition-colors",
              isScrolled ? "text-gold" : "text-white group-hover:text-navy"
            )}>L</span>
          </div>
          <span className={cn(
            "text-xl font-serif font-bold tracking-tight transition-colors",
            isScrolled ? "text-navy" : "text-white"
          )}>
            LIWALA <span className="text-gold">PROPERTIES</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-all hover:text-gold relative group",
                isScrolled ? "text-navy" : "text-white"
              )}
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold transition-all group-hover:w-full"></span>
            </Link>
          ))}
          <Link
            href="/contact"
            className={cn(
              "px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow-lg hover:scale-105 active:scale-95",
              isScrolled 
                ? "bg-navy text-white hover:bg-navy/90" 
                : "bg-gold text-navy hover:bg-white"
            )}
          >
            Enquire Now
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 rounded-md transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} className={isScrolled ? "text-navy" : "text-white"} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-b border-navy/10 p-6 md:hidden shadow-xl"
          >
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-navy text-lg font-medium py-2 border-b border-navy/5"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 flex flex-col space-y-4">
                <a
                  href="tel:+254728972685"
                  className="flex items-center justify-center space-x-2 text-navy font-semibold bg-gray-50 py-3 rounded-lg"
                >
                  <Phone size={18} />
                  <span>+254 728 972 685</span>
                </a>
                <Link
                  href="/contact"
                  className="bg-gold text-navy font-bold py-4 rounded-lg text-center shadow-md active:bg-gold-light"
                  onClick={() => setIsOpen(false)}
                >
                  Book a Consultation
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;

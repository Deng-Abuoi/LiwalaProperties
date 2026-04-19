'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Search, ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <div className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-navy/40 z-10" />
      
      {/* Background Image/Video Placeholder */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[10s] scale-110 animate-slow-zoom"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1600607687940-c52ff7d4589b?auto=format&fit=crop&w=2000&q=80")' }}
      />

      <div className="relative z-20 text-center px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <span className="text-gold uppercase tracking-[0.3em] text-xs md:text-sm font-bold bg-navy/30 backdrop-blur-sm px-6 py-2 rounded-full inline-block">
            Nairobi&apos;s Choice for Luxury Real Estate 
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white leading-tight">
            We don&apos;t sell houses.<br/>
            <span className="italic text-gold">We enrich lives.</span>
          </h1>
          <p className="text-gray-200 text-lg md:text-xl max-w-2xl mx-auto font-medium leading-relaxed">
            Discover premium residential developments, off-plan investment gems, and exclusive Airbnb managed units in the heart of Kenya.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <Link
              href="/listings"
              className="w-full sm:w-auto bg-gold hover:bg-white text-navy font-bold px-10 py-5 rounded-full transition-all flex items-center justify-center space-x-2 shadow-2xl group"
            >
              <span>View All Listings</span>
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/contact"
              className="w-full sm:w-auto bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 font-bold px-10 py-5 rounded-full transition-all flex items-center justify-center space-x-2"
            >
              <Search size={20} />
              <span>Investment Consultation</span>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Hero Bottom indicators */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center space-y-2 opacity-50">
        <div className="w-px h-12 bg-gradient-to-t from-gold to-transparent" />
        <span className="text-[10px] text-white uppercase tracking-widest font-bold">Scroll to Explore</span>
      </div>
    </div>
  );
};

export default Hero;

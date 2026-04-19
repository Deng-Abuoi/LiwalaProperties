'use client';

import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppFloat from '@/components/layout/WhatsAppFloat';
import PropertyCard from '@/components/property/PropertyCard';
import { listings } from '@/data/listings';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

const AirbnbPage = () => {
  const airbnbListings = listings.filter(l => l.type === 'airbnb');

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Header */}
      <div className="bg-navy pt-32 pb-40 px-6 text-center overflow-hidden relative">
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-gold font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">Short-Let Mastery</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6">
              Nairobi <span className="text-gold italic">Luxury Stays</span>
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Fully furnished, premium apartments in Nairobi&apos;s most secure and vibrant neighborhoods. Whether for business or leisure, we provide a home away from home.
            </p>
          </motion.div>
        </div>
        
        {/* Background Sparkles */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 blur-[100px] rounded-full -translate-x-1/2 translate-y-1/2" />
      </div>

      <section className="py-24 px-6 -mt-20 relative z-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
             <div>
                <h2 className="text-3xl font-serif font-bold text-navy">Curated Furnished Units</h2>
                <p className="text-gray-500 mt-2">Discover high-yield rental units managed exclusively by Liwala Properties.</p>
             </div>
             <div className="bg-gray-50 p-2 rounded-full flex space-x-2 border border-navy/5">
                <button className="px-6 py-2 rounded-full bg-navy text-white text-xs font-bold uppercase tracking-widest transition-all">All Stays</button>
                <button className="px-6 py-2 rounded-full hover:bg-white text-gray-500 text-xs font-bold uppercase tracking-widest transition-all">Kilimani</button>
                <button className="px-6 py-2 rounded-full hover:bg-white text-gray-500 text-xs font-bold uppercase tracking-widest transition-all">Westlands</button>
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {airbnbListings.map((property) => (
              <PropertyCard key={property.slug} property={property} />
            ))}
          </div>

          {airbnbListings.length === 0 && (
            <div className="text-center py-20 bg-gray-50 rounded-[3rem] border border-dashed border-gray-200">
               <p className="text-gray-500 text-lg">No furnished units available at this moment.</p>
               <Link href="/contact" className="text-gold font-bold mt-4 inline-block hover:underline underline-offset-4">Join our waitlist</Link>
            </div>
          )}
        </div>
      </section>

      {/* Services for Hosts */}
      <section className="py-24 px-6 bg-navy text-white">
         <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20 items-center">
            <div className="lg:w-1/2 space-y-8">
               <span className="text-gold font-bold uppercase tracking-widest text-[10px]">Host Management</span>
               <h2 className="text-4xl md:text-5xl font-serif font-bold leading-tight">Turn your property into <br/>a passive income stream.</h2>
               <p className="text-gray-400 text-lg">We handle everything: photography, listing optimization, cleaning, maintenance, and 24/7 guest communication. You just enjoy the monthly returns.</p>
               <ul className="space-y-4">
                  {[
                    "Professional Interior Design Guidance",
                    "Premium Listing on Global Platforms",
                    "Dynamic Pricing Optimization",
                    "Dedicated On-Ground Management Team"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center space-x-3">
                       <span className="w-1.5 h-1.5 bg-gold rounded-full" />
                       <span className="font-medium">{item}</span>
                    </li>
                  ))}
               </ul>
               <div className="pt-6">
                  <Link href="/contact" className="bg-gold text-navy font-bold px-10 py-5 rounded-full hover:bg-white transition-all inline-block shadow-2xl">
                     Discuss Management
                  </Link>
               </div>
            </div>
            <div className="lg:w-1/2 relative aspect-video lg:aspect-square w-full rounded-[3rem] overflow-hidden shadow-2xl border-2 border-white/10">
                <Image src="https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1200&q=80" alt="Airbnb Management" fill className="object-cover" />
            </div>
         </div>
      </section>

      <Footer />
      <WhatsAppFloat />
    </main>
  );
};

export default AirbnbPage;

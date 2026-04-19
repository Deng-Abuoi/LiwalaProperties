'use client';

import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppFloat from '@/components/layout/WhatsAppFloat';
import PropertyCard from '@/components/property/PropertyCard';
import FilterBar from '@/components/property/FilterBar';
import { listings } from '@/data/listings';
import { motion } from 'framer-motion';

const ListingsPage = () => {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Header */}
      <div className="bg-navy pt-32 pb-40 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-gold font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">Our Portfolio</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6">
              Find Your Next <span className="text-gold italic">Elite Residence</span>
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              From high-yield off-plan investments to luxury Airbnb rentals, explore the most exclusive listings in Nairobi&apos;s prime neighborhoods.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Filter Intersection */}
      <div className="px-6 -mt-16">
        <FilterBar />
      </div>

      {/* Grid */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-2xl font-serif font-bold text-navy">
              Showing {listings.length} Properties
            </h2>
            <div className="flex items-center space-x-2 text-sm text-gray-400">
              <span className="font-medium">Sort by:</span>
              <select className="border-none bg-transparent font-bold text-navy cursor-pointer focus:ring-0">
                <option>Newest First</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {listings.map((property, index) => (
              <PropertyCard key={property.slug} property={property} priority={index < 6} />
            ))}
          </div>

          {/* Pagination Placeholder */}
          <div className="mt-20 flex justify-center">
            <button className="px-8 py-3 border border-navy/10 rounded-full text-navy font-bold hover:bg-navy hover:text-white transition-all">
              Load More Properties
            </button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-50 py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
           <h3 className="text-3xl font-serif font-bold text-navy mb-6">Can&apos;t find what you&apos;re looking for?</h3>
           <p className="text-gray-500 mb-8">Tell us your requirements and we&apos;ll source the perfect property for you through our extensive partner network.</p>
           <a 
            href="https://wa.me/254728972685?text=Hi%20Liwala%20Properties%2C%20I&apos;m%20looking%20for%20a%20specific%20property." 
            className="inline-block bg-gold text-navy font-bold px-10 py-4 rounded-full shadow-lg hover:bg-navy hover:text-white transition-all"
           >
              Request Custom Sourcing
           </a>
        </div>
      </section>

      <Footer />
      <WhatsAppFloat />
    </main>
  );
};

export default ListingsPage;

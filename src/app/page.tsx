import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppFloat from '@/components/layout/WhatsAppFloat';
import Hero from '@/components/home/Hero';
import Services from '@/components/home/Services';
import StatsBar from '@/components/home/StatsBar';
import FilterBar from '@/components/property/FilterBar';
import PropertyCard from '@/components/property/PropertyCard';
import { listings } from '@/data/listings';

export default function Home() {
  const featuredProperties = listings.filter(p => p.featured);

  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <Hero />

      {/* Filter Intersection */}
      <div className="px-6">
        <FilterBar />
      </div>

      {/* Featured Properties Section */}
      <section className="py-24 px-6 bg-gray-50/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <span className="text-gold font-bold uppercase tracking-widest text-xs">Premium Selection</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy mt-4 leading-tight">
                Featured Developments
              </h2>
            </div>
            <Link 
              href="/listings" 
              className="flex items-center space-x-2 text-navy font-bold group hover:text-gold transition-colors"
            >
              <span>Explore All Properties</span>
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((property, index) => (
              <PropertyCard key={property.slug} property={property} priority={index < 3} />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <StatsBar />

      {/* Services Section */}
      <Services />

      {/* Why Liwala - Context Section */}
      <section className="py-24 px-6 bg-navy text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--color-gold)_0%,_transparent_70%)] opacity-20" />
        </div>
        
        <div className="max-w-4xl mx-auto relative z-10">
          <span className="text-gold font-bold uppercase tracking-widest text-xs mb-6 block">Our Philosophy</span>
          <h2 className="text-4xl md:text-6xl font-serif font-bold mb-10 leading-tight text-white">
            Elevating the Standards of <br/>Kenya&apos;s Real Estate
          </h2>
          <p className="text-gray-400 text-lg md:text-xl leading-relaxed mb-12 italic">
            &ldquo;At Liwala Properties, we believe that luxury is not just a price point, but an experience. We are dedicated to providing our clients with unprecedented transparency and expert guidance at every stage of their investment journey.&rdquo;
          </p>
          <div className="flex flex-col items-center">
             <div className="w-16 h-px bg-gold mb-6" />
             <p className="font-serif text-xl font-bold italic text-white">Liwala properties Kenya</p>
             <p className="text-gray-500 uppercase tracking-widest text-[10px] mt-2 font-bold">Director & Founder</p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto bg-gray-50 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
          <div className="relative z-10">
             <h3 className="text-3xl font-serif font-bold text-navy mb-6">Need expert guidance?</h3>
             <p className="text-gray-500 mb-8 max-w-2xl mx-auto">
               Whether you&apos;re a first-time homebuyer or a seasoned investor looking for high-yield off-plan opportunities, our team is ready to assist you.
             </p>
             <div className="bg-white/50 backdrop-blur-md rounded-2xl p-4 inline-flex items-center space-x-4 border border-gold/20 shadow-xl mb-10">
                <p className="text-navy font-medium italic">&ldquo;Our mission is to ensure every transaction is handled with absolute integrity and market-leading research.&rdquo;</p>
             </div>
             <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link
                href="/contact"
                className="w-full sm:w-auto bg-navy text-white font-bold px-10 py-5 rounded-full hover:bg-navy/90 transition-all shadow-xl"
              >
                Book a Consultation
              </Link>
              <a
                href="https://wa.me/254728972685"
                className="w-full sm:w-auto bg-white border border-gray-200 text-navy font-bold px-10 py-5 rounded-full hover:bg-gray-50 transition-all flex items-center justify-center group"
              >
                <span>WhatsApp Us</span>
                <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppFloat />
    </main>
  );
}

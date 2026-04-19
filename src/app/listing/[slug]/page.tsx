'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams, notFound } from 'next/navigation';
import { MapPin, BedDouble, CheckCircle2, ChevronLeft, Share2, Heart, Smartphone } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppFloat from '@/components/layout/WhatsAppFloat';
import ConsultationForm from '@/components/property/ConsultationForm';
import { listings } from '@/data/listings';
import { formatPrice } from '@/lib/utils';
// No import needed

const ListingDetailPage = () => {
  const params = useParams();
  const slug = params.slug as string;
  const property = listings.find((p) => p.slug === slug);

  if (!property) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Gallery Section */}
      <section className="pt-24 px-6 max-w-[1440px] mx-auto">
        <div className="mb-8 flex items-center justify-between">
           <Link href="/listings" className="flex items-center text-navy font-bold hover:text-gold transition-colors text-sm group">
              <ChevronLeft size={20} className="mr-1 group-hover:-translate-x-1 transition-transform" />
              Back to Listings
           </Link>
           <div className="flex space-x-4">
              <button className="p-2 rounded-full hover:bg-gray-100 transition-colors text-navy"><Share2 size={20} /></button>
              <button className="p-2 rounded-full hover:bg-gray-100 transition-colors text-navy"><Heart size={20} /></button>
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 h-[500px] md:h-[650px]">
          <div className="lg:col-span-3 relative rounded-3xl overflow-hidden group">
            <Image
              src={property.imageUrl}
              alt={property.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              priority
            />
          </div>
          <div className="hidden lg:flex flex-col gap-4">
             <div className="relative flex-1 rounded-3xl overflow-hidden bg-gray-100">
               <Image src="https://images.unsplash.com/photo-1628592102751-ba83b0314276?auto=format&fit=crop&w=800&q=80" alt="Detail 1" fill className="object-cover" />
             </div>
             <div className="relative flex-1 rounded-3xl overflow-hidden bg-gray-100">
               <Image src="https://images.unsplash.com/photo-1600566753190-17f0bcd2a6c4?auto=format&fit=crop&w=800&q=80" alt="Detail 2" fill className="object-cover" />
             </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column: Details */}
          <div className="lg:col-span-2 space-y-12">
            <div>
              <div className="flex items-center text-gold font-bold uppercase tracking-widest text-xs mb-4">
                <MapPin size={14} className="mr-2" />
                {property.location}
              </div>
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-navy mb-6">{property.name}</h1>
              <div className="flex items-center space-x-8 py-6 border-y border-gray-100 mb-8">
                 <div className="flex flex-col">
                    <span className="text-[10px] uppercase font-bold text-gray-400 mb-1 tracking-widest">Pricing</span>
                    <span className="text-2xl font-bold">{property.priceFrom ? formatPrice(property.priceFrom) : property.pricePerNight ? `${formatPrice(property.pricePerNight)}/night` : 'Contact us'}</span>
                 </div>
                 <div className="flex flex-col">
                    <span className="text-[10px] uppercase font-bold text-gray-400 mb-1 tracking-widest">Availability</span>
                    <span className="text-navy font-bold uppercase text-xs px-2 py-1 bg-gray-50 rounded mt-1 border border-gray-100">
                      {property.type === 'off-plan' ? 'Selling Now' : 'Available'}
                    </span>
                 </div>
                 <div className="flex flex-col">
                    <span className="text-[10px] uppercase font-bold text-gray-400 mb-1 tracking-widest">Configuration</span>
                    <div className="flex items-center text-navy font-bold">
                       <BedDouble size={18} className="mr-2 text-gold" />
                       {property.bedrooms.join(', ')} Bedroom
                    </div>
                 </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-serif font-bold text-navy mb-6">Description</h3>
              <p className="text-gray-500 leading-relaxed text-lg lg:pr-20">
                {property.description}
                <br/><br/>
                Experience the pinnacle of Nairobi living. This property offers meticulously designed interiors, state-of-the-art finishes, and a strategic location that ensures both lifestyle quality and significant investment returns. Whether you are looking for a permanent home or a high-yielding Airbnb asset, this property meets the highest standards of luxury and functionality.
              </p>
            </div>

            <div className="bg-gray-50 rounded-[2rem] p-10">
              <h3 className="text-2xl font-serif font-bold text-navy mb-8">Amenities & Features</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {property.amenities.map((amenity, idx) => (
                  <div key={idx} className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-gold shadow-sm">
                       <CheckCircle2 size={18} />
                    </div>
                    <span className="font-medium text-navy">{amenity}</span>
                  </div>
                ))}
                <div className="flex items-center space-x-4">
                   <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-gold shadow-sm">
                      <CheckCircle2 size={18} />
                   </div>
                   <span className="font-medium text-navy">Backup Power Generator</span>
                </div>
                <div className="flex items-center space-x-4">
                   <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-gold shadow-sm">
                      <CheckCircle2 size={18} />
                   </div>
                   <span className="font-medium text-navy">UN Approved Security</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="relative">
            <div className="sticky top-32">
              <ConsultationForm propertyName={property.name} />
              
              <div className="mt-8 bg-navy p-8 rounded-3xl text-white">
                 <h4 className="text-lg font-serif font-bold mb-4">Direct Investment Line</h4>
                 <p className="text-gray-400 text-sm mb-6">Need immediate assistance? Speak directly with our lead investment consultant.</p>
                 <a href="tel:+254728972685" className="flex items-center space-x-4 group">
                    <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-navy transition-all">
                       <Smartphone size={24} />
                    </div>
                    <div>
                        <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Call Now</p>
                        <p className="text-xl font-bold">+254 728 972 685</p>
                    </div>
                 </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppFloat />
    </main>
  );
};

export default ListingDetailPage;

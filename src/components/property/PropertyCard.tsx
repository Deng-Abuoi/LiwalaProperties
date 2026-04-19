'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, BedDouble, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Listing } from '@/data/listings';
import { cn, formatPrice } from '@/lib/utils';

interface PropertyCardProps {
  property: Listing;
  priority?: boolean;
}

const PropertyCard = ({ property, priority = false }: PropertyCardProps) => {
  const typeLabels = {
    'off-plan': 'Off-Plan',
    'buy': 'For Sale',
    'rent': 'For Rent',
    'airbnb': 'Airbnb'
  };

  const typeColors = {
    'off-plan': 'bg-gold text-navy',
    'buy': 'bg-navy text-white',
    'rent': 'bg-charcoal text-white',
    'airbnb': 'bg-pink-600 text-white'
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 flex flex-col h-full"
    >
      {/* Image Section */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={property.imageUrl}
          alt={property.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority={priority}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          <span className={cn(
            "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg",
            typeColors[property.type]
          )}>
            {typeLabels[property.type]}
          </span>
          {property.featured && (
            <span className="bg-white/90 backdrop-blur-sm text-navy px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg">
              Featured
            </span>
          )}
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6 flex flex-col flex-grow">
        <div className="mb-4">
          <div className="flex items-center text-gray-400 text-xs mb-2">
            <MapPin size={12} className="mr-1 text-gold" />
            {property.location}
          </div>
          <h3 className="text-xl font-serif font-bold text-navy group-hover:text-gold transition-colors line-clamp-1">
            {property.name}
          </h3>
        </div>

        <div className="flex items-center space-x-4 mb-6 text-sm text-gray-500">
          <div className="flex items-center">
            <BedDouble size={16} className="mr-2 text-navy/40" />
            <span>{property.bedrooms.join(', ')} Beds</span>
          </div>
        </div>

        <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-50">
          <div>
            <p className="text-[10px] uppercase tracking-tighter text-gray-400 font-bold mb-0.5">
              {property.type === 'airbnb' ? 'Per Night' : 'Starting From'}
            </p>
            <p className="text-lg font-bold text-navy">
              {property.pricePerNight 
                ? formatPrice(property.pricePerNight) 
                : property.priceFrom 
                  ? formatPrice(property.priceFrom) 
                  : 'Contact for Price'}
            </p>
          </div>
          <Link
            href={`/listing/${property.slug}`}
            className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-navy group-hover:bg-gold group-hover:text-white transition-all duration-300"
          >
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default PropertyCard;

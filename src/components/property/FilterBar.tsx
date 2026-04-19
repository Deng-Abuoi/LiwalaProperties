'use client';

import React from 'react';
import { Search, MapPin, ChevronDown, Filter } from 'lucide-react';

const FilterBar = () => {
  return (
    <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 -mt-20 relative z-30 border border-gray-100 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Search */}
        <div className="space-y-2">
          <label className="text-[10px] uppercase font-bold tracking-widest text-gray-400 ml-1">Search Property</label>
          <div className="relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gold" />
            <input 
              type="text" 
              placeholder="e.g. The Saruni" 
              className="w-full bg-gray-50 border-none rounded-xl py-4 pl-12 pr-4 text-navy placeholder:text-gray-300 focus:ring-2 focus:ring-gold transition-all"
            />
          </div>
        </div>

        {/* Location */}
        <div className="space-y-2">
          <label className="text-[10px] uppercase font-bold tracking-widest text-gray-400 ml-1">Location</label>
          <div className="relative">
            <MapPin size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gold" />
            <select className="w-full bg-gray-50 border-none rounded-xl py-4 pl-12 pr-4 text-navy appearance-none focus:ring-2 focus:ring-gold transition-all cursor-pointer">
              <option>All Nairobi</option>
              <option>Westlands</option>
              <option>Kilimani</option>
              <option>Kileleshwa</option>
              <option>Riverside</option>
            </select>
            <ChevronDown size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* Category */}
        <div className="space-y-2">
          <label className="text-[10px] uppercase font-bold tracking-widest text-gray-400 ml-1">Category</label>
          <div className="relative">
            <Filter size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gold" />
            <select className="w-full bg-gray-50 border-none rounded-xl py-4 pl-12 pr-4 text-navy appearance-none focus:ring-2 focus:ring-gold transition-all cursor-pointer">
              <option>All Types</option>
              <option>Off-Plan</option>
              <option>Residential Sales</option>
              <option>Airbnb & Rentals</option>
            </select>
            <ChevronDown size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* Search Button */}
        <div className="flex items-end">
          <button className="w-full bg-navy hover:bg-navy/90 text-white font-bold py-4 rounded-xl transition-all shadow-lg hover:scale-[1.02] active:scale-[0.98]">
            Search Properties
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;

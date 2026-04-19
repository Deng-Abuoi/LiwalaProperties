import React from 'react';

const Loading = () => {
  return (
    <div className="fixed inset-0 bg-white z-[100] flex flex-col items-center justify-center">
      <div className="relative">
         <div className="w-20 h-20 border-4 border-gray-100 border-t-gold rounded-full animate-spin" />
         <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xl font-serif font-bold text-navy">L</span>
         </div>
      </div>
      <p className="mt-6 text-[10px] uppercase tracking-[0.3em] font-bold text-gray-400 animate-pulse">
        Elevating Your Standards
      </p>
    </div>
  );
};

export default Loading;

import React from 'react';

const StatsBar = () => {
  const stats = [
    { label: 'Units Sold', value: '500+' },
    { label: 'Developments', value: '10+' },
    { label: 'Years Experience', value: '5+' },
    { label: 'Total Value', value: 'KES 2B+' },
  ];

  return (
    <div className="bg-navy py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, index) => (
          <div key={index} className="text-center space-y-2 border-r last:border-r-0 border-white/10 px-4">
            <p className="text-3xl md:text-4xl font-serif font-bold text-gold">
              {stat.value}
            </p>
            <p className="text-xs md:text-sm uppercase tracking-widest text-gray-400 font-medium">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatsBar;

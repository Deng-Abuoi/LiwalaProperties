import React from 'react';
import { Home, TrendingUp, Building2, Key, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

const Services = () => {
  const services = [
    {
      title: 'Buy',
      description: 'Hand-picked residential properties for those looking for a forever home or a ready-to-let asset.',
      icon: Home,
      link: '/listings?type=buy',
    },
    {
      title: 'Invest',
      description: 'Strategic off-plan opportunities with high capital appreciation in Nairobi\'s emerging hotspots.',
      icon: TrendingUp,
      link: '/listings?type=off-plan',
    },
    {
      title: 'Develop',
      description: 'Partner with us on ground-breaking architectural projects that redefine the Nairobi skyline.',
      icon: Building2,
      link: '/contact',
    },
    {
      title: 'Airbnb Management',
      description: 'End-to-end management of short-let units. Maximise your rental income without the hassle.',
      icon: Key,
      link: '/airbnb',
    },
  ];

  return (
    <section className="py-24 px-6 bg-white overflow-hidden" id="services">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-gold font-bold uppercase tracking-widest text-xs">What We Do</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy mt-4 leading-tight">
              Comprehensive Real Estate <br/>Solutions Under One Roof
            </h2>
          </div>
          <p className="text-gray-500 max-w-sm">
            Liwala Properties Kenya bridges the gap between ambitious investment goals and tangible real estate success.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Link 
              key={index} 
              href={service.link}
              className="group p-10 bg-gray-50 rounded-3xl hover:bg-navy transition-all duration-500 flex flex-col items-start space-y-6 border border-gray-100"
            >
              <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center text-gold shadow-sm group-hover:bg-gold group-hover:text-navy transition-colors duration-500">
                <service.icon size={32} />
              </div>
              <div>
                <h3 className="text-2xl font-serif font-bold text-navy group-hover:text-white mb-4 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-500 group-hover:text-gray-400 text-sm leading-relaxed transition-colors">
                  {service.description}
                </p>
              </div>
              <div className="mt-auto pt-6 flex items-center text-gold font-bold text-sm tracking-widest uppercase opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-500">
                <span>Learn More</span>
                <ArrowUpRight size={16} className="ml-2" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

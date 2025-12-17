import React from 'react';
import { SectionHeader } from './SectionHeader';
import { POPULAR_DESTINATIONS } from '../constants';

export const Destinations: React.FC = () => {
  return (
    <section id="destinations" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title="Top Destinations" subtitle="Where to Next?" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {POPULAR_DESTINATIONS.map((dest) => (
            <div key={dest.id} className="relative group rounded-2xl overflow-hidden h-96 cursor-pointer">
              <img 
                src={dest.image} 
                alt={dest.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 transition-opacity"></div>
              
              <div className="absolute bottom-0 left-0 p-6 w-full transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-orange-400 font-medium text-sm mb-1 uppercase tracking-wider">{dest.country}</p>
                <h3 className="text-2xl font-bold text-white">{dest.name}</h3>
                <div className="h-0 group-hover:h-auto overflow-hidden transition-all duration-300 opacity-0 group-hover:opacity-100 mt-2">
                  <p className="text-gray-300 text-sm">Discover the magic of {dest.name} with our exclusive guided tours.</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

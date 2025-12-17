import React from 'react';
import { SectionHeader } from './SectionHeader';
import { POPULAR_PACKAGES } from '../constants';
import { Star, Clock, MapPin } from 'lucide-react';
import { Button } from './Button';

export const Packages: React.FC = () => {
  return (
    <section id="packages" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title="Popular Packages" subtitle="Curated Experiences" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {POPULAR_PACKAGES.map((pkg) => (
            <div key={pkg.id} className="bg-white rounded-2xl overflow-hidden shadow-lg group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={pkg.image} 
                  alt={pkg.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  <span className="text-sm font-bold text-gray-800">{pkg.rating}</span>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center gap-2 text-teal-600 text-sm font-medium mb-2">
                  <MapPin className="w-4 h-4" />
                  {pkg.location}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{pkg.title}</h3>
                
                <div className="flex items-center justify-between text-gray-500 text-sm mb-6 border-b border-gray-100 pb-4">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {pkg.days} Days
                  </div>
                  <div>
                    From <span className="text-lg font-bold text-orange-500">${pkg.price}</span>
                  </div>
                </div>
                
                <Button variant="outline" className="w-full !border-teal-600 !text-teal-600 hover:!bg-teal-600 hover:!text-white">
                  View Details
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { Button } from './Button';
import { ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1493246507139-91e8fad9978e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80")',
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-orange-900/60 via-transparent to-transparent"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-16">
        <span className="inline-block py-1 px-3 rounded-full bg-orange-500/20 border border-orange-400 text-orange-300 text-sm font-bold tracking-wider mb-6 backdrop-blur-sm animate-fade-in-up">
          TOGETHER WE JOURNEY
        </span>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight drop-shadow-lg">
          Discover the Untold <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-300">
            Stories of Nature
          </span>
        </h1>
        <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto font-light">
          From the golden sands of Dubai to the wild plains of the Maasai Mara. 
          Experience luxury, adventure, and culture with Tuwai Adventures.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button variant="secondary" className="flex items-center gap-2 group text-lg px-8 py-4" onClick={() => document.getElementById('offers')?.scrollIntoView({ behavior: 'smooth'})}>
            View Special Offers
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button variant="outline" className="text-lg px-8 py-4" onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth'})}>
            Plan My Trip
          </Button>
        </div>
      </div>
    </div>
  );
};
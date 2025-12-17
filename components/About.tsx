import React from 'react';
import { SectionHeader } from './SectionHeader';
import { ShieldCheck, Heart, Globe } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-teal-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1547471080-752818521089?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" 
              alt="Travelers in jeep" 
              className="rounded-3xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl max-w-xs hidden md:block">
              <div className="flex items-center gap-4">
                <div className="text-4xl font-bold text-orange-500">10+</div>
                <div className="text-sm font-medium text-gray-600">Years of Experience in African Tourism</div>
              </div>
            </div>
          </div>
          
          <div>
            <SectionHeader title="Why Choose Tuwai?" subtitle="About Us" />
            <p className="text-gray-600 leading-relaxed mb-8">
              Tuwai Adventures was born from a passion for the untamed beauty of Africa and the mystical allure of the Middle East. Based in Nairobi, we bridge the gap between luxury comfort and raw adventure.
            </p>
            
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="bg-white p-3 rounded-xl shadow-sm h-fit">
                  <ShieldCheck className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Safety First</h4>
                  <p className="text-sm text-gray-500">We partner with certified guides and vetted accommodations to ensure your peace of mind.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-white p-3 rounded-xl shadow-sm h-fit">
                  <Heart className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Curated Experiences</h4>
                  <p className="text-sm text-gray-500">Every itinerary is hand-crafted or AI-optimized to match your specific interests.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-white p-3 rounded-xl shadow-sm h-fit">
                  <Globe className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Sustainable Travel</h4>
                  <p className="text-sm text-gray-500">We support local communities and conservation efforts in every destination we serve.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

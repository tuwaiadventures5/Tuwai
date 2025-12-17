import React from 'react';
import { PawPrint, Facebook, Twitter, Instagram, Phone, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-gray-800 pb-12">
          
          <div className="space-y-6">
            <div className="flex flex-col items-center md:items-start space-y-2">
              <PawPrint className="w-12 h-12 text-[#D97706]" fill="currentColor" fillOpacity={0.6} />
              <div className="flex flex-col items-center md:items-start">
                <span className="text-2xl font-serif font-black uppercase tracking-wide text-[#D97706]">
                  Tuwai Adventures
                </span>
                <span className="text-sm font-medium tracking-wide text-[#D97706]/80">Together We Journey</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed text-center md:text-left">
              Your premier gateway to the hidden gems of Africa and the Middle East. Experience authentic cultures, breathtaking landscapes, and luxury comfort.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Contact Us</h4>
             <ul className="space-y-4 text-gray-400 text-sm">
              <li className="flex items-start gap-3">
                 <Phone className="w-5 h-5 text-[#D97706] shrink-0" />
                 <span>0116560690 <br/> 0704825616</span>
              </li>
              <li className="flex items-center gap-3">
                 <Mail className="w-5 h-5 text-[#D97706] shrink-0" />
                 <a href="mailto:info@tuwaiadventures.com" className="hover:text-white">info@tuwaiadventures.com</a>
              </li>
              <li className="text-xs text-gray-500 pt-2">
                www.tuwaiadventures.com
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Destinations</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li>Masai Mara</li>
              <li>Dubai & Abu Dhabi</li>
              <li>Lake Elementaita</li>
              <li>Samburu & Tsavo</li>
              <li>Amboseli</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Newsletter</h4>
            <p className="text-gray-400 text-sm mb-4">Subscribe for latest travel offers.</p>
            <form action="https://formspree.io/f/manrrpvv" method="POST" className="flex">
              <input 
                type="email" 
                name="email"
                required
                placeholder="Email address" 
                className="bg-gray-800 text-white px-4 py-2 rounded-l-lg focus:outline-none focus:ring-1 focus:ring-teal-500 w-full text-sm"
              />
              <input type="hidden" name="subject" value="Newsletter Subscription" />
              <button type="submit" className="bg-orange-500 px-4 py-2 rounded-r-lg hover:bg-orange-600 transition-colors">
                OK
              </button>
            </form>
            <div className="flex gap-4 mt-6">
              <a href="#" className="text-gray-400 hover:text-white transition-colors bg-gray-800 p-2 rounded-full"><Facebook className="w-5 h-5"/></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors bg-gray-800 p-2 rounded-full"><Twitter className="w-5 h-5"/></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors bg-gray-800 p-2 rounded-full"><Instagram className="w-5 h-5"/></a>
            </div>
          </div>
        </div>

        <div className="pt-8 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Tuwai Adventures. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
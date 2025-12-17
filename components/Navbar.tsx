import React, { useState, useEffect } from 'react';
import { Menu, X, PawPrint } from 'lucide-react';
import { Button } from './Button';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Special Offers', href: '#offers' },
    { name: 'Destinations', href: '#destinations' },
    { name: 'Packages', href: '#packages' },
    { name: 'Plan Trip', href: '#booking' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-lg py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-3">
            <PawPrint 
              className={`w-10 h-10 ${isScrolled ? 'text-[#D97706]' : 'text-[#f59e0b] drop-shadow-md'}`} 
              fill="currentColor" 
              fillOpacity={0.6}
            />
            <div className="flex flex-col">
              <span className={`text-xl md:text-2xl font-serif font-black tracking-wide uppercase leading-none ${isScrolled ? 'text-[#D97706]' : 'text-white drop-shadow-md'}`}>
                Tuwai Adventures
              </span>
              <span className={`text-sm font-medium tracking-wide ${isScrolled ? 'text-[#D97706]/80' : 'text-orange-100 drop-shadow-md'}`}>
                Together We Journey
              </span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`font-medium transition-colors hover:text-[#D97706] ${isScrolled ? 'text-gray-700' : 'text-white drop-shadow-md'}`}
              >
                {link.name}
              </a>
            ))}
            <Button variant="secondary" className="!py-2 !px-4 text-sm shadow-none" onClick={() => document.getElementById('contact')?.scrollIntoView()}>
              Contact Us
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={isScrolled ? 'text-gray-900' : 'text-white'}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white shadow-xl absolute w-full left-0 top-full border-t border-gray-100">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-[#D97706] hover:bg-orange-50 rounded-md"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4">
               <Button fullWidth variant="primary" onClick={() => { setIsMobileMenuOpen(false); document.getElementById('contact')?.scrollIntoView(); }}>Contact Us</Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
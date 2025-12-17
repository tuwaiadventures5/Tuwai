import React from 'react';

interface SectionHeaderProps {
  title: string;
  subtitle: string;
  light?: boolean;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ title, subtitle, light = false }) => {
  return (
    <div className="text-center mb-12">
      <h3 className={`text-lg uppercase tracking-widest font-bold mb-2 ${light ? 'text-orange-300' : 'text-orange-500'}`}>
        {subtitle}
      </h3>
      <h2 className={`text-3xl md:text-4xl font-bold ${light ? 'text-white' : 'text-gray-900'}`}>
        {title}
      </h2>
      <div className={`w-24 h-1 mx-auto mt-4 rounded ${light ? 'bg-white' : 'bg-teal-600'}`}></div>
    </div>
  );
};

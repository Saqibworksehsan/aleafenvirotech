import React from 'react';
import type { Stat } from '../types';

interface StatsBannerProps {
  stats: Stat[];
}

const StatsBanner: React.FC<StatsBannerProps> = ({ stats }) => {
  return (
    <section className="py-20 bg-[#0B703D]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center group hover:transform hover:scale-105 transition-all duration-300"
            >
              <div className="text-5xl lg:text-6xl font-bold text-[#D9FFEB] mb-2 font-['Space_Grotesk'] group-hover:text-[#FF7A00] transition-colors duration-300">
                {stat.value}
              </div>
              <div className="text-white/90 text-lg font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsBanner;
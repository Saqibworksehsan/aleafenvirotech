import React from 'react';
import type { Feature } from '../types';

interface FeaturesGridProps {
  title: string;
  features: Feature[];
}

const FeaturesGrid: React.FC<FeaturesGridProps> = ({ title, features }) => {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <h2 className="text-4xl lg:text-5xl font-bold text-center text-gray-900 mb-16 font-['Space_Grotesk']">
          {title}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 bg-gray-50 rounded-xl hover:bg-[#D9FFEB] transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3 font-['Space_Grotesk']">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;
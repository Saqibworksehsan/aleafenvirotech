import React from 'react';

interface HowItWorksProps {
  title: string;
  steps: string[];
}

const HowItWorks: React.FC<HowItWorksProps> = ({ title, steps }) => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <h2 className="text-4xl lg:text-5xl font-bold text-center text-gray-900 mb-16 font-['Space_Grotesk']">
          {title}
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Process Steps */}
          <div className="space-y-8">
            {steps.map((step, index) => (
              <div key={index} className="flex items-start gap-6">
                <div className="flex-shrink-0 w-12 h-12 bg-[#0B703D] text-white rounded-full flex items-center justify-center font-bold text-lg">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <p className="text-lg text-gray-700 leading-relaxed">
                    {step}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Visual Representation */}
          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-[#0B703D] to-[#D9FFEB] rounded-3xl p-12 flex items-center justify-center">
              <div className="text-center text-white">
                <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center mb-6 mx-auto backdrop-blur-sm">
                  <div className="w-16 h-16 bg-[#FF7A00] rounded-full animate-pulse"></div>
                </div>
                <h3 className="text-2xl font-semibold font-['Space_Grotesk']">
                  Bio-Culture Process
                </h3>
                <p className="text-white/80 mt-2">
                  Continuous optimization
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
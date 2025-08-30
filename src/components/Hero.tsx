import React from 'react';
import { Play, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=1920&q=80)'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center lg:text-left">
        <div className="lg:max-w-3xl">
          <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight font-['Space_Grotesk']">
            Advanced Microbial Technology for{' '}
            <span className="text-[#D9FFEB]">Industrial Waste Management</span>
          </h1>
          
          <p className="text-xl lg:text-2xl text-gray-200 mb-8 leading-relaxed max-w-2xl">
            Engineered for efficiency, compliance & sustainability. Convert waste into value while cutting COD/BOD and eliminating odors.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Link 
              to="/products"
              className="bg-[#0B703D] hover:bg-[#0B703D]/90 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl flex items-center justify-center gap-3"
            >
              <FileText size={24} />
              Get Technical Brief
            </Link>
            
            <button className="bg-[#FF7A00] hover:bg-[#FF7A00]/90 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl flex items-center justify-center gap-3">
              <Play size={24} />
              Watch 60-sec Demo
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
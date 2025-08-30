import React from 'react';
import { ArrowLeft, Download, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import Applications from '../components/Applications';

const Products: React.FC = () => {
  const applications = [
    { industry: "Pulp & Paper", image: "https://images.pexels.com/photos/1841841/pexels-photo-1841841.jpeg" },
    { industry: "Distilleries & Breweries", image: "https://images.pexels.com/photos/5864245/pexels-photo-5864245.jpeg" },
    { industry: "Textile & Dyeing", image: "https://images.pexels.com/photos/6169668/pexels-photo-6169668.jpeg" },
    { industry: "Dairy & Food Processing", image: "https://images.pexels.com/photos/1435904/pexels-photo-1435904.jpeg" }
  ];

  const productSpecs = [
    { label: "COD Reduction", value: "85-95%" },
    { label: "BOD Reduction", value: "90-98%" },
    { label: "Odor Elimination", value: "99%" },
    { label: "Sludge Reduction", value: "60-80%" },
    { label: "pH Range", value: "6.5 - 8.5" },
    { label: "Temperature Range", value: "25-45°C" },
    { label: "Retention Time", value: "12-24 hours" },
    { label: "MLSS Concentration", value: "3000-8000 mg/L" }
  ];

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="py-16 bg-gradient-to-r from-[#0B703D] to-[#0B703D]/80">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-8 transition-colors duration-300"
          >
            <ArrowLeft size={20} />
            Back to Home
          </Link>
          
          <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6 font-['Space_Grotesk']">
            ALEAF Bio-Culture
          </h1>
          <p className="text-xl text-white/90 max-w-3xl leading-relaxed">
            Our flagship microbial technology transforms industrial waste streams into valuable resources while ensuring regulatory compliance and environmental sustainability.
          </p>
        </div>
      </section>

      {/* Product Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-8 font-['Space_Grotesk']">
                Revolutionary Bio-Treatment Technology
              </h2>
              <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                <p>
                  ALEAF Bio-Culture represents a breakthrough in industrial wastewater treatment, utilizing genetically optimized microbial consortia to achieve unprecedented efficiency in organic waste decomposition.
                </p>
                <p>
                  Our proprietary blend of aerobic and anaerobic microorganisms works synergistically to break down complex organic compounds, reduce COD/BOD levels, and eliminate odor-causing compounds.
                </p>
                <p>
                  The technology integrates seamlessly with existing ETP/STP infrastructure, requiring minimal CAPEX while delivering maximum environmental and economic benefits.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <button className="bg-[#0B703D] hover:bg-[#0B703D]/90 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3">
                  <Download size={20} />
                  Download Technical Datasheet
                </button>
                <button className="bg-[#FF7A00] hover:bg-[#FF7A00]/90 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3">
                  <Play size={20} />
                  Watch Process Demo
                </button>
              </div>
            </div>

            <div className="bg-gray-50 p-8 rounded-xl">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6 font-['Space_Grotesk']">
                Technical Specifications
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {productSpecs.map((spec, index) => (
                  <div key={index} className="border-b border-gray-200 pb-3">
                    <div className="text-sm text-gray-600 font-medium">{spec.label}</div>
                    <div className="text-lg font-semibold text-[#0B703D]">{spec.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Applications */}
      <Applications title="Industrial Applications" cards={applications} />

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16 font-['Space_Grotesk']">
            Key Benefits
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 bg-[#D9FFEB] rounded-full flex items-center justify-center mb-6">
                <span className="text-2xl">💰</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 font-['Space_Grotesk']">
                Cost Effective
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Reduce operational costs by up to 60% compared to chemical treatment methods while achieving superior results.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 bg-[#D9FFEB] rounded-full flex items-center justify-center mb-6">
                <span className="text-2xl">🔬</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 font-['Space_Grotesk']">
                Scientifically Proven
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Backed by extensive R&D and field testing across 200+ installations with consistent performance data.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 bg-[#D9FFEB] rounded-full flex items-center justify-center mb-6">
                <span className="text-2xl">⚙️</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 font-['Space_Grotesk']">
                Easy Integration
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Seamlessly integrates with existing infrastructure without major modifications or downtime.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;
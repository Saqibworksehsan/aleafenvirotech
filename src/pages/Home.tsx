import React from 'react';
import Hero from '../components/Hero';
import FeaturesGrid from '../components/FeaturesGrid';
import HowItWorks from '../components/HowItWorks';
import StatsBanner from '../components/StatsBanner';
import Testimonials from '../components/Testimonials';

const Home: React.FC = () => {
  const features = [
    { icon: "⚡", title: "Accelerated Organic Decomposition", desc: "Rapid MLSS growth boosts throughput." },
    { icon: "📉", title: "Lower COD / BOD Levels", desc: "Consistently achieve <30 mg/L discharge norms." },
    { icon: "🌿", title: "Odor Elimination", desc: "Neutralizes hydrogen sulfide & mercaptans." },
    { icon: "♻️", title: "Circular Economy Ready", desc: "Convert sludge to biogas & bio-fertilizer." }
  ];

  const processSteps = [
    "Genetically optimized consortia seeded into existing ETP/STP.",
    "Rapid biomass colonization accelerates hydrolysis & acidogenesis.",
    "COD/BOD stripped out; foul gases metabolized into CO₂ + water.",
    "Stabilized biosolids harvested for valorization (biogas/compost)."
  ];

  const stats = [
    { value: "45%", label: "Average COD reduction in 7 days" },
    { value: "60%", label: "OPEX savings vs. chemical treatment" },
    { value: "99%", label: "Odor removal efficiency" },
    { value: "200+", label: "Installations across India & SEA" }
  ];

  const testimonials = [
    { text: "We achieved zero-liquid discharge 3 months ahead of schedule.", author: "— Plant Head, South India Distillery" },
    { text: "ROI payback in 8 months with no CAPEX on new hardware.", author: "— EHS Manager, Textile Park" }
  ];

  return (
    <>
      <Hero />
      <FeaturesGrid title="ALEAF Bio-Culture at a Glance" features={features} />
      <HowItWorks title="How It Works" steps={processSteps} />
      <StatsBanner stats={stats} />
      <Testimonials title="Trusted by Sustainability Leaders" quotes={testimonials} />
    </>
  );
};

export default Home;
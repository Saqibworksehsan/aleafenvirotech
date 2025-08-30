import React from 'react';
import { Quote } from 'lucide-react';
import type { Testimonial } from '../types';

interface TestimonialsProps {
  title: string;
  quotes: Testimonial[];
}

const Testimonials: React.FC<TestimonialsProps> = ({ title, quotes }) => {
  return (
    <section id="testimonials" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <h2 className="text-4xl lg:text-5xl font-bold text-center text-gray-900 mb-16 font-['Space_Grotesk']">
          {title}
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {quotes.map((quote, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <Quote className="text-[#0B703D] mb-6" size={48} />
              <blockquote className="text-xl text-gray-700 mb-6 leading-relaxed italic">
                "{quote.text}"
              </blockquote>
              <cite className="text-[#FF7A00] font-semibold not-italic">
                {quote.author}
              </cite>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
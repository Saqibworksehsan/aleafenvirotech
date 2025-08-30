import React from 'react';
import type { FooterLink } from '../types';

interface FooterProps {
  links: FooterLink[];
  copyright: string;
}

const Footer: React.FC<FooterProps> = ({ links, copyright }) => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {/* Logo and Company Info */}
          <div>
            <h3 className="text-2xl font-bold font-['Space_Grotesk'] text-[#D9FFEB] mb-4">
              ALEAF EnviroTech
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Engineering sustainable solutions for industrial waste management and environmental preservation.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:text-center">
            <h4 className="text-lg font-semibold mb-4 font-['Space_Grotesk']">
              Resources
            </h4>
            <div className="space-y-2">
              {links.map((link, index) => (
                <div key={index}>
                  <a
                    href={link.url}
                    className="text-gray-400 hover:text-[#FF7A00] transition-colors duration-300 inline-block"
                  >
                    {link.label}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Contact CTA */}
          <div className="lg:text-right">
            <h4 className="text-lg font-semibold mb-4 font-['Space_Grotesk']">
              Ready to Transform Your Waste?
            </h4>
            <a
              href="#contact"
              className="inline-block bg-[#0B703D] hover:bg-[#0B703D]/90 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
            >
              Start Your Project
            </a>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            {copyright}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
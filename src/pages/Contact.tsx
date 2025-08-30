import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import ContactForm from '../components/ContactForm';

const Contact: React.FC = () => {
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
            Get in Touch
          </h1>
          <p className="text-xl text-white/90 max-w-3xl leading-relaxed">
            Ready to transform your industrial waste management? Our engineering team will design a custom solution based on your specific effluent characteristics and operational requirements.
          </p>
        </div>
      </section>

      {/* Contact Form */}
      <ContactForm 
        title="Get in touch"
        formFields={["Name", "Company", "Email", "Site Effluent Data (COD/BOD)", "Message"]}
        email="aleafenvirotech@gmail.com"
        phone="+91-9876543210"
        address="Chennai, Tamil Nadu, India"
      />

      {/* Additional Contact Information */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="text-center">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4 font-['Space_Grotesk']">
                Technical Support
              </h3>
              <p className="text-gray-600 mb-4">
                Get expert guidance on implementation and optimization
              </p>
              <a 
                href="mailto:support@aleafenvirotech.com" 
                className="text-[#FF7A00] hover:underline font-medium"
              >
                support@aleafenvirotech.com
              </a>
            </div>

            <div className="text-center">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4 font-['Space_Grotesk']">
                Sales Inquiries
              </h3>
              <p className="text-gray-600 mb-4">
                Discuss your project requirements and get a custom quote
              </p>
              <a 
                href="tel:+91-9876543210" 
                className="text-[#FF7A00] hover:underline font-medium"
              >
                +91-9876543210
              </a>
            </div>

            <div className="text-center">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4 font-['Space_Grotesk']">
                Partnership Opportunities
              </h3>
              <p className="text-gray-600 mb-4">
                Explore distribution and technology licensing opportunities
              </p>
              <a 
                href="mailto:partnerships@aleafenvirotech.com" 
                className="text-[#FF7A00] hover:underline font-medium"
              >
                partnerships@aleafenvirotech.com
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
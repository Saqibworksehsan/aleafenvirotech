import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

interface ContactFormProps {
  title: string;
  formFields: string[];
  email: string;
  phone: string;
  address: string;
}

const ContactForm: React.FC<ContactFormProps> = ({ title, email, phone, address }) => {
 



  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <h2 className="text-4xl lg:text-5xl font-bold text-center text-gray-900 mb-16 font-['Space_Grotesk']">
          {title}
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          

          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Ready to optimize your industrial waste treatment? Our engineers will design a custom solution based on your specific effluent characteristics.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#D9FFEB] rounded-full flex items-center justify-center">
                  <Mail className="text-[#0B703D]" size={24} />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Email</p>
                  <a href={`mailto:${email}`} className="text-[#FF7A00] hover:underline">
                    {email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#D9FFEB] rounded-full flex items-center justify-center">
                  <Phone className="text-[#0B703D]" size={24} />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Phone</p>
                  <a href={`tel:${phone}`} className="text-[#FF7A00] hover:underline">
                    {phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#D9FFEB] rounded-full flex items-center justify-center">
                  <MapPin className="text-[#0B703D]" size={24} />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Address</p>
                  <p className="text-gray-600">{address}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
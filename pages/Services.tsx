import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES } from '../constants';
import { CheckCircle2 } from 'lucide-react';

const Services: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">One-Stop Travel Service</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We handle the logistics so you can focus on the experience. From visa applications to finding the perfect local guide.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-400 mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {SERVICES.map((service, index) => (
            <div 
              key={index} 
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 group"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-2xl flex items-center justify-center mb-6 shadow-md transform group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Why Choose Us / Features */}
        <div className="bg-white rounded-3xl overflow-hidden shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-12 flex flex-col justify-center">
              <h3 className="text-3xl font-bold text-gray-900 mb-6">Why Choose TravelChina?</h3>
              <div className="space-y-4">
                {[
                  "Native English support team available 24/7",
                  "Direct partnerships with local hotels and guides",
                  "Transparent pricing with no hidden fees",
                  "Emergency assistance throughout your trip"
                ].map((feature, i) => (
                  <div key={i} className="flex items-center space-x-3">
                    <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700 text-lg">{feature}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Link to="/contact" className="text-blue-600 font-semibold hover:text-blue-800 flex items-center">
                  Contact an expert today &rarr;
                </Link>
              </div>
            </div>
            <div className="relative h-64 lg:h-auto">
              <img 
                src="https://picsum.photos/id/101/1000/1000" 
                alt="Happy Travelers" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-blue-900/20 mix-blend-multiply"></div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Services;
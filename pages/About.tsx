import React from 'react';
import { Globe, Users, Heart } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      
      {/* Hero Banner */}
      <div className="bg-blue-900 py-24 relative overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://picsum.photos/id/1016/1920/600" alt="Mountains" className="w-full h-full object-cover opacity-20" />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Bridging Cultures, Creating Memories</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            We are a collective of travelers, locals, and expats dedicated to showing you the real China.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        
        {/* Story Section */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-6">
            TravelChina was founded by a diverse group of Chinese travel bloggers and long-term expatriates. 
            We realized that while China is a fascinating destination, the language barrier and digital ecosystem (Apps, Payments) can be daunting for foreigners.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed">
            Combining native knowledge with the perspective of overseas residents, we created a service that bridges the gap. 
            We don't just book tickets; we provide the cultural context and practical tips that turn a good trip into an unforgettable journey.
          </p>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-24">
          <div className="text-center p-6 bg-gray-50 rounded-xl">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-2">Local Experts</h3>
            <p className="text-gray-600">
              Our team includes top Chinese travel influencers who have explored every province, from Xinjiang's deserts to Hainan's beaches.
            </p>
          </div>
          <div className="text-center p-6 bg-gray-50 rounded-xl">
            <div className="w-16 h-16 bg-cyan-100 text-cyan-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Globe className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-2">Global Perspective</h3>
            <p className="text-gray-600">
              With consultants who have lived abroad for years, we understand exactly what international travelers need to feel comfortable.
            </p>
          </div>
          <div className="text-center p-6 bg-gray-50 rounded-xl">
            <div className="w-16 h-16 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-2">Passion for Service</h3>
            <p className="text-gray-600">
              We love our country and want you to love it too. Hospitality isn't just a business for us; it's our culture.
            </p>
          </div>
        </div>

        {/* Team Gallery (Abstract) */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">Meet the Team behind the Scenes</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
             {[1, 2, 3, 4].map((i) => (
               <div key={i} className="group relative overflow-hidden rounded-2xl">
                 <img 
                   src={`https://picsum.photos/seed/${i + 50}/400/500`} 
                   alt="Team Member" 
                   className="w-full h-64 object-cover transform group-hover:scale-105 transition-transform duration-500"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6">
                   <div className="text-left text-white">
                     <p className="font-bold text-lg">Travel Expert {i}</p>
                     <p className="text-sm text-gray-300">Visited 20+ Provinces</p>
                   </div>
                 </div>
               </div>
             ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;
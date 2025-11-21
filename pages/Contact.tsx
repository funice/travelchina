import React, { useState } from 'react';
import { Mail, MapPin, Phone, Send, QrCode } from 'lucide-react';

const Contact: React.FC = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    // Simulate API call
    setTimeout(() => {
      setFormStatus('success');
    }, 1500);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left Column: Info */}
          <div className="animate-fade-in-left">
            <h1 className="text-4xl font-bold text-gray-900 mb-6">Get in Touch</h1>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed">
              Ready to start planning your Chinese adventure? Have questions about visas or custom tours? 
              Reach out to us via the form or directly through WeChat.
            </p>

            <div className="space-y-8 mb-12">
              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Mail className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Email Us</h3>
                  <p className="text-gray-600">hello@travelchina.com</p>
                  <a href="mailto:hello@travelchina.com" className="text-sm text-blue-500 hover:underline">Send an email</a>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <MapPin className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Our Office</h3>
                  <p className="text-gray-600">Nanshan District, Shenzhen, China</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Phone className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Phone / WhatsApp</h3>
                  <p className="text-gray-600">+86 138 0000 0000</p>
                </div>
              </div>
            </div>

            {/* QR Codes */}
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                <QrCode className="w-5 h-5 mr-2 text-blue-600" /> Connect on WeChat
              </h3>
              <div className="flex space-x-8">
                <div className="text-center">
                  <div className="w-32 h-32 bg-gray-200 rounded-lg mb-2 flex items-center justify-center text-gray-400 text-xs">
                    [WeChat QR]
                  </div>
                  <span className="text-sm font-medium text-gray-500">Customer Support</span>
                </div>
                <div className="text-center">
                  <div className="w-32 h-32 bg-gray-200 rounded-lg mb-2 flex items-center justify-center text-gray-400 text-xs">
                    [Official Account]
                  </div>
                  <span className="text-sm font-medium text-gray-500">Official Account</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12 border-t-4 border-blue-500 animate-fade-in-right">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h2>
            
            {formStatus === 'success' ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Send className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Message Sent!</h3>
                <p className="text-gray-600 mt-2">Thank you for contacting us. We will get back to you within 24 hours.</p>
                <button 
                  onClick={() => setFormStatus('idle')}
                  className="mt-6 text-blue-600 font-semibold hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                    <input type="text" id="firstName" required className="w-full px-4 py-3 rounded-lg bg-gray-50 border-gray-200 border focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200 outline-none transition-all" placeholder="John" />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                    <input type="text" id="lastName" required className="w-full px-4 py-3 rounded-lg bg-gray-50 border-gray-200 border focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200 outline-none transition-all" placeholder="Doe" />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                  <input type="email" id="email" required className="w-full px-4 py-3 rounded-lg bg-gray-50 border-gray-200 border focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200 outline-none transition-all" placeholder="john@example.com" />
                </div>

                <div>
                  <label htmlFor="interest" className="block text-sm font-medium text-gray-700 mb-1">Area of Interest</label>
                  <select id="interest" className="w-full px-4 py-3 rounded-lg bg-gray-50 border-gray-200 border focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200 outline-none transition-all">
                    <option>General Inquiry</option>
                    <option>Custom Tour Planning</option>
                    <option>Visa Assistance</option>
                    <option>Business Travel</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                  <textarea id="message" rows={4} required className="w-full px-4 py-3 rounded-lg bg-gray-50 border-gray-200 border focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200 outline-none transition-all" placeholder="Tell us about your travel plans..."></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={formStatus === 'submitting'}
                  className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold py-4 rounded-lg shadow-lg hover:shadow-blue-500/30 transform hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {formStatus === 'submitting' ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
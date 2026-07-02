import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Send, Building2, Globe, Clock } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const ContactPage = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    country: '',
    projectType: '',
    message: '',
  });

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    alert('Thank you for your inquiry! We will contact you soon.');
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-black text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, white 2px, white 4px)',
          }}></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div
            className={`text-center transform transition-all duration-1000 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
          >
            <div className="inline-block px-4 py-2 bg-white text-black text-xs font-semibold tracking-wider mb-6">
              GET IN TOUCH
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">Contact Us</h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Ready to transform your project with CLADOVA? Our team is here to help with specifications, samples, and project consultation.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {/* Email */}
            <div
              className={`group bg-white p-8 border-2 border-gray-200 hover:border-black transition-all duration-500 transform ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: '100ms' }}
            >
              <div className="w-16 h-16 bg-black text-white flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Mail size={32} />
              </div>
              <h3 className="text-xl font-bold text-black mb-2">Email Us</h3>
              <p className="text-gray-600 mb-4">Send us your inquiry anytime</p>
              <div className="space-y-2">
                <a href="mailto:info@cladova.com" className="block text-black font-semibold hover:underline">
                  info@cladova.com
                </a>
                <a href="mailto:yncgloballtd@gmail.com" className="block text-black font-semibold hover:underline">
                  yncgloballtd@gmail.com
                </a>
              </div>
            </div>

            {/* Phone - Regional */}
            <div
              className={`group bg-white p-8 border-2 border-gray-200 hover:border-black transition-all duration-500 transform ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: '200ms' }}
            >
              <div className="w-16 h-16 bg-black text-white flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Phone size={32} />
              </div>
              <h3 className="text-xl font-bold text-black mb-4">Call Us</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-gray-600 mb-1">East Africa</p>
                  <a href="tel:+254781148510" className="text-black font-semibold hover:underline">
                    +254 781 148 510
                  </a>
                </div>
                <div>
                  <p className="text-gray-600 mb-1">South East Asia</p>
                  <a href="tel:+66649643782" className="text-black font-semibold hover:underline">
                    +66 64 964 3782
                  </a>
                </div>
                <div>
                  <p className="text-gray-600 mb-1">Middle East</p>
                  <a href="tel:+971501764054" className="text-black font-semibold hover:underline">
                    +971 50 176 4054
                  </a>
                </div>
              </div>
            </div>

            {/* Location */}
            <div
              className={`group bg-white p-8 border-2 border-gray-200 hover:border-black transition-all duration-500 transform ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: '300ms' }}
            >
              <div className="w-16 h-16 bg-black text-white flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Globe size={32} />
              </div>
              <h3 className="text-xl font-bold text-black mb-2">Global Reach</h3>
              <p className="text-gray-600 mb-4">120+ Countries Worldwide</p>
              <p className="text-black font-semibold">1500+ Projects Completed</p>
            </div>
          </div>

          {/* Contact Form & Info Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div
              className={`transform transition-all duration-1000 delay-400 ${
                isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'
              }`}
            >
              <div className="bg-white p-10 border-2 border-black shadow-xl">
                <h2 className="text-3xl font-bold text-black mb-6">Send us a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-black mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-gray-300 focus:border-black outline-none transition-all"
                      placeholder="John Doe"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-black mb-2">Email *</label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border-2 border-gray-300 focus:border-black outline-none transition-all"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-black mb-2">Phone</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border-2 border-gray-300 focus:border-black outline-none transition-all"
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-black mb-2">Company</label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border-2 border-gray-300 focus:border-black outline-none transition-all"
                        placeholder="Company Name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-black mb-2">Country</label>
                      <input
                        type="text"
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border-2 border-gray-300 focus:border-black outline-none transition-all"
                        placeholder="Your Country"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-black mb-2">Project Type</label>
                    <select
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-gray-300 focus:border-black outline-none transition-all"
                    >
                      <option value="">Select Project Type</option>
                      <option value="exterior-facade">Exterior Facade</option>
                      <option value="outdoor-cladding">Outdoor Cladding</option>
                      <option value="commercial">Commercial Building</option>
                      <option value="residential">Residential</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-black mb-2">Message *</label>
                    <textarea
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      rows="4"
                      className="w-full px-4 py-3 border-2 border-gray-300 focus:border-black outline-none transition-all resize-none"
                      placeholder="Tell us about your project..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full px-8 py-4 bg-black text-white font-semibold hover:bg-gray-900 transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
                  >
                    <span>Send Message</span>
                    <Send size={20} />
                  </button>
                </form>
              </div>
            </div>

            {/* Additional Info */}
            <div
              className={`space-y-8 transform transition-all duration-1000 delay-500 ${
                isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
              }`}
            >
              {/* Global Presence */}
              <div className="bg-white p-8 border-2 border-gray-200">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-black text-white flex items-center justify-center flex-shrink-0">
                    <Globe size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-black mb-2">Global Presence</h3>
                    <p className="text-gray-600 mb-4">Serving clients in 120+ countries worldwide with 1500+ completed projects.</p>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center text-gray-700">
                        <div className="w-1.5 h-1.5 bg-black rounded-full mr-2"></div>
                        Exterior facade specialists
                      </div>
                      <div className="flex items-center text-gray-700">
                        <div className="w-1.5 h-1.5 bg-black rounded-full mr-2"></div>
                        50 years guarantee
                      </div>
                      <div className="flex items-center text-gray-700">
                        <div className="w-1.5 h-1.5 bg-black rounded-full mr-2"></div>
                        Fire-rated & certified
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Business Hours */}
              <div className="bg-white p-8 border-2 border-gray-200">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-black text-white flex items-center justify-center flex-shrink-0">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-black mb-2">Business Hours</h3>
                    <div className="space-y-2 text-gray-700">
                      <div className="flex justify-between">
                        <span>Monday - Friday:</span>
                        <span className="font-semibold">9:00 AM - 6:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Saturday:</span>
                        <span className="font-semibold">10:00 AM - 4:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Sunday:</span>
                        <span className="font-semibold">Closed</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Request Samples */}
              <div className="bg-black text-white p-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-white text-black flex items-center justify-center flex-shrink-0">
                    <Building2 size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Request Physical Samples</h3>
                    <p className="text-gray-300 mb-4">Get material samples delivered to your project site for evaluation.</p>
                    <button className="px-6 py-3 bg-white text-black font-semibold hover:bg-gray-100 transition-all">
                      Request Samples
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactPage;
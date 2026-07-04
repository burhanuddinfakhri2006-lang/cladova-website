import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = ({ scrollY }) => {
  const heroRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const parallaxOffset = scrollY * 0.5;

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white"
    >
      {/* Background Image - Sandstone/Canyon */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-cover bg-center opacity-10" 
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1628926716155-861a3c7c64e6?w=1920&q=80)',
            transform: `translateY(${parallaxOffset * 0.2}px)`
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/60 to-white"></div>
      </div>

      <div className="relative z-10 w-full max-w-[1800px] mx-auto px-6 pt-32 pb-20">
        {/* Top Badge and Heading */}
        <div
          className={`text-center mb-12 transform transition-all duration-1500 ${
            isVisible ? 'translate-y-0 opacity-100' : '-translate-y-20 opacity-0'
          }`}
        >
          <div className="inline-block px-6 py-3 bg-black text-white text-sm font-semibold tracking-wider mb-6">
            MODIFIED CLAY MATERIALS
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-black leading-none tracking-tight mb-4">
            Shape It <span className="text-gray-400">Your Way</span>
          </h1>
          <p className="text-base md:text-xl lg:text-2xl text-gray-600 leading-relaxed max-w-3xl mx-auto px-4">
            Limitless Possibilities with Masterfully Crafted Travertine Surfaces
          </p>
        </div>

        {/* Full Product Image Display */}
        <div
          className={`relative mb-12 transform transition-all duration-1500 delay-300 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
          }`}
          style={{ transform: `translateY(${-parallaxOffset * 0.3}px)` }}
        >
          {/* Decorative Frame - Hidden on mobile */}
          <div className="absolute -inset-4 border-4 border-black/10 pointer-events-none hidden md:block"></div>
          
          {/* Main Image Container */}
          <div className="relative bg-gradient-to-r from-white via-white to-black shadow-2xl overflow-hidden">
            <img
              src="https://customer-assets.emergentagent.com/job_d2ee6682-d1dd-45e8-8d9e-c1a3c87a4512/artifacts/5v6pokow_CLADOVA%20-2026-2027-compressed%20%281%29.pdf.png"
              alt="CLADOVA Travertine Product"
              className="w-full h-auto object-contain"
            />
            {/* Right side gradient overlay to blend into black background */}
            <div className="absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-black via-black/70 to-transparent pointer-events-none"></div>
            {/* Bottom gradient for depth */}
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
          </div>

          {/* Floating Corner Labels - Adjusted for mobile */}
          <div className="absolute top-2 left-2 md:-top-6 md:-left-6 bg-black text-white px-3 py-2 md:px-6 md:py-3 shadow-xl">
            <div className="text-[10px] md:text-xs font-semibold">Precision Crafted</div>
            <div className="text-lg md:text-2xl font-bold">±0.1mm</div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row gap-6 justify-center mb-8 transform transition-all duration-1500 delay-500 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
          }`}
        >
          <Link to="/products" className="group px-10 py-5 bg-black text-white text-lg font-medium hover:bg-gray-900 transition-all duration-300 transform hover:scale-105 shadow-xl text-center">
            Explore Products
            <span className="inline-block ml-2 transform group-hover:translate-x-2 transition-transform">→</span>
          </Link>
          <Link to="/portfolio" className="px-10 py-5 border-2 border-black text-black text-lg font-medium hover:bg-black hover:text-white transition-all duration-300 shadow-xl text-center">
            View Projects
          </Link>
        </div>

        {/* Download Links */}
        <div
          className={`flex flex-col sm:flex-row gap-4 justify-center mb-12 transform transition-all duration-1500 delay-600 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
          }`}
        >
          <button className="group px-4 py-2 md:px-6 md:py-3 bg-white border-2 border-gray-300 text-black text-xs md:text-sm font-medium hover:border-black transition-all duration-300 flex items-center justify-center space-x-2">
            <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>Image Gallery</span>
          </button>
          <button className="group px-4 py-2 md:px-6 md:py-3 bg-white border-2 border-gray-300 text-black text-xs md:text-sm font-medium hover:border-black transition-all duration-300 flex items-center justify-center space-x-2">
            <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span>Master Catalog</span>
          </button>
          <button className="group px-4 py-2 md:px-6 md:py-3 bg-white border-2 border-gray-300 text-black text-xs md:text-sm font-medium hover:border-black transition-all duration-300 flex items-center justify-center space-x-2">
            <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span>Specification Data Sheet</span>
          </button>
        </div>

        {/* Image Gallery Section - 3 Large Images Side by Side */}
        <div
          className={`w-full max-w-[1400px] mx-auto mb-20 px-6 transform transition-all duration-1500 delay-700 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
          }`}
        >
          <div className="text-center mb-10">
            <h3 className="text-3xl md:text-4xl font-bold text-black mb-3">MCM Excellence Gallery</h3>
            <p className="text-gray-600 text-base md:text-lg">Premium modified clay materials in real applications</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Image 1 */}
            <div className="group relative aspect-[3/4] md:aspect-[3/4] overflow-hidden border-2 border-gray-200 hover:border-black transition-all duration-500 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1600095355173-b970ea5ceb46?w=1200&q=80"
                alt="MCM Installation 1"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-8">
                <div className="text-white text-center px-6">
                  <p className="text-xl font-bold mb-2">Exterior Application</p>
                  <p className="text-sm text-gray-300">Commercial Facade Installation</p>
                </div>
              </div>
            </div>

            {/* Image 2 */}
            <div className="group relative aspect-[3/4] md:aspect-[3/4] overflow-hidden border-2 border-gray-200 hover:border-black transition-all duration-500 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1606208594041-3dfd470247ce?w=1200&q=80"
                alt="MCM Installation 2"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-8">
                <div className="text-white text-center px-6">
                  <p className="text-xl font-bold mb-2">Travertine Texture</p>
                  <p className="text-sm text-gray-300">Natural Stone Finish</p>
                </div>
              </div>
            </div>

            {/* Image 3 */}
            <div className="group relative aspect-[3/4] md:aspect-[3/4] overflow-hidden border-2 border-gray-200 hover:border-black transition-all duration-500 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1657722228891-92de8b43f46d?w=1200&q=80"
                alt="MCM Installation 3"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-8">
                <div className="text-white text-center px-6">
                  <p className="text-xl font-bold mb-2">Premium Quality</p>
                  <p className="text-sm text-gray-300">50 Year Guarantee MCM</p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-8">
            <p className="text-sm text-gray-500 italic">Images can be replaced by uploading new ones to this section</p>
          </div>
        </div>

        {/* Stats Grid */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto transform transition-all duration-1500 delay-700 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
          }`}
        >
          <div className="bg-white p-8 border-2 border-black shadow-xl text-center">
            <div className="text-5xl font-bold text-black mb-2">1500+</div>
            <div className="text-sm text-gray-700 font-medium tracking-wide">Projects Worldwide</div>
          </div>
          <div className="bg-white p-8 border-2 border-black shadow-xl text-center">
            <div className="text-5xl font-bold text-black mb-2">120+</div>
            <div className="text-sm text-gray-700 font-medium tracking-wide">Countries</div>
          </div>
          <div className="bg-white p-8 border-2 border-black shadow-xl text-center">
            <div className="text-5xl font-bold text-black mb-2">50</div>
            <div className="text-sm text-gray-700 font-medium tracking-wide">Years Warranty</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce z-30">
        <ChevronDown className="text-black" size={32} />
      </div>
    </section>
  );
};

export default Hero;

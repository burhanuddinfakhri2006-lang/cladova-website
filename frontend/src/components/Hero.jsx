import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';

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
      {/* Hero Image Background with Parallax */}
      <div 
        className="absolute inset-0 z-0"
        style={{ transform: `translateY(${parallaxOffset * 0.3}px)` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-white/70 to-white/90 z-10"></div>
        <img
          src="https://customer-assets.emergentagent.com/job_d2ee6682-d1dd-45e8-8d9e-c1a3c87a4512/artifacts/5v6pokow_CLADOVA%20-2026-2027-compressed%20%281%29.pdf.png"
          alt="CLADOVA Travertine Product"
          className="w-full h-full object-cover object-center opacity-60"
        />
      </div>

      {/* Content Overlay */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 pt-32 pb-20 text-center">
        <div
          className={`space-y-8 transform transition-all duration-1500 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
          }`}
        >
          {/* Badge */}
          <div className="inline-block px-6 py-3 bg-black text-white text-sm font-semibold tracking-wider">
            MODIFIED CLAY MATERIALS
          </div>

          {/* Main Heading */}
          <h1 className="text-7xl md:text-8xl lg:text-9xl font-bold text-black leading-none tracking-tight">
            Shape It
            <br />
            <span className="text-gray-500">Your Way</span>
          </h1>

          {/* Subheading */}
          <p className="text-2xl md:text-3xl text-gray-700 leading-relaxed max-w-4xl mx-auto font-light">
            Limitless Possibilities with Masterfully Crafted Travertine Surfaces
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
            <button className="group px-10 py-5 bg-black text-white text-lg font-medium hover:bg-gray-900 transition-all duration-300 transform hover:scale-105 shadow-2xl">
              Explore Products
              <span className="inline-block ml-2 transform group-hover:translate-x-2 transition-transform">→</span>
            </button>
            <button className="px-10 py-5 border-2 border-black text-black text-lg font-medium hover:bg-black hover:text-white transition-all duration-300 shadow-xl">
              Download Specs
            </button>
          </div>

          {/* Stats */}
          <div
            className={`grid grid-cols-1 sm:grid-cols-3 gap-8 pt-16 max-w-4xl mx-auto transform transition-all duration-1500 delay-500 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
            }`}
          >
            <div className="bg-white/90 backdrop-blur-sm p-8 border-2 border-black shadow-xl">
              <div className="text-5xl font-bold text-black mb-2">95.4%</div>
              <div className="text-sm text-gray-700 font-medium tracking-wide">CO2 Reduction</div>
            </div>
            <div className="bg-white/90 backdrop-blur-sm p-8 border-2 border-black shadow-xl">
              <div className="text-5xl font-bold text-black mb-2">98.6%</div>
              <div className="text-sm text-gray-700 font-medium tracking-wide">Sustainability</div>
            </div>
            <div className="bg-white/90 backdrop-blur-sm p-8 border-2 border-black shadow-xl">
              <div className="text-5xl font-bold text-black mb-2">20+</div>
              <div className="text-sm text-gray-700 font-medium tracking-wide">Applications</div>
            </div>
          </div>

          {/* Floating Badge */}
          <div
            className={`inline-flex items-center space-x-3 px-6 py-3 bg-black text-white shadow-2xl transform transition-all duration-1500 delay-700 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
            }`}
          >
            <div className="text-xs font-semibold">Precision Crafted</div>
            <div className="text-2xl font-bold">±0.1mm</div>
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

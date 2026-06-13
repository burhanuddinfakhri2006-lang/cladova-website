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
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-gray-100 rounded-full blur-3xl opacity-50"
          style={{ transform: `translateY(${parallaxOffset * 0.3}px)` }}
        ></div>
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gray-100 rounded-full blur-3xl opacity-50"
          style={{ transform: `translateY(${-parallaxOffset * 0.2}px)` }}
        ></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div
            className={`space-y-8 transform transition-all duration-1500 ${
              isVisible ? 'translate-x-0 opacity-100' : '-translate-x-20 opacity-0'
            }`}
          >
            <div className="space-y-4">
              <div className="inline-block px-4 py-2 bg-black text-white text-xs font-semibold tracking-wider">
                MODIFIED CLAY MATERIALS
              </div>
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-black leading-none tracking-tight">
                Shape It
                <br />
                <span className="text-gray-400">Your Way</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 leading-relaxed max-w-xl">
                Limitless Possibilities with Masterfully Crafted Travertine Surfaces
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="group px-8 py-4 bg-black text-white font-medium hover:bg-gray-900 transition-all duration-300 transform hover:scale-105">
                Explore Products
                <span className="inline-block ml-2 transform group-hover:translate-x-1 transition-transform">→</span>
              </button>
              <button className="px-8 py-4 border-2 border-black text-black font-medium hover:bg-black hover:text-white transition-all duration-300">
                Download Specs
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200">
              <div>
                <div className="text-3xl font-bold text-black">95.4%</div>
                <div className="text-sm text-gray-600 mt-1">CO2 Reduction</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-black">98.6%</div>
                <div className="text-sm text-gray-600 mt-1">Sustainability</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-black">20+</div>
                <div className="text-sm text-gray-600 mt-1">Applications</div>
              </div>
            </div>
          </div>

          {/* Right Content - Product Image */}
          <div
            className={`relative transform transition-all duration-1500 delay-300 ${
              isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'
            }`}
            style={{ transform: `translateY(${-parallaxOffset * 0.4}px)` }}
          >
            <div className="relative">
              {/* Decorative Elements */}
              <div className="absolute -top-10 -left-10 w-40 h-40 border-2 border-gray-200"></div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 border-2 border-gray-200"></div>

              {/* Product Image */}
              <div className="relative z-10 bg-black p-8">
                <img
                  src="https://customer-assets.emergentagent.com/job_d2ee6682-d1dd-45e8-8d9e-c1a3c87a4512/artifacts/5v6pokow_CLADOVA%20-2026-2027-compressed%20%281%29.pdf.png"
                  alt="CLADOVA Travertine Product"
                  className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Floating Label */}
              <div className="absolute top-1/2 -right-4 bg-white px-6 py-4 shadow-xl transform rotate-3 hover:rotate-0 transition-transform duration-300">
                <div className="text-xs text-gray-600">Precision Crafted</div>
                <div className="text-lg font-bold text-black">±0.1mm</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="text-black" size={32} />
      </div>
    </section>
  );
};

export default Hero;

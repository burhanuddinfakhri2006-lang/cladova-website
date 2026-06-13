import React, { useEffect, useRef, useState } from 'react';
import { Leaf, Shield, Sparkles, Mountain } from 'lucide-react';

const Benefits = ({ scrollY }) => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const benefits = [
    {
      icon: Mountain,
      title: 'Authentic Geological Beauty',
      description: 'Authentic modified clay from nature without resin, no toxic ingredients. Healthy and natural.',
      features: ['No toxic ingredients', 'Natural composition', 'Eco-friendly'],
    },
    {
      icon: Shield,
      title: 'Supreme Durability',
      description: 'Inorganic material without resin, SP+ yet weather resistance. Feels like nature, built to last decades.',
      features: ['Weather resistant', '20+ year lifespan', 'UV stable'],
    },
    {
      icon: Sparkles,
      title: 'Millimeter Precision',
      description: 'Masterfully crafted geological textures, perfected with millimeter precision for flawless installation.',
      features: ['±0.1mm tolerance', 'Seamless edges', 'Perfect alignment'],
    },
    {
      icon: Leaf,
      title: 'Sustainable Choice',
      description: 'Inorganic material without resin for 20 years under various extreme climates, with over 70 million applications in 25+ countries.',
      features: ['95.4% CO2 reduction', '98.63% sustainable', 'Global trust'],
    },
  ];

  return (
    <section id="benefits" ref={sectionRef} className="relative py-32 bg-white overflow-hidden">
      {/* Parallax Background Shapes */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-20 right-10 w-64 h-64 border-2 border-gray-200 transform rotate-12"
          style={{ transform: `translateY(${scrollY * 0.1}px) rotate(12deg)` }}
        ></div>
        <div
          className="absolute bottom-20 left-10 w-48 h-48 border-2 border-gray-200 transform -rotate-12"
          style={{ transform: `translateY(${-scrollY * 0.15}px) rotate(-12deg)` }}
        ></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div
          className={`text-center mb-20 transform transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <div className="inline-block px-4 py-2 bg-black text-white text-xs font-semibold tracking-wider mb-4">
            CORE BENEFITS
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-black mb-6">
            Why Choose CLADOVA
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Uncompromising quality meets sustainable innovation. Experience the difference.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className={`group relative transform transition-all duration-1000 ${
                isVisible
                  ? 'translate-x-0 opacity-100'
                  : index % 2 === 0
                  ? '-translate-x-10 opacity-0'
                  : 'translate-x-10 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div className="relative p-10 border-2 border-gray-200 hover:border-black transition-all duration-500 hover:shadow-2xl">
                {/* Icon */}
                <div className="mb-6">
                  <div className="w-20 h-20 flex items-center justify-center bg-black text-white group-hover:scale-110 transition-transform duration-300">
                    <benefit.icon size={40} />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-black mb-4">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">{benefit.description}</p>

                {/* Features List */}
                <ul className="space-y-3">
                  {benefit.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-700">
                      <div className="w-1.5 h-1.5 bg-black mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Decorative Corner */}
                <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-black opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-black opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div
          className={`mt-20 text-center transform transition-all duration-1000 delay-700 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <button className="group px-10 py-5 bg-black text-white text-lg font-medium hover:bg-gray-900 transition-all duration-300 transform hover:scale-105">
            Discover Full Range
            <span className="inline-block ml-2 transform group-hover:translate-x-2 transition-transform">→</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Benefits;

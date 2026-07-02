import React, { useEffect, useRef, useState } from 'react';
import { Award, TrendingDown, Leaf } from 'lucide-react';

const Certifications = ({ scrollY }) => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  const [countUp, setCountUp] = useState({ co2: 0, sustainability: 0 });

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

  useEffect(() => {
    if (isVisible) {
      let co2Count = 0;
      let sustCount = 0;
      const interval = setInterval(() => {
        co2Count += 1.5;
        sustCount += 1.5;
        if (co2Count >= 95.4 && sustCount >= 98.63) {
          clearInterval(interval);
          setCountUp({ co2: 95.4, sustainability: 98.63 });
        } else {
          setCountUp({
            co2: Math.min(co2Count, 95.4),
            sustainability: Math.min(sustCount, 98.63),
          });
        }
      }, 20);
    }
  }, [isVisible]);

  const certifications = [
    {
      icon: TrendingDown,
      title: 'CO2 Reduction',
      value: '95.4%',
      description: 'Counting from manufacturing to consumption (ISO 14067)',
      badge: 'ISO Certified',
    },
    {
      icon: Leaf,
      title: 'Sustainability Rate',
      value: '98.63%',
      description: 'Counting from manufacturing to product recovery (ISO 14067)',
      badge: 'Green Building',
    },
  ];

  return (
    <section id="certifications" ref={sectionRef} className="relative py-32 bg-black text-white overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
            backgroundSize: '30px 30px',
            transform: `translateY(${scrollY * 0.05}px)`,
          }}
        ></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div
          className={`text-center mb-20 transform transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <div className="inline-block px-4 py-2 bg-white text-black text-xs font-semibold tracking-wider mb-4">
            CERTIFICATIONS & STANDARDS
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6">Certified Excellence</h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Independently verified and globally recognized for sustainability and quality.
          </p>
        </div>

        {/* Main Certifications */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className={`relative p-12 bg-white/5 backdrop-blur-sm border-2 border-white/20 transform transition-all duration-1000 ${
                isVisible
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              {/* Badge */}
              <div className="absolute top-6 right-6 px-3 py-1 bg-white text-black text-xs font-semibold">
                {cert.badge}
              </div>

              {/* Icon */}
              <div className="mb-6">
                <div className="w-20 h-20 flex items-center justify-center bg-white text-black">
                  <cert.icon size={40} />
                </div>
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold mb-6">{cert.title}</h3>

              {/* Animated Percentage */}
              <div className="mb-6">
                <div className="text-7xl font-bold">
                  {index === 0
                    ? countUp.co2.toFixed(1)
                    : countUp.sustainability.toFixed(2)}
                  <span className="text-4xl">%</span>
                </div>
                {/* Progress Bar */}
                <div className="mt-4 h-2 bg-white/20 overflow-hidden">
                  <div
                    className="h-full bg-white transition-all duration-1000"
                    style={{
                      width: `${index === 0 ? countUp.co2 : countUp.sustainability}%`,
                    }}
                  ></div>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-400 leading-relaxed">{cert.description}</p>

              {/* Decorative Corner */}
              <div className="absolute bottom-0 right-0 w-24 h-24 border-r-4 border-b-4 border-white/20"></div>
            </div>
          ))}
        </div>

        {/* Standards Grid with Real Certification Logos */}
        <div
          className={`transform transition-all duration-1000 delay-500 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <h3 className="text-3xl font-bold text-center mb-12">Global Standards & Compliance</h3>
          
          {/* Full Certification Image with Black Background */}
          <div className="max-w-6xl mx-auto bg-black p-8">
            <img
              src="https://customer-assets.emergentagent.com/job_phomi-hold/artifacts/q8qwqmvj_Screen%20Shot%202026-07-02%20at%207.18.16%20AM.png"
              alt="CLADOVA Certifications - Bureau Veritas, TUV, CQC, CB, CE, CCC, ISO 9001, Singapore Green Label, ISO 14001, UL Green Guard, EPD, EU Fire Resistant"
              className="w-full h-auto"
            />
          </div>
        </div>

        {/* Trust Badge with Updated Stats */}
        <div
          className={`mt-20 text-center transform transition-all duration-1000 delay-700 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-12">
            <div className="p-8 bg-white/5 border border-white/20">
              <div className="text-5xl font-bold mb-2">1500+</div>
              <div className="text-gray-400">Projects Completed</div>
            </div>
            <div className="p-8 bg-white/5 border border-white/20">
              <div className="text-5xl font-bold mb-2">120+</div>
              <div className="text-gray-400">Countries Worldwide</div>
            </div>
            <div className="p-8 bg-white/5 border border-white/20">
              <div className="text-5xl font-bold mb-2">50 Years</div>
              <div className="text-gray-400">Warranty Guarantee</div>
            </div>
          </div>
          
          <div className="inline-flex items-center space-x-3 px-8 py-4 bg-white text-black">
            <Award size={32} />
            <div className="text-left">
              <div className="font-bold text-lg">Trusted Globally for Exterior Applications</div>
              <div className="text-sm text-gray-600">Building facades • Outdoor cladding • Weather-resistant solutions</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;

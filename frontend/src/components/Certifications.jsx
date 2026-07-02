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

        {/* Standards Grid */}
        <div
          className={`transform transition-all duration-1000 delay-500 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <h3 className="text-3xl font-bold text-center mb-12">Global Standards & Compliance</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {/* Bureau Veritas */}
            <div className="group p-6 bg-white hover:bg-gray-50 border-2 border-white/20 hover:border-white transition-all duration-300 flex flex-col items-center justify-center min-h-[200px]">
              <div className="h-24 flex items-center justify-center mb-4 w-full">
                <div className="text-center">
                  <div className="text-4xl font-bold text-black mb-2">BV</div>
                  <div className="text-xs font-semibold text-gray-700 uppercase tracking-wide">Bureau Veritas</div>
                </div>
              </div>
              <p className="text-xs text-gray-600 text-center font-medium">Certified Quality</p>
            </div>

            {/* Green Label Singapore */}
            <div className="group p-6 bg-white hover:bg-gray-50 border-2 border-white/20 hover:border-white transition-all duration-300 flex flex-col items-center justify-center min-h-[200px]">
              <div className="h-24 flex items-center justify-center mb-4 w-full">
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mb-2 mx-auto">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div className="text-xs font-semibold text-gray-700 uppercase tracking-wide">Green Label</div>
                </div>
              </div>
              <p className="text-xs text-gray-600 text-center font-medium">Singapore Certified</p>
            </div>

            {/* LEED */}
            <div className="group p-6 bg-white hover:bg-gray-50 border-2 border-white/20 hover:border-white transition-all duration-300 flex flex-col items-center justify-center min-h-[200px]">
              <div className="h-24 flex items-center justify-center mb-4 w-full">
                <div className="text-center">
                  <div className="text-4xl font-bold text-green-600 mb-2">LEED</div>
                  <div className="text-xs font-semibold text-gray-700 uppercase tracking-wide">Leadership in Energy</div>
                </div>
              </div>
              <p className="text-xs text-gray-600 text-center font-medium">Environmental Design</p>
            </div>

            {/* UL Greenguard */}
            <div className="group p-6 bg-white hover:bg-gray-50 border-2 border-white/20 hover:border-white transition-all duration-300 flex flex-col items-center justify-center min-h-[200px]">
              <div className="h-24 flex items-center justify-center mb-4 w-full">
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-2 mx-auto">
                    <span className="text-white font-bold text-lg">UL</span>
                  </div>
                  <div className="text-xs font-semibold text-gray-700 uppercase tracking-wide">Greenguard</div>
                </div>
              </div>
              <p className="text-xs text-gray-600 text-center font-medium">Gold Certified</p>
            </div>

            {/* EU Ecolabel */}
            <div className="group p-6 bg-white hover:bg-gray-50 border-2 border-white/20 hover:border-white transition-all duration-300 flex flex-col items-center justify-center min-h-[200px]">
              <div className="h-24 flex items-center justify-center mb-4 w-full">
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mb-2 mx-auto relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      {[...Array(12)].map((_, i) => (
                        <div
                          key={i}
                          className="absolute w-1 h-1 bg-yellow-300 rounded-full"
                          style={{
                            transform: `rotate(${i * 30}deg) translateY(-20px)`,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="text-xs font-semibold text-gray-700 uppercase tracking-wide">EU Ecolabel</div>
                </div>
              </div>
              <p className="text-xs text-gray-600 text-center font-medium">European Standard</p>
            </div>
          </div>
        </div>

        {/* Trust Badge */}
        <div
          className={`mt-20 text-center transform transition-all duration-1000 delay-700 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <div className="inline-flex items-center space-x-3 px-8 py-4 bg-white text-black">
            <Award size={32} />
            <div className="text-left">
              <div className="font-bold text-lg">Trusted Globally</div>
              <div className="text-sm text-gray-600">70M+ Applications in 25+ Countries</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;

import React, { useEffect, useRef, useState } from 'react';
import { Leaf, Shield, Flame, Droplets, Wrench, Feather } from 'lucide-react';

const Benefits = ({ scrollY }) => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  const benefits = [
    {
      icon: Flame,
      title: 'Fire Rated & Safe',
      description: 'Fire-rated MCM certified for safety. Non-combustible natural clay composite meets all building safety standards.',
      image: '/product-images/FIRE.png',
    },
    {
      icon: Shield,
      title: 'Long-lasting Effect',
      description: '50 years guarantee with 10 year warranty. Modified clay withstands extreme weather, UV, and temperature changes.',
      image: '/product-images/Long lasting.jpeg',
    },
    {
      icon: Feather,
      title: 'Lightweight & Flexible',
      description: 'Ultra-lightweight MCM reduces structural load and bends around curves without cracking.',
      image: '/product-images/FLEXI BENEFITS.png',
    },
    {
      icon: Leaf,
      title: 'Color Retention Excellence',
      description: 'UV-stable pigments maintain long-lasting color and beauty.',
      image: '/product-images/Colour retention.png',
    },
    {
      icon: Droplets,
      title: 'Self Maintaining',
      description: 'Low-maintenance surface resists dirt and stains and cleans easily with water.',
      image: '/product-images/CLADOVA MCM (2).jpg',
    },
    {
      icon: Wrench,
      title: 'Easy Installation',
      description: 'Can be cut, drilled, shaped, and installed with flexible mounting systems.',
      image: '/product-images/Installation img.png',
    },
  ];

  return (
    <section id="benefits" ref={sectionRef} className="relative py-32 bg-white overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-6">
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className={`group relative transform transition-all duration-1000 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="relative h-[620px] border-2 border-gray-200 hover:border-black transition-all duration-500 hover:shadow-2xl overflow-hidden bg-white">
                <div className="h-[70%] overflow-hidden bg-gray-100">
                  <img
                    src={benefit.image}
                    alt={benefit.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>

                <div className="h-[30%] p-6 relative">
                  <div className="absolute -top-10 left-6">
                    <div className="w-16 h-16 flex items-center justify-center bg-black text-white group-hover:scale-110 transition-transform duration-300">
                      <benefit.icon size={32} />
                    </div>
                  </div>

                  <div className="pt-8">
                    <h3 className="text-xl font-bold text-black mb-3">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-sm">
                      {benefit.description}
                    </p>
                  </div>
                </div>

                <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-black opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-black opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
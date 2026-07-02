import React, { useEffect, useRef, useState } from 'react';
import { Leaf, Shield, Sparkles, Mountain, Flame, Droplets, Wrench, Feather } from 'lucide-react';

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
      icon: Flame,
      title: 'Fire Rated & Safe',
      description: 'Fire-rated MCM certified for safety. Non-combustible natural clay composite meets all building safety standards.',
      features: ['Fire rated certified', 'Safety compliant', 'Non-combustible'],
      image: 'https://images.unsplash.com/photo-1600095355173-b970ea5ceb46?w=800&q=80',
    },
    {
      icon: Shield,
      title: 'Long-lasting Effect',
      description: '50 years guarantee with 10 year warranty. Modified clay withstands extreme weather, UV, and temperature changes.',
      features: ['50 year guarantee', '10 year warranty', 'Weather resistant'],
      image: 'https://images.unsplash.com/photo-1606208594041-3dfd470247ce?w=800&q=80',
    },
    {
      icon: Feather,
      title: 'Lightweight & Flexible',
      description: 'Ultra-lightweight (3-4 kg/m²) MCM reduces structural load by 80%. Flexible composite bends around curves without cracking.',
      features: ['Reduces structural load', 'Lightweight material', 'Flexible installation'],
      image: 'https://images.unsplash.com/photo-1657722228891-92de8b43f46d?w=800&q=80',
    },
    {
      icon: Leaf,
      title: 'Color Retention Excellence',
      description: 'UV-stable pigments maintain color for 15+ years. Natural mineral oxides ensure fade-resistant, long-lasting beauty.',
      features: ['15+ years color retention', 'UV stable', 'Fade resistant'],
      image: 'https://images.pexels.com/photos/16024326/pexels-photo-16024326.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      icon: Droplets,
      title: 'Self Maintaining',
      description: 'Low-maintenance MCM surface resists dirt and stains. Natural clay texture cleans easily with water, no special treatment needed.',
      features: ['Self-cleaning surface', 'Low maintenance', 'Easy to clean'],
      image: 'https://images.pexels.com/photos/4709033/pexels-photo-4709033.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      icon: Wrench,
      title: 'Easy Installation',
      description: 'Simple installation with flexible mounting. MCM can be cut, drilled, and shaped on-site without specialized tools.',
      features: ['Quick installation', 'Multiple fixing methods', 'Professional support'],
      image: 'https://images.unsplash.com/photo-1508450859948-4e04fabaa4ea?w=800&q=80',
    },
  ];

  return (
    <section id="benefits" ref={sectionRef} className="relative py-32 bg-white overflow-hidden">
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
                isVisible
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="relative border-2 border-gray-200 hover:border-black transition-all duration-500 hover:shadow-2xl overflow-hidden h-full">
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={benefit.image} 
                    alt={benefit.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                
                <div className="p-8">
                  <div className="mb-4">
                    <div className="w-16 h-16 flex items-center justify-center bg-black text-white group-hover:scale-110 transition-transform duration-300">
                      <benefit.icon size={32} />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-black mb-3">{benefit.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-4 text-sm">{benefit.description}</p>

                  <ul className="space-y-2">
                    {benefit.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-xs text-gray-700">
                        <div className="w-1.5 h-1.5 bg-black mr-2"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-black opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-black opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
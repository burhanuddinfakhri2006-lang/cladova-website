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
      title: 'Fire Rated & Safe',
      description: 'Fire-rated material ensuring maximum safety for all building applications with certified compliance.',
      features: ['Fire rated certified', 'Safety compliant', 'Non-combustible'],
      image: 'https://images.unsplash.com/photo-1777566310373-2c285604f6aa',
    },
    {
      icon: Shield,
      title: 'Long-lasting Durability',
      description: '50 years guarantee with 10 year warranty. Weather resistant and built to last decades in any climate.',
      features: ['50 year guarantee', '10 year warranty', 'Weather resistant'],
      image: 'https://images.unsplash.com/photo-1620914695139-9507be60a425?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjV8MHwxfHNlYXJjaHwyfHx0cmF2ZXJ0aW5lJTIwc3RvbmV8ZW58MHx8fHwxNzgyOTY2NDY4fDA&ixlib=rb-4.1.0&q=85',
    },
    {
      icon: Sparkles,
      title: 'Lightweight & Flexible',
      description: 'Lightweight design reduces structural load while maintaining strength. Flexible for various applications.',
      features: ['Reduces structural load', 'Lightweight material', 'Flexible installation'],
      image: 'https://images.unsplash.com/photo-1554755229-ca4470e07232?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2OTV8MHwxfHNlYXJjaHwzfHxjbGF5JTIwdGV4dHVyZXxlbnwwfHx8fDE3ODI5NjY0NzV8MA&ixlib=rb-4.1.0&q=85',
    },
    {
      icon: Leaf,
      title: 'Color Retention Excellence',
      description: 'Colors last for more than 15 years without fading. UV stable and weather resistant with sustainable composition.',
      features: ['15+ years color retention', 'UV stable', 'Fade resistant'],
      image: 'https://images.unsplash.com/photo-1499976311613-703e57dd2e53?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxNzV8MHwxfHNlYXJjaHw0fHxyYXclMjBjbGF5fGVufDB8fHx8MTc4Mjk2NjQ2OHww&ixlib=rb-4.1.0&q=85',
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
              <div className="relative border-2 border-gray-200 hover:border-black transition-all duration-500 hover:shadow-2xl overflow-hidden">
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={benefit.image} 
                    alt={benefit.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                
                <div className="p-10">
                  <div className="mb-6">
                    <div className="w-20 h-20 flex items-center justify-center bg-black text-white group-hover:scale-110 transition-transform duration-300">
                      <benefit.icon size={40} />
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-black mb-4">{benefit.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-6">{benefit.description}</p>

                  <ul className="space-y-3">
                    {benefit.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-700">
                        <div className="w-1.5 h-1.5 bg-black mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-black opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-black opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
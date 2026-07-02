import React, { useEffect, useRef, useState } from 'react';
import { Move, Maximize, Grid, Palette } from 'lucide-react';

const DesignFeatures = ({ scrollY }) => {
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

  const features = [
    {
      icon: Move,
      title: 'Limitless Customization',
      description: 'Shape it your way with endless design possibilities',
      stat: '1000+',
      label: 'Design Options',
      image: 'https://images.unsplash.com/photo-1759911720641-5a27a45d0eee?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2ODh8MHwxfHNlYXJjaHwyfHx0cmF2ZXJ0aW5lJTIwZmFjYWRlfGVufDB8fHx8MTc4Mjk2NjUyNnww&ixlib=rb-4.1.0&q=85',
    },
    {
      icon: Maximize,
      title: 'Oversized Formats',
      description: 'Large format slabs up to 2400mm for seamless aesthetics',
      stat: '1200x2400mm',
      label: 'Max Size',
      image: 'https://images.unsplash.com/photo-1625008668243-e10fa6121030?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzF8MHwxfHNlYXJjaHwxfHxzdG9uZSUyMGNsYWRkaW5nfGVufDB8fHx8MTc4Mjk2NjUyNnww&ixlib=rb-4.1.0&q=85',
    },
    {
      icon: Grid,
      title: 'Perfect Alignment',
      description: 'Millimeter precision ensures flawless pattern matching',
      stat: '±0.1mm',
      label: 'Tolerance',
      image: 'https://images.unsplash.com/photo-1612863234453-4c8e24755054?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjV8MHwxfHNlYXJjaHw0fHx0cmF2ZXJ0aW5lJTIwc3RvbmV8ZW58MHx8fHwxNzgyOTY2NDY4fDA&ixlib=rb-4.1.0&q=85',
    },
    {
      icon: Palette,
      title: 'Natural Textures',
      description: 'Authentic geological patterns that never repeat',
      stat: '50 Years',
      label: 'Guarantee',
      image: 'https://images.unsplash.com/photo-1777566310373-2c285604f6aa',
    },
  ];

  return (
    <section id="design" ref={sectionRef} className="relative py-32 bg-gray-50 overflow-hidden">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'linear-gradient(black 1px, transparent 1px), linear-gradient(90deg, black 1px, transparent 1px)',
            backgroundSize: '50px 50px',
            transform: `translateY(${scrollY * 0.05}px)`,
          }}
        ></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div
          className={`mb-20 transform transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <div className="max-w-3xl">
            <div className="inline-block px-4 py-2 bg-black text-white text-xs font-semibold tracking-wider mb-4">
              DESIGN EXCELLENCE
            </div>
            <h2 className="text-5xl md:text-6xl font-bold text-black mb-6">
              Redefining Surface Design
            </h2>
            <p className="text-xl text-gray-600">
              Each oversized travertine embodies the relentless pursuit of perfection. Masterfully crafted geological textures that transform spaces.
            </p>
          </div>
        </div>

        {/* Features Showcase */}
        <div className="space-y-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`flex flex-col lg:flex-row items-center gap-12 transform transition-all duration-1000 ${
                isVisible
                  ? 'translate-x-0 opacity-100'
                  : index % 2 === 0
                  ? '-translate-x-20 opacity-0'
                  : 'translate-x-20 opacity-0'
              }`}
              style={{
                transitionDelay: `${index * 250}ms`,
                flexDirection: index % 2 === 0 ? 'row' : 'row-reverse',
              }}
            >
              {/* Content */}
              <div className="flex-1 space-y-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-black text-white">
                  <feature.icon size={32} />
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-black">{feature.title}</h3>
                <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
                  {feature.description}
                </p>
                <div className="pt-4">
                  <div className="text-5xl font-bold text-black">{feature.stat}</div>
                  <div className="text-sm text-gray-500 mt-1 tracking-wider">{feature.label}</div>
                </div>
              </div>

              {/* Visual Element with Image */}
              <div className="flex-1 relative">
                <div className="relative w-full aspect-square max-w-md mx-auto">
                  {/* Decorative Frame */}
                  <div className="absolute inset-0 border-4 border-black transform translate-x-4 translate-y-4"></div>
                  <div className="absolute inset-0 overflow-hidden">
                    <img 
                      src={feature.image} 
                      alt={feature.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {/* Animated Corner */}
                  <div className="absolute -top-6 -right-6 w-24 h-24 bg-black animate-pulse"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className={`mt-20 p-12 bg-black text-white text-center transform transition-all duration-1000 delay-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <h3 className="text-3xl font-bold mb-4">Ready to Transform Your Space?</h3>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Explore our complete collection and discover how CLADOVA can elevate your next project.
          </p>
          <button className="px-10 py-4 bg-white text-black font-medium hover:bg-gray-100 transition-all duration-300 transform hover:scale-105">
            View Collection
          </button>
        </div>
      </div>
    </section>
  );
};

export default DesignFeatures;

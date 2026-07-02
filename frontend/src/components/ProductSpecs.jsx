import React, { useEffect, useRef, useState } from 'react';
import { Ruler, Layers, Package, Zap } from 'lucide-react';

const ProductSpecs = ({ scrollY }) => {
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

  const specs = [
    {
      icon: Ruler,
      title: 'Size Specifications',
      value: '1200 x 600mm | 1200 x 2400mm',
      description: 'Available in two standard sizes with millimeter precision for seamless installation',
      image: 'https://images.unsplash.com/photo-1525468568166-6f2cd17c7ec9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjV8MHwxfHNlYXJjaHwxfHx0cmF2ZXJ0aW5lJTIwc3RvbmV8ZW58MHx8fHwxNzgyOTY2NDY4fDA&ixlib=rb-4.1.0&q=85',
    },
    {
      icon: Layers,
      title: 'Thickness & Weight',
      value: '3mm - 10mm Thickness',
      description: 'Lightweight design reduces structural load while maintaining superior strength and flexibility',
      image: 'https://images.unsplash.com/photo-1592823582465-413da9037c62?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxNzV8MHwxfHNlYXJjaHwxfHxyYXclMjBjbGF5fGVufDB8fHx8MTc4Mjk2NjQ2OHww&ixlib=rb-4.1.0&q=85',
    },
    {
      icon: Package,
      title: 'Fire Rated & Safe',
      value: 'Fire Rated Certified',
      description: 'Fire-rated material ensuring maximum safety compliance for all building applications',
      image: 'https://images.unsplash.com/photo-1609881822156-c5d6c3f038e5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNDR8MHwxfHNlYXJjaHwzfHxjbGF5JTIwbWFudWZhY3R1cmluZ3xlbnwwfHx8fDE3ODI5NjY0Njh8MA&ixlib=rb-4.1.0&q=85',
    },
    {
      icon: Zap,
      title: 'Warranty Coverage',
      value: '50 Years Guarantee | 10 Years Warranty',
      description: 'Color lasts 15+ years. Weather resistant with comprehensive warranty coverage',
      image: 'https://images.unsplash.com/photo-1648639035105-6bce23c55b67?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjV8MHwxfHNlYXJjaHwzfHx0cmF2ZXJ0aW5lJTIwc3RvbmV8ZW58MHx8fHwxNzgyOTY2NDY4fDA&ixlib=rb-4.1.0&q=85',
    },
  ];

  return (
    <section id="specs" ref={sectionRef} className="relative py-32 bg-black text-white overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, white 2px, white 4px)',
        }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div
          className={`text-center mb-20 transform transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <div className="inline-block px-4 py-2 bg-white text-black text-xs font-semibold tracking-wider mb-4">
            TECHNICAL SPECIFICATIONS
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6">Engineered to Perfection</h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Every detail matters. From geological authenticity to millimeter-precise craftsmanship.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {specs.map((spec, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-500 transform ${
                isVisible
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={spec.image} 
                  alt={spec.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              
              <div className="p-8">
                <div className="mb-6 relative">
                  <div className="w-16 h-16 flex items-center justify-center bg-white text-black group-hover:scale-110 transition-transform duration-300">
                    <spec.icon size={32} />
                  </div>
                </div>

                <h3 className="text-xl font-bold mb-2">{spec.title}</h3>
                <div className="text-3xl font-bold mb-4 text-gray-300">{spec.value}</div>
                <p className="text-sm text-gray-400 leading-relaxed">{spec.description}</p>

                <div className="absolute bottom-0 left-0 w-0 h-1 bg-white group-hover:w-full transition-all duration-500"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductSpecs;
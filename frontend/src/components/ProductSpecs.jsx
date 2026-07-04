import React, { useEffect, useRef, useState } from 'react';

const ProductSpecs = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setIsVisible(true),
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => sectionRef.current && observer.unobserve(sectionRef.current);
  }, []);

  const technicalData = [
    ['Thickness', '2 - 10 mm'],
    ['Weight', '3 - 6 kg/m²'],
    ['Flexibility', '200mm Diameter'],
    ['Fire Rating', 'Class A / BS EN 13501-1'],
    ['Water Absorption', '10 - 15 %'],
    ['Freeze-Thaw Cycles', '> 100 cycles'],
    ['UV Resistance', 'Excellent (10+ years) warranty'],
    ['Installation', 'Adhesive bonding system'],
  ];

  return (
    <section id="specs" ref={sectionRef} className="relative py-28 bg-black text-white overflow-hidden">
      <div className="w-full px-6 lg:px-10">
        <div
          className={`text-center mb-12 transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <div className="inline-block px-6 py-3 border border-white/60 text-white text-xs font-bold tracking-[0.25em] mb-5">
            TECHNICAL DATA
          </div>

          <h2 className="text-6xl md:text-7xl font-bold tracking-tight">
            Specifications
          </h2>
        </div>

        <div
          className={`w-full border border-white/60 transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          {technicalData.map(([label, value], index) => (
            <div
              key={index}
              className="grid grid-cols-1 md:grid-cols-2 border-b border-white/40 last:border-b-0 min-h-[96px]"
            >
              <div className="flex items-center px-8 md:px-16 py-7 border-b md:border-b-0 md:border-r border-white/40">
                <span className="text-2xl md:text-3xl font-bold text-white">
                  {label}
                </span>
              </div>

              <div className="flex items-center px-8 md:px-16 py-7">
                <span className="text-2xl md:text-3xl text-white">
                  {value}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductSpecs;
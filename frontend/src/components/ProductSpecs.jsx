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
    <section id="specs" ref={sectionRef} className="relative py-24 bg-black text-white overflow-hidden">
      <div className="w-full px-6 lg:px-12">
        <div className={`text-center mb-12 transition-all duration-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}>
          <div className="inline-block px-6 py-3 border border-white/60 text-xs font-bold tracking-[0.25em] mb-5">
            TECHNICAL DATA
          </div>

          <h2 className="text-5xl md:text-7xl font-bold">
            Specifications
          </h2>
        </div>

        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch transition-all duration-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}>
          <div className="border border-white/60">
            {technicalData.map(([label, value], index) => (
              <div
                key={index}
                className="grid grid-cols-2 border-b border-white/40 last:border-b-0 min-h-[78px]"
              >
                <div className="flex items-center px-6 py-5 border-r border-white/40">
                  <span className="text-lg md:text-xl font-bold">{label}</span>
                </div>

                <div className="flex items-center px-6 py-5">
                  <span className="text-lg md:text-xl">{value}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="border border-white/60 min-h-[624px] overflow-hidden">
            <img
              src="/product-images/Hero image 1.png"
              alt="CLADOVA technical specification"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductSpecs;
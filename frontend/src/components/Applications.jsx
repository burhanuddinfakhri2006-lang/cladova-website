import React, { useEffect, useRef, useState } from 'react';
import { Home, Building2, Utensils, Droplet, Wind, Waves } from 'lucide-react';

const Applications = ({ scrollY }) => {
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

  const applications = [
    {
      icon: Home,
      title: 'Walls & Ceilings',
      description: 'Transform interior spaces with seamless, oversized travertine surfaces',
      examples: ['Living rooms', 'Bedrooms', 'Feature walls'],
    },
    {
      icon: Droplet,
      title: 'Bathrooms',
      description: 'Versatile applications with spray resistant, hygienic, and easy to clean properties',
      examples: ['Shower walls', 'Vanity areas', 'Floor tiles'],
    },
    {
      icon: Utensils,
      title: 'Kitchens',
      description: 'Durable surfaces perfect for countertops, backsplashes, and cabinetry',
      examples: ['Countertops', 'Backsplash', 'Island surfaces'],
    },
    {
      icon: Building2,
      title: 'Commercial Spaces',
      description: 'Ideal for high-traffic areas with superior durability and aesthetics',
      examples: ['Lobbies', 'Retail', 'Offices'],
    },
    {
      icon: Wind,
      title: 'Outdoor Applications',
      description: 'Weather resistant for facades, cladding, and exterior features',
      examples: ['Facades', 'Cladding', 'Pathways'],
    },
    {
      icon: Waves,
      title: 'Wet Areas',
      description: 'Suitable for irregular shapes with over 70 million coatings in 25+ countries',
      examples: ['Pool areas', 'Spas', 'Saunas'],
    },
  ];

  return (
    <section id="applications" ref={sectionRef} className="relative py-32 bg-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-gray-50 to-transparent"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div
          className={`text-center mb-20 transform transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <div className="inline-block px-4 py-2 bg-black text-white text-xs font-semibold tracking-wider mb-4">
            VERSATILE APPLICATIONS
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-black mb-6">
            Endless Possibilities
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From residential elegance to commercial grandeur. CLADOVA adapts to every vision with over 20+ application scenarios.
          </p>
        </div>

        {/* Applications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {applications.map((app, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden bg-white border-2 border-gray-200 hover:border-black transition-all duration-500 transform ${
                isVisible
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Content */}
              <div className="p-8 relative z-10">
                <div className="mb-6">
                  <div className="w-16 h-16 flex items-center justify-center bg-black text-white group-hover:scale-110 transition-transform duration-300">
                    <app.icon size={32} />
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-black mb-3">{app.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{app.description}</p>

                {/* Examples */}
                <div className="space-y-2">
                  {app.examples.map((example, idx) => (
                    <div key={idx} className="flex items-center text-sm text-gray-700">
                      <div className="w-1 h-1 bg-black mr-2"></div>
                      {example}
                    </div>
                  ))}
                </div>
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 bg-black transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 opacity-95">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white px-6">
                    <app.icon size={48} className="mx-auto mb-4" />
                    <h4 className="text-xl font-bold mb-2">{app.title}</h4>
                    <p className="text-sm text-gray-300">Explore Applications</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Banner */}
        <div
          className={`mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 transform transition-all duration-1000 delay-700 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <div className="text-center p-8 bg-gray-50">
            <div className="text-4xl font-bold text-black mb-2">70M+</div>
            <div className="text-sm text-gray-600">Applications Worldwide</div>
          </div>
          <div className="text-center p-8 bg-gray-50">
            <div className="text-4xl font-bold text-black mb-2">25+</div>
            <div className="text-sm text-gray-600">Countries & Regions</div>
          </div>
          <div className="text-center p-8 bg-gray-50">
            <div className="text-4xl font-bold text-black mb-2">20+</div>
            <div className="text-sm text-gray-600">Application Scenarios</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Applications;

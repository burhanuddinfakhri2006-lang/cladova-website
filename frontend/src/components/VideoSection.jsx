import React, { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';

const VideoSection = () => {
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

  return (
    <section ref={sectionRef} className="relative py-32 bg-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(circle, black 1px, transparent 1px)',
            backgroundSize: '30px 30px',
          }}
        ></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div
          className={`text-center mb-12 transform transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <div className="inline-block px-4 py-2 bg-black text-white text-xs font-semibold tracking-wider mb-6">
            WATCH OUR STORY
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-black mb-6">
            Experience CLADOVA
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover how we craft modified clay materials with millimeter precision and sustainable excellence.
          </p>
        </div>

        {/* Video Container */}
        <div
          className={`max-w-5xl mx-auto transform transition-all duration-1000 delay-300 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <div className="relative aspect-video bg-black shadow-2xl border-4 border-black">
            <iframe
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/f796JpRQBL0"
              title="CLADOVA by Phomi Holding - Product Showcase"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0"
            ></iframe>
          </div>
          
          {/* Video Info */}
          <div className="mt-8 flex items-center justify-center space-x-8 text-sm text-gray-600">
            <div className="flex items-center space-x-2">
              <Play size={16} />
              <span>Manufacturing Excellence</span>
            </div>
            <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
            <div>Sustainable Production</div>
            <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
            <div>Global Applications</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;

import React, { useEffect, useRef } from 'react';

const InfiniteScroll = () => {
  const scrollRef = useRef(null);

  const items = [
    'AUTHENTIC MODIFIED CLAY',
    'MILLIMETER PRECISION',
    '95.4% CO2 REDUCTION',
    'WEATHER RESISTANT',
    'LIMITLESS POSSIBILITIES',
    'OVERSIZED FORMATS',
    '70M+ APPLICATIONS',
    'CERTIFIED EXCELLENCE',
  ];

  // Duplicate items for seamless loop
  const duplicatedItems = [...items, ...items, ...items];

  return (
    <section className="relative py-20 bg-white overflow-hidden border-t-2 border-b-2 border-black">
      {/* Infinite Scroll Track */}
      <div className="relative">
        <div
          ref={scrollRef}
          className="flex whitespace-nowrap animate-infinite-scroll"
          style={{
            animation: 'infinite-scroll 40s linear infinite',
          }}
        >
          {duplicatedItems.map((item, index) => (
            <div
              key={index}
              className="inline-flex items-center px-8 text-4xl md:text-5xl lg:text-6xl font-bold text-black"
            >
              {item}
              <span className="inline-block w-3 h-3 bg-black mx-8"></span>
            </div>
          ))}
        </div>
      </div>

      {/* Gradient Overlays */}
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white to-transparent pointer-events-none"></div>
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white to-transparent pointer-events-none"></div>
    </section>
  );
};

export default InfiniteScroll;

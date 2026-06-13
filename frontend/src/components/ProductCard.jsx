import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Ruler, Droplet, Award } from 'lucide-react';

const ProductCard = ({ product, viewMode, index }) => {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, []);

  if (viewMode === 'list') {
    return (
      <div
        ref={cardRef}
        className={`group bg-white border-2 border-gray-200 hover:border-black transition-all duration-500 transform ${
          isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'
        }`}
        style={{ transitionDelay: `${index * 50}ms` }}
      >
        <div className="flex flex-col md:flex-row">
          {/* Image */}
          <div className="md:w-1/3 relative overflow-hidden bg-gray-100">
            <div className="aspect-square">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </div>
            {product.badge && (
              <div className="absolute top-4 left-4 px-3 py-1 bg-black text-white text-xs font-semibold">
                {product.badge}
              </div>
            )}
          </div>

          {/* Content */}
          <div className="md:w-2/3 p-8">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-2xl font-bold text-black mb-2">{product.name}</h3>
                <p className="text-sm text-gray-500 uppercase tracking-wider">{product.category.replace('-', ' ')}</p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-black">${product.price}</div>
                <div className="text-sm text-gray-600">per sqm</div>
              </div>
            </div>

            <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>

            {/* Specs */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="flex items-center space-x-2">
                <Ruler size={16} className="text-gray-400" />
                <span className="text-sm text-gray-700">{product.size}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Droplet size={16} className="text-gray-400" />
                <span className="text-sm text-gray-700">{product.finish}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Award size={16} className="text-gray-400" />
                <span className="text-sm text-gray-700">±0.1mm</span>
              </div>
            </div>

            {/* Features */}
            <div className="flex flex-wrap gap-2 mb-6">
              {product.features.map((feature, idx) => (
                <span key={idx} className="px-3 py-1 bg-gray-100 text-xs font-medium text-gray-700">
                  {feature}
                </span>
              ))}
            </div>

            <button className="group/btn px-6 py-3 bg-black text-white font-medium hover:bg-gray-900 transition-all duration-300 flex items-center space-x-2">
              <span>View Details</span>
              <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={cardRef}
      className={`group bg-white border-2 border-gray-200 hover:border-black transition-all duration-500 transform hover:scale-105 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Image */}
      <div className="relative overflow-hidden bg-gray-100">
        <div className="aspect-square">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
        </div>
        {product.badge && (
          <div className="absolute top-4 left-4 px-3 py-1 bg-black text-white text-xs font-semibold">
            {product.badge}
          </div>
        )}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500"></div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="mb-4">
          <h3 className="text-xl font-bold text-black mb-1 group-hover:text-gray-700 transition-colors">
            {product.name}
          </h3>
          <p className="text-xs text-gray-500 uppercase tracking-wider">{product.category.replace('-', ' ')}</p>
        </div>

        <p className="text-sm text-gray-600 mb-4 line-clamp-2">{product.description}</p>

        {/* Specs Row */}
        <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-200">
          <div className="flex items-center space-x-1 text-xs text-gray-600">
            <Ruler size={14} />
            <span>{product.size}</span>
          </div>
          <div className="flex items-center space-x-1 text-xs text-gray-600">
            <Droplet size={14} />
            <span>{product.finish}</span>
          </div>
        </div>

        {/* Features */}
        <div className="flex flex-wrap gap-1 mb-4">
          {product.features.slice(0, 3).map((feature, idx) => (
            <span key={idx} className="px-2 py-1 bg-gray-100 text-xs font-medium text-gray-700">
              {feature}
            </span>
          ))}
        </div>

        {/* Price & CTA */}
        <div className="flex items-center justify-between">
          <div>
            <div className="text-2xl font-bold text-black">${product.price}</div>
            <div className="text-xs text-gray-500">per sqm</div>
          </div>
          <button className="p-3 bg-black text-white hover:bg-gray-900 transition-all duration-300 group-hover:scale-110">
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
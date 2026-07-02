import React, { useState, useEffect } from 'react';
import { Download, ZoomIn, X } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { textures } from '../data/mockTextures';

const TexturesPage = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedTexture, setSelectedTexture] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const categories = ['all', 'classic', 'modern', 'rustic', 'polished', 'textured'];

  const filteredTextures = selectedCategory === 'all' 
    ? textures 
    : textures.filter(t => t.category === selectedCategory);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-black text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, white 2px, white 4px)',
          }}></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div
            className={`text-center transform transition-all duration-1000 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
          >
            <div className="inline-block px-4 py-2 bg-white text-black text-xs font-semibold tracking-wider mb-6">
              TEXTURE GALLERY
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">Explore Our Textures</h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Discover the natural beauty of our modified clay travertine surfaces. Each texture tells a unique geological story.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filters */}
      <section className="sticky top-[72px] z-40 bg-white border-b-2 border-black shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-3 font-medium transition-all duration-300 ${
                  selectedCategory === cat
                    ? 'bg-black text-white'
                    : 'bg-white text-black border-2 border-gray-300 hover:border-black'
                }`}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Textures Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredTextures.map((texture, index) => (
              <div
                key={texture.id}
                className={`group relative overflow-hidden bg-white border-2 border-gray-200 hover:border-black transition-all duration-500 cursor-pointer transform hover:scale-105 ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 50}ms` }}
                onClick={() => setSelectedTexture(texture)}
              >
                <div className="aspect-square relative overflow-hidden">
                  <img
                    src={texture.image}
                    alt={texture.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-500 flex items-center justify-center">
                    <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" size={32} />
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-black mb-1">{texture.name}</h3>
                  <p className="text-xs text-gray-600">{texture.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architectural Applications Gallery */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">Real-World Applications</h2>
            <p className="text-xl text-gray-600">See how our travertine transforms spaces</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="relative overflow-hidden group aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1759911720641-5a27a45d0eee?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2ODh8MHwxfHNlYXJjaHwyfHx0cmF2ZXJ0aW5lJTIwZmFjYWRlfGVufDB8fHx8MTc4Mjk2NjUyNnww&ixlib=rb-4.1.0&q=85"
                alt="Modern Building Facade"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                <div className="p-6 text-white">
                  <h3 className="text-xl font-bold mb-1">Modern Facade</h3>
                  <p className="text-sm text-gray-300">Contemporary exterior application</p>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden group aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1536501483244-925da0b87089?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2ODh8MHwxfHNlYXJjaHwxfHx0cmF2ZXJ0aW5lJTIwZmFjYWRlfGVufDB8fHx8MTc4Mjk2NjUyNnww&ixlib=rb-4.1.0&q=85"
                alt="Travertine Installation"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                <div className="p-6 text-white">
                  <h3 className="text-xl font-bold mb-1">Entrance Design</h3>
                  <p className="text-sm text-gray-300">Welcoming interior/exterior transition</p>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden group aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1507028151135-1e3f59845b58?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzF8MHwxfHNlYXJjaHwyfHxidWlsZGluZyUyMGZhY2FkZXxlbnwwfHx8fDE3ODI5NjY1MjZ8MA&ixlib=rb-4.1.0&q=85"
                alt="Iconic Architecture"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                <div className="p-6 text-white">
                  <h3 className="text-xl font-bold mb-1">Iconic Architecture</h3>
                  <p className="text-sm text-gray-300">Timeless design excellence</p>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden group aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzd8MHwxfHNlYXJjaHwyfHxtb2Rlcm4lMjBhcmNoaXRlY3R1cmV8ZW58MHx8fHwxNzgyOTY2NTMyfDA&ixlib=rb-4.1.0&q=85"
                alt="Modern Buildings"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                <div className="p-6 text-white">
                  <h3 className="text-xl font-bold mb-1">Contemporary Structures</h3>
                  <p className="text-sm text-gray-300">Modern architectural excellence</p>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden group aspect-[4/3]">
              <img
                src="https://images.pexels.com/photos/9943061/pexels-photo-9943061.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                alt="Interior Space"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                <div className="p-6 text-white">
                  <h3 className="text-xl font-bold mb-1">Interior Spaces</h3>
                  <p className="text-sm text-gray-300">Elegant interior applications</p>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden group aspect-[4/3] bg-black flex items-center justify-center">
              <div className="text-center text-white p-6">
                <h3 className="text-2xl font-bold mb-2">Your Project</h3>
                <p className="text-gray-400 mb-4">Could be next</p>
                <button className="px-6 py-3 bg-white text-black font-medium hover:bg-gray-100 transition-all">
                  Contact Us
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Download Catalog Section */}
      <section className="py-20 bg-black text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Download size={64} className="mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Download Our Complete Catalog</h2>
          <p className="text-xl text-gray-400 mb-8">
            Get detailed specifications, texture samples, installation guides, and technical documentation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-10 py-5 bg-white text-black text-lg font-medium hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
              <Download size={20} />
              <span>Download PDF Catalog</span>
            </button>
            <button className="px-10 py-5 border-2 border-white text-white text-lg font-medium hover:bg-white hover:text-black transition-all duration-300 flex items-center justify-center space-x-2">
              <Download size={20} />
              <span>Request Physical Samples</span>
            </button>
          </div>
          <p className="text-sm text-gray-500 mt-6">PDF • 15.2 MB • Updated January 2025</p>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedTexture && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-6"
          onClick={() => setSelectedTexture(null)}
        >
          <button 
            className="absolute top-6 right-6 text-white hover:text-gray-300 transition-colors"
            onClick={() => setSelectedTexture(null)}
          >
            <X size={32} />
          </button>
          <div className="max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedTexture.image}
              alt={selectedTexture.name}
              className="w-full h-auto"
            />
            <div className="mt-6 text-white text-center">
              <h3 className="text-2xl font-bold mb-2">{selectedTexture.name}</h3>
              <p className="text-gray-400">{selectedTexture.description}</p>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default TexturesPage;

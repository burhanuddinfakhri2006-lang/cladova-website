import React, { useState, useEffect } from 'react';
import { MapPin, Calendar, Download, X, ChevronLeft, ChevronRight } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const ProjectPortfolioPage = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (lightboxOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [lightboxOpen]);

  const openLightbox = (project) => {
    setSelectedProject(project);
    setCurrentImageIndex(0);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setSelectedProject(null);
    setCurrentImageIndex(0);
  };

  const nextImage = () => {
    if (selectedProject && currentImageIndex < selectedProject.images.length - 1) {
      setCurrentImageIndex(currentImageIndex + 1);
    }
  };

  const prevImage = () => {
    if (currentImageIndex > 0) {
      setCurrentImageIndex(currentImageIndex - 1);
    }
  };

  const handleKeyPress = (e) => {
    if (!lightboxOpen) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') nextImage();
    if (e.key === 'ArrowLeft') prevImage();
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [lightboxOpen, currentImageIndex]);

  const projects = [
    {
      id: 1,
      name: 'Dubai Marina Towers',
      location: 'Dubai, UAE',
      year: '2023',
      category: 'High-Rise Residential',
      description: 'Premium exterior cladding for luxury residential towers featuring 3,000+ sq.m of Rome Travertine series.',
      images: [
        'https://images.unsplash.com/photo-1691425700573-5e2e6e4f6157?w=1200&q=80',
        'https://images.unsplash.com/photo-1619218070141-bcfeb8b93074?w=1200&q=80',
        'https://images.unsplash.com/photo-1615406020658-6c4b805f1f30?w=1200&q=80',
      ],
      specs: ['3,000 sq.m', 'Rome Travertine', '24-month project'],
    },
    {
      id: 2,
      name: 'Singapore Commercial Hub',
      location: 'Singapore',
      year: '2023',
      category: 'Commercial Complex',
      description: 'Stunning facade transformation with Greece Travertine for modern commercial architecture.',
      images: [
        'https://images.unsplash.com/photo-1619218070141-bcfeb8b93074?w=1200&q=80',
        'https://images.unsplash.com/photo-1614595737476-42487331b8a1?w=1200&q=80',
        'https://images.unsplash.com/photo-1691425700573-5e2e6e4f6157?w=1200&q=80',
      ],
      specs: ['2,500 sq.m', 'Greece Travertine', '18-month project'],
    },
    {
      id: 3,
      name: 'London Heritage Building',
      location: 'London, UK',
      year: '2022',
      category: 'Heritage Restoration',
      description: 'Sensitive restoration using Brick Pattern series to preserve architectural heritage while enhancing durability.',
      images: [
        'https://images.unsplash.com/photo-1615406020658-6c4b805f1f30?w=1200&q=80',
        'https://images.unsplash.com/photo-1771847572663-07ce9c200fc1?w=1200&q=80',
      ],
      specs: ['1,800 sq.m', 'Brick Pattern', '12-month project'],
    },
    {
      id: 4,
      name: 'Sydney Waterfront Residences',
      location: 'Sydney, Australia',
      year: '2023',
      category: 'Coastal Residential',
      description: 'Weather-resistant cladding solution for coastal properties with 50-year guarantee.',
      images: [
        'https://images.unsplash.com/photo-1614595737476-42487331b8a1?w=1200&q=80',
        'https://images.unsplash.com/photo-1589307694123-ddd3b855d598?w=1200&q=80',
        'https://images.unsplash.com/photo-1691425700573-5e2e6e4f6157?w=1200&q=80',
      ],
      specs: ['4,200 sq.m', 'Multiple Series', '30-month project'],
    },
    {
      id: 5,
      name: 'Tokyo Corporate Headquarters',
      location: 'Tokyo, Japan',
      year: '2024',
      category: 'Corporate Office',
      description: 'Modern corporate facade featuring custom-cut travertine patterns and sustainable MCM solutions.',
      images: [
        'https://images.unsplash.com/photo-1771847572663-07ce9c200fc1?w=1200&q=80',
        'https://images.unsplash.com/photo-1615406020658-6c4b805f1f30?w=1200&q=80',
      ],
      specs: ['3,500 sq.m', 'Custom Series', '20-month project'],
    },
    {
      id: 6,
      name: 'New York Luxury Hotel',
      location: 'New York, USA',
      year: '2024',
      category: 'Hospitality',
      description: 'Elegant exterior and lobby cladding combining multiple travertine series for premium hospitality experience.',
      images: [
        'https://images.unsplash.com/photo-1589307694123-ddd3b855d598?w=1200&q=80',
        'https://images.unsplash.com/photo-1619218070141-bcfeb8b93074?w=1200&q=80',
        'https://images.unsplash.com/photo-1614595737476-42487331b8a1?w=1200&q=80',
      ],
      specs: ['2,800 sq.m', 'Rome & Greece Series', '16-month project'],
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-black text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, white 10px, white 20px)',
          }}></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div
            className={`text-center transform transition-all duration-1000 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
          >
            <div className="inline-block px-4 py-2 bg-white text-black text-xs font-semibold tracking-wider mb-6">
              PROJECT PORTFOLIO
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">Global Projects</h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
              Showcasing excellence in MCM exterior applications across 120+ countries with 1500+ completed projects.
            </p>
            
            {/* Download Portfolio Button */}
            <button className="group px-10 py-5 bg-white text-black text-lg font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-3 mx-auto shadow-xl">
              <Download size={24} />
              <span>Download Project Portfolio</span>
            </button>
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="bg-gray-50 py-12 border-y-2 border-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-black mb-2">1500+</div>
              <div className="text-sm text-gray-600 font-medium">Projects Completed</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-black mb-2">120+</div>
              <div className="text-sm text-gray-600 font-medium">Countries Worldwide</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-black mb-2">50</div>
              <div className="text-sm text-gray-600 font-medium">Years Guarantee</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-black mb-2">100%</div>
              <div className="text-sm text-gray-600 font-medium">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {projects.map((project, index) => (
              <div
                key={project.id}
                onClick={() => openLightbox(project)}
                className={`group relative bg-white border-2 border-gray-200 hover:border-black transition-all duration-500 overflow-hidden transform cursor-pointer ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Project Image */}
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={project.images[0]}
                    alt={project.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 px-4 py-2 bg-white text-black text-xs font-bold">
                    {project.category}
                  </div>

                  {/* Image Count Indicator */}
                  {project.images.length > 1 && (
                    <div className="absolute top-4 right-4 px-3 py-1 bg-black/70 text-white text-xs font-semibold rounded-full">
                      {project.images.length} Photos
                    </div>
                  )}
                </div>

                {/* Project Details */}
                <div className="p-8">
                  <h3 className="text-3xl font-bold text-black mb-3">{project.name}</h3>
                  
                  <div className="flex items-center gap-6 mb-4 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <MapPin size={16} />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar size={16} />
                      <span>{project.year}</span>
                    </div>
                  </div>

                  <p className="text-gray-700 leading-relaxed mb-6">{project.description}</p>

                  {/* Specs */}
                  <div className="flex flex-wrap gap-2">
                    {project.specs.map((spec, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-gray-100 text-gray-800 text-xs font-medium border border-gray-300"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Hover Overlay - Click to View */}
                <div className="absolute inset-0 bg-black/90 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 flex items-center justify-center opacity-0 group-hover:opacity-100 pointer-events-none">
                  <div className="text-center text-white px-8">
                    <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center border-2 border-white rounded-full">
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                      </svg>
                    </div>
                    <p className="text-lg font-semibold">Click to View Gallery</p>
                    <p className="text-sm text-gray-300 mt-2">{project.images.length} images</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Lightbox Modal */}
      {lightboxOpen && selectedProject && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center">
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 z-50 w-12 h-12 flex items-center justify-center bg-white/10 hover:bg-white/20 text-white rounded-full transition-all"
          >
            <X size={24} />
          </button>

          {/* Image Counter */}
          <div className="absolute top-6 left-6 z-50 px-4 py-2 bg-white/10 text-white text-sm font-semibold rounded-full">
            {currentImageIndex + 1} / {selectedProject.images.length}
          </div>

          {/* Previous Button */}
          {currentImageIndex > 0 && (
            <button
              onClick={prevImage}
              className="absolute left-6 z-50 w-12 h-12 flex items-center justify-center bg-white/10 hover:bg-white/20 text-white rounded-full transition-all"
            >
              <ChevronLeft size={32} />
            </button>
          )}

          {/* Next Button */}
          {currentImageIndex < selectedProject.images.length - 1 && (
            <button
              onClick={nextImage}
              className="absolute right-6 z-50 w-12 h-12 flex items-center justify-center bg-white/10 hover:bg-white/20 text-white rounded-full transition-all"
            >
              <ChevronRight size={32} />
            </button>
          )}

          {/* Main Image */}
          <div className="max-w-6xl max-h-[90vh] mx-auto px-20">
            <img
              src={selectedProject.images[currentImageIndex]}
              alt={`${selectedProject.name} - Image ${currentImageIndex + 1}`}
              className="w-full h-full object-contain"
            />
          </div>

          {/* Project Info Below Image */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-8">
            <div className="max-w-4xl mx-auto text-white text-center">
              <h3 className="text-2xl font-bold mb-2">{selectedProject.name}</h3>
              <p className="text-sm text-gray-300">{selectedProject.location} • {selectedProject.year}</p>
            </div>
          </div>

          {/* Thumbnail Strip */}
          {selectedProject.images.length > 1 && (
            <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 flex gap-2 bg-black/50 p-2 rounded-lg">
              {selectedProject.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  className={`w-16 h-16 overflow-hidden border-2 transition-all ${
                    idx === currentImageIndex ? 'border-white' : 'border-transparent opacity-50 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* CTA Section */}
      <section className="py-20 bg-black text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Start Your Project?</h2>
          <p className="text-xl text-gray-400 mb-8">
            Join 1500+ successful projects worldwide. Let's bring your vision to life with CLADOVA MCM.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-10 py-5 bg-white text-black text-lg font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105">
              Contact Us
            </button>
            <button className="px-10 py-5 border-2 border-white text-white hover:bg-white hover:text-black text-lg font-bold transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 mx-auto sm:mx-0">
              <Download size={20} />
              <span>Download Portfolio</span>
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProjectPortfolioPage;

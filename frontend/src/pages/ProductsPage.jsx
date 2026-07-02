import React, { useState, useEffect } from 'react';
import { Search, Grid3x3, ChevronDown } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { productSeries } from '../data/productSeries';

const ProductsPage = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedSeries, setSelectedSeries] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const filteredSeries = selectedSeries === 'all' 
    ? productSeries 
    : productSeries.filter(s => s.id === parseInt(selectedSeries));

  const searchFilteredSeries = searchQuery
    ? filteredSeries.filter(series => 
        series.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        series.models.some(model => model.name.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : filteredSeries;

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
              PRODUCT GALLERY
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">Our Collections</h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
              Explore our complete range of modified clay materials across {productSeries.length} distinctive series.
            </p>
            
            {/* Download Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="group px-6 py-3 bg-white text-black text-base font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span>Image Gallery</span>
              </button>
              <button className="group px-6 py-3 bg-white text-black text-base font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span>Master Catalog</span>
              </button>
              <button className="group px-6 py-3 border-2 border-white text-white hover:bg-white hover:text-black text-base font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span>Specification Data Sheet</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Filters & Search */}
      <section className="sticky top-[72px] z-40 bg-white border-b-2 border-black shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Search Bar */}
            <div className="relative w-full lg:w-96">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search series or models..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 focus:border-black outline-none transition-all"
              />
            </div>

            {/* Series Filter */}
            <div className="relative">
              <select
                value={selectedSeries}
                onChange={(e) => setSelectedSeries(e.target.value)}
                className="appearance-none px-6 py-3 pr-10 border-2 border-gray-300 bg-white cursor-pointer hover:border-black transition-all font-medium"
              >
                <option value="all">All Series ({productSeries.length})</option>
                {productSeries.map(series => (
                  <option key={series.id} value={series.id}>{series.name}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" size={20} />
            </div>
          </div>
        </div>
      </section>

      {/* Product Series Gallery */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          {searchFilteredSeries.length > 0 ? (
            <div className="space-y-24">
              {searchFilteredSeries.map((series, seriesIndex) => (
                <div
                  key={series.id}
                  className={`transform transition-all duration-1000 ${
                    isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                  }`}
                  style={{ transitionDelay: `${seriesIndex * 100}ms` }}
                >
                  {/* Series Header */}
                  <div className="mb-12">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h2 className="text-4xl font-bold text-black mb-2">{series.name}</h2>
                        <p className="text-lg text-gray-600">{series.description}</p>
                      </div>
                      <div className="px-4 py-2 bg-black text-white text-sm font-semibold">
                        {series.models.length} Models
                      </div>
                    </div>
                    <div className="h-1 w-24 bg-black"></div>
                  </div>

                  {/* Models Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {series.models.map((model, modelIndex) => (
                      <div
                        key={modelIndex}
                        className="group relative overflow-hidden bg-white border-2 border-gray-200 hover:border-black transition-all duration-500 transform hover:scale-105 cursor-pointer"
                      >
                        {/* Model Image */}
                        <div className="aspect-square overflow-hidden bg-gray-100">
                          <img
                            src={model.image}
                            alt={model.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          />
                        </div>

                        {/* Model Name */}
                        <div className="p-6">
                          <h3 className="text-lg font-bold text-black group-hover:text-gray-700 transition-colors">
                            {model.name}
                          </h3>
                          <p className="text-xs text-gray-500 mt-1">{series.name}</p>
                        </div>

                        {/* Hover Overlay */}
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-500"></div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <Grid3x3 className="mx-auto mb-4 text-gray-400" size={64} />
              <h3 className="text-2xl font-bold text-black mb-2">No series found</h3>
              <p className="text-gray-600">Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-black text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Download Complete Documentation</h2>
          <p className="text-xl text-gray-400 mb-8">
            Get detailed specifications, installation guides, and application details for all our products.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-10 py-5 bg-white text-black text-lg font-medium hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span>Download Master Catalog</span>
            </button>
            <button className="px-10 py-5 border-2 border-white text-white hover:bg-white hover:text-black text-lg font-medium transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span>Specification Chart</span>
            </button>
          </div>
          <p className="text-sm text-gray-500 mt-6">Master Catalog: 24.5 MB • Specification Chart: 3.2 MB • Updated January 2025</p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProductsPage;
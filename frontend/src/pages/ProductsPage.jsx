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

  const filteredSeries =
    selectedSeries === 'all'
      ? productSeries
      : productSeries.filter((s) => s.id === parseInt(selectedSeries));

  const searchFilteredSeries = searchQuery
    ? filteredSeries.filter(
        (series) =>
          series.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          series.models.some((model) =>
            model.name.toLowerCase().includes(searchQuery.toLowerCase())
          )
      )
    : filteredSeries;

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <section className="relative pt-32 pb-20 bg-black text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'repeating-linear-gradient(0deg, transparent, transparent 2px, white 2px, white 4px)',
            }}
          />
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

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              Our Collections
            </h1>

            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
              Explore our complete range of modified clay materials across {productSeries.length} distinctive series.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#products-gallery"
                className="group px-6 py-3 bg-white text-black text-base font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
              >
                <span>Image Gallery</span>
              </a>

              <a
                href="/master-catalog.pdf"
                download="CLADOVA_Master_Catalog.pdf"
                className="group px-6 py-3 bg-white text-black text-base font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
              >
                <span>Master Catalog</span>
              </a>

              <a
                href="#specs"
                className="group px-6 py-3 border-2 border-white text-white hover:bg-white hover:text-black text-base font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
              >
                <span>Specification Data Sheet</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="sticky top-[72px] z-40 bg-white border-b-2 border-black shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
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

            <div className="relative">
              <select
                value={selectedSeries}
                onChange={(e) => setSelectedSeries(e.target.value)}
                className="appearance-none px-6 py-3 pr-10 border-2 border-gray-300 bg-white cursor-pointer hover:border-black transition-all font-medium"
              >
                <option value="all">All Series ({productSeries.length})</option>
                {productSeries.map((series) => (
                  <option key={series.id} value={series.id}>
                    {series.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" size={20} />
            </div>
          </div>
        </div>
      </section>

      <section id="products-gallery" className="py-20 bg-gray-50">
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
                    <div className="h-1 w-24 bg-black" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {series.models.map((model, modelIndex) => (
                      <div
                        key={modelIndex}
                        className="group relative overflow-hidden bg-white border-2 border-gray-200 hover:border-black transition-all duration-500 transform hover:scale-105 cursor-pointer"
                      >
                        <div className="aspect-square overflow-hidden bg-gray-100">
                          <img
                            src={model.image}
                            alt={model.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          />
                        </div>

                        <div className="p-6">
                          <h3 className="text-lg font-bold text-black group-hover:text-gray-700 transition-colors">
                            {model.name}
                          </h3>
                          <p className="text-xs text-gray-500 mt-1">{series.name}</p>
                        </div>

                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-500" />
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

      <section id="specs" className="py-20 bg-black text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Download Complete Documentation
          </h2>

          <p className="text-xl text-gray-400 mb-8">
            Get detailed specifications, installation guides, and application details for all our products.
          </p>

          <a
            href="/master-catalog.pdf"
            download="CLADOVA_Master_Catalog.pdf"
            className="inline-flex px-10 py-5 bg-white text-black text-lg font-medium hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 items-center justify-center"
          >
            Download Master Catalog
          </a>

          <p className="text-sm text-gray-500 mt-6">
            Master Catalog • Updated 2026–2027
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProductsPage;
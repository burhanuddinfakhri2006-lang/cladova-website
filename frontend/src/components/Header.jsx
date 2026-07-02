import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isProductsPage = location.pathname === '/products';
  const isContactPage = location.pathname === '/contact';
  const isPortfolioPage = location.pathname === '/portfolio';

  const navItems = (isProductsPage || isContactPage || isPortfolioPage)
    ? [
        { name: 'Home', path: '/' },
        { name: 'Products', path: '/products' },
        { name: 'Portfolio', path: '/portfolio' },
        { name: 'Contact Us', path: '/contact' },
      ]
    : [
        { name: 'Products', path: '/products' },
        { name: 'Specs', path: '#specs' },
        { name: 'Benefits', path: '#benefits' },
        { name: 'Design', path: '#design' },
        { name: 'Applications', path: '#applications' },
        { name: 'Certifications', path: '#certifications' },
      ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="text-2xl font-bold tracking-wider text-black">
              CLADOVA
            </div>
            <div className="hidden md:block text-xs text-gray-600 border-l-2 border-gray-300 pl-3">
              By Phomi
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              item.path.startsWith('#') ? (
                <a
                  key={item.name}
                  href={item.path}
                  className="text-sm font-medium text-gray-800 hover:text-black transition-colors duration-300 relative group"
                >
                  {item.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black transition-all duration-300 group-hover:w-full"></span>
                </a>
              ) : (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`text-sm font-medium transition-colors duration-300 relative group ${
                    location.pathname === item.path ? 'text-black' : 'text-gray-800 hover:text-black'
                  }`}
                >
                  {item.name}
                  <span className={`absolute bottom-0 left-0 h-0.5 bg-black transition-all duration-300 ${
                    location.pathname === item.path ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}></span>
                </Link>
              )
            ))}
          </nav>

          {/* CTA Button */}
          <Link to="/contact" className="hidden md:block px-6 py-2.5 bg-black text-white text-sm font-medium hover:bg-gray-800 transition-all duration-300 transform hover:scale-105">
            Contact Us
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-black"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-4">
            {navItems.map((item) => (
              item.path.startsWith('#') ? (
                <a
                  key={item.name}
                  href={item.path}
                  className="block text-sm font-medium text-gray-800 hover:text-black transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </a>
              ) : (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`block text-sm font-medium transition-colors ${
                    location.pathname === item.path ? 'text-black' : 'text-gray-800 hover:text-black'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              )
            ))}
            <Link to="/contact" className="w-full px-6 py-2.5 bg-black text-white text-sm font-medium hover:bg-gray-800 transition-all text-center block">
              Contact Us
            </Link>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;

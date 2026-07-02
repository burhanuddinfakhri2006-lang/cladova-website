import React from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  const footerLinks = {
    Products: ['Travertine Surfaces', 'Wall Cladding', 'Floor Tiles', 'Custom Solutions'],
    Company: ['About Us', 'Our Story', 'Certifications', 'Contact'],
    Resources: ['Technical Specs', 'Installation Guide', 'Care & Maintenance', 'Downloads'],
    Support: ['FAQs', 'Warranty', 'Returns', 'Showrooms'],
  };

  return (
    <footer className="relative bg-black text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-16">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="text-3xl font-bold mb-4">CLADOVA</div>
            <p className="text-gray-400 leading-relaxed mb-6">
              Masterfully crafted modified clay materials. Shape it your way with limitless possibilities.
            </p>
            {/* Social Links */}
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 flex items-center justify-center border border-gray-700 hover:bg-white hover:text-black transition-all duration-300">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center border border-gray-700 hover:bg-white hover:text-black transition-all duration-300">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center border border-gray-700 hover:bg-white hover:text-black transition-all duration-300">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center border border-gray-700 hover:bg-white hover:text-black transition-all duration-300">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-bold mb-4 text-white">{title}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-white transition-colors duration-300 text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <div className="border-t border-gray-800 pt-12 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 flex items-center justify-center bg-white text-black flex-shrink-0">
                <Mail size={20} />
              </div>
              <div>
                <div className="text-sm text-gray-400 mb-2">Email</div>
                <a href="mailto:info@cladova.com" className="text-white hover:text-gray-300 transition-colors block">
                  info@cladova.com
                </a>
                <a href="mailto:yncgloballtd@gmail.com" className="text-white hover:text-gray-300 transition-colors block mt-1">
                  yncgloballtd@gmail.com
                </a>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 flex items-center justify-center bg-white text-black flex-shrink-0">
                <Phone size={20} />
              </div>
              <div>
                <div className="text-sm text-gray-400 mb-2">Phone</div>
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="text-gray-400">East Africa:</span>
                    <a href="tel:+254781148510" className="text-white hover:text-gray-300 transition-colors ml-2">
                      +254 781 148 510
                    </a>
                  </div>
                  <div>
                    <span className="text-gray-400">South East Asia:</span>
                    <a href="tel:+66649643782" className="text-white hover:text-gray-300 transition-colors ml-2">
                      +66 64 964 3782
                    </a>
                  </div>
                  <div>
                    <span className="text-gray-400">Middle East:</span>
                    <a href="tel:+971501764054" className="text-white hover:text-gray-300 transition-colors ml-2">
                      +971 50 176 4054
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-sm text-gray-400">
            © 2025 CLADOVA. All rights reserved.
          </div>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

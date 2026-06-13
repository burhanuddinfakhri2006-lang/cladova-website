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
            <div className="text-sm text-gray-400 mb-6">By Phomi Holding</div>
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 flex items-center justify-center bg-white text-black">
                <Mail size={20} />
              </div>
              <div>
                <div className="text-sm text-gray-400 mb-1">Email</div>
                <div className="text-white">contact@cladova.com</div>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 flex items-center justify-center bg-white text-black">
                <Phone size={20} />
              </div>
              <div>
                <div className="text-sm text-gray-400 mb-1">Phone</div>
                <div className="text-white">+1 (555) 123-4567</div>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 flex items-center justify-center bg-white text-black">
                <MapPin size={20} />
              </div>
              <div>
                <div className="text-sm text-gray-400 mb-1">Location</div>
                <div className="text-white">Global Headquarters</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-sm text-gray-400">
            © 2025 CLADOVA by Phomi Holding. All rights reserved.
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

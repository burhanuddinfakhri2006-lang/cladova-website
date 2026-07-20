import React from 'react';
import { Download } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const ProjectPortfolioPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <section className="min-h-screen bg-black text-white flex items-center justify-center px-6 pt-24">
        <div className="max-w-4xl mx-auto text-center">

          <div className="inline-block px-5 py-2 border border-white/60 text-xs font-bold tracking-[0.25em] mb-6">
            PROJECT PORTFOLIO
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            CLADOVA Project Portfolio
          </h1>

          <p className="text-lg md:text-xl text-gray-300 mb-10">
            Download our complete CLADOVA MCM project application portfolio.
          </p>

          <a
            href="/CLADOVA-project-portfolio.pdf"
            download="CLADOVA_project_portfolio.pdf"
            className="inline-flex items-center gap-4 bg-white text-black px-10 py-6 text-xl font-bold rounded hover:bg-gray-200 transition-all duration-300"
          >
            <Download size={28} />
            <span>Download Project Portfolio</span>
          </a>

        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProjectPortfolioPage;
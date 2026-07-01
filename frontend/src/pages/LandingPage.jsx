import React, { useEffect, useRef, useState } from 'react';
import Hero from '../components/Hero';
import ProductSpecs from '../components/ProductSpecs';
import Benefits from '../components/Benefits';
import DesignFeatures from '../components/DesignFeatures';
import Applications from '../components/Applications';
import Certifications from '../components/Certifications';
import InfiniteScroll from '../components/InfiniteScroll';
import Header from '../components/Header';
import Footer from '../components/Footer';
import VideoSection from '../components/VideoSection';

const LandingPage = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative bg-white">
      <Header />
      <Hero scrollY={scrollY} />
      <ProductSpecs scrollY={scrollY} />
      <Benefits scrollY={scrollY} />
      <DesignFeatures scrollY={scrollY} />
      <Applications scrollY={scrollY} />
      <Certifications scrollY={scrollY} />
      <InfiniteScroll />
      <VideoSection />
      <Footer />
    </div>
  );
};

export default LandingPage;

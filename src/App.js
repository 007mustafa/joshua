import React from 'react';
import './App.css';
import HeroSection from './components/HeroSection';
import FeaturedSection from './components/FeaturedSection';
import ArtGallerySection from './components/ArtGallerySection';
import BackgroundImageSection from './components/Desc';
import Footer from './components/footer';

function App() {
  return (
    <div className="app-wrapper">
      <HeroSection />
      <FeaturedSection />
      <ArtGallerySection />
      <BackgroundImageSection />
      <Footer />
    </div>
  );
}

export default App;

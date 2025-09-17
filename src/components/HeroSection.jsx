import React, { useEffect, useRef } from 'react';
import './HeroSection.css';

const HeroSection = () => {
  const parallaxRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (parallaxRef.current) {
        const offset = window.pageYOffset;
        parallaxRef.current.style.transform = `translateY(${offset * 0.4}px)`;
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="hero-section">
      {/* Background Image */}
      <div
        ref={parallaxRef}
        className="parallax-bg"
        style={{
          backgroundImage: "url('/images/bg.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      ></div>

      {/* Black transparent overlay */}
      <div className="black-overlay"></div>

      {/* Content */}
      <div className="hero-content">
        <h1 className="hero-title">Joshua Tackett</h1>
        <p className="hero-subtitle">Dive into a world of adventure, mystery, and unforgettable characters.</p>
      </div>
    </section>
  );
};

export default HeroSection;

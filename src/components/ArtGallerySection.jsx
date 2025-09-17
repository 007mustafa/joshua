import React, { useState } from 'react';
import './ArtGallerySection.css';

const artImages = [
  // First Row
  { src: '/images/josh.jpeg', size: 'img1', description: 'Abstract vision of chaos and creativity.' },
  { src: '/images/superma.jpg', size: 'img2', description: 'Superhero inspiration.' },
  { src: '/images/superman2.jpg', size: 'img3', description: 'Cosmic landscape.' },
  { src: '/images/superma.jpg', size: 'img2-second', description: 'Superhero inspiration continued.' },
  
  // Second Row - Modified sequence
  { src: '/images/superman2.jpg', size: 'img1-row2-wide', description: 'Second abstract vision.' },
  { src: '/images/superma.jpg', size: 'img2-row2', description: 'More superhero art.' },
  { src: '/images/josh.jpeg', size: 'img3-row2', description: 'Another cosmic view.' },
  { src: '/images/superma.jpg', size: 'img2-second-row2', description: 'Final superhero piece.' },
];

const ArtGallerySection = () => {
  const [flipped, setFlipped] = useState(null);

  const handleFlip = (index) => {
    setFlipped(flipped === index ? null : index); // toggle
  };

  return (
    <section className="art-gallery-section">
      <h2 className="gallery-title">Art Gallery</h2>
      <div className="gallery-box">
        {/* First Gallery Row */}
        <div className="masonry-grid">
          {artImages.slice(0, 4).map((img, index) => (
            <div
              key={index}
              className={`masonry-item ${img.size} ${flipped === index ? 'flipped' : ''}`}
              onClick={() => handleFlip(index)}
            >
              <div className="card-inner">
                <div className="card-front">
                  <img src={img.src} alt={`Art ${index + 1}`} />
                </div>
                <div className="card-back">
                  <p>{img.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Second Gallery Row */}
        <div className="masonry-grid masonry-grid-second">
          {artImages.slice(4).map((img, index) => (
            <div
              key={index + 4}
              className={`masonry-item ${img.size} ${flipped === index + 4 ? 'flipped' : ''}`}
              onClick={() => handleFlip(index + 4)}
            >
              <div className="card-inner">
                <div className="card-front">
                  <img src={img.src} alt={`Art ${index + 5}`} />
                </div>
                <div className="card-back">
                  <p>{img.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ArtGallerySection;
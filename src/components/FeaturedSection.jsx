import React from 'react';
import './FeaturedSection.css'; // Make sure this file exists

const characters = [
  {
    name: 'Kara',
    image: '/images/josh.jpeg',
    description: 'Goddess of Mischief and Mayhem',
  },
  {
    name: 'Shadow Blade',
    image: '/images/josh.jpeg',
    description: 'A mysterious ninja warrior from the dark realm.',
  },
  {
    name: 'Flare',
    image: '/images/josh.jpeg',
    description: 'A fire mage with a burning passion for justice.',
  },
];

const CharacterSection = () => {
  return (
    <section
      className="character-section"
      style={{
        backgroundImage: "url('/images/green.jpg')", // ✅ make sure sky2.jpg is in public/images
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
      }}
    >
      <h2 className="section-title">Meet the Characters</h2>
      <div className="character-grid">
        {characters.map((char, index) => (
          <div className="character-card" key={index}>
            <img src={char.image} alt={char.name} className="character-image" />
            <h3>{char.name}</h3>
            <p>{char.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CharacterSection;

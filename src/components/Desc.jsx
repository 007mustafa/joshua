import React from 'react';

const BackgroundImageSection = () => {
  const styles = {
    section: {
      position: 'relative',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      padding: '80px 20px',
      background: 'linear-gradient(135deg, #000000, #001a00, #003300)', // Same as gallery
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
    },
    overlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'transparent', // Removed overlay since no background image
      zIndex: 1,
    },
    container: {
      position: 'relative',
      zIndex: 2,
      maxWidth: '600px',
      padding: '40px',
      background: 'linear-gradient(135deg, rgba(0, 26, 0, 0.9), rgba(0, 51, 0, 0.8))',
      borderRadius: '15px',
      border: '2px solid rgba(0, 255, 136, 0.3)',
      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.5), inset 0 0 20px rgba(0, 255, 136, 0.1)',
      backdropFilter: 'blur(10px)',
      marginLeft: 250, // Keeps it on the left side
    },
    title: {
      fontSize: '2.5rem',
      marginBottom: '20px',
      background: 'linear-gradient(45deg, #00ff88, #00ffcc, #88ff88)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      fontFamily: "'Orbitron', sans-serif",
      textShadow: '0 0 20px rgba(0, 255, 136, 0.5)',
      lineHeight: '1.2',
    },
    subtitle: {
      fontSize: '1.2rem',
      color: '#00ff88',
      marginBottom: '30px',
      fontFamily: "'Orbitron', sans-serif",
      fontWeight: '300',
      letterSpacing: '1px',
    },
    description: {
      fontSize: '1rem',
      color: '#ffffff',
      lineHeight: '1.6',
      marginBottom: '30px',
      fontFamily: 'Arial, sans-serif',
    },
    button: {
      padding: '12px 30px',
      background: 'linear-gradient(45deg, #00ff88, #00ffcc)',
      color: '#000000',
      border: 'none',
      borderRadius: '25px',
      fontSize: '1rem',
      fontWeight: 'bold',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      fontFamily: "'Orbitron', sans-serif",
      textTransform: 'uppercase',
      letterSpacing: '1px',
    },
    buttonHover: {
      transform: 'translateY(-2px)',
      boxShadow: '0 10px 20px rgba(0, 255, 136, 0.4)',
    },
  };

  return (
    <section style={styles.section}>
      <div style={styles.container}>
        <h2 style={styles.title}>Creative Vision</h2>
        <p style={styles.subtitle}>Exploring Digital Artistry</p>
        <p style={styles.description}>
          Immerse yourself in a world where technology meets imagination. Our digital art collection 
          showcases the perfect blend of traditional artistic principles with cutting-edge digital techniques, 
          creating visually stunning pieces that push the boundaries of creative expression.
        </p>
        <p style={styles.description}>
          Each piece tells a unique story, crafted with passion and precision to evoke emotion and 
          inspire wonder. From abstract compositions to detailed character designs, our gallery 
          represents the evolution of art in the digital age.
        </p>
        <button 
          style={styles.button}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 10px 20px rgba(0, 255, 136, 0.4)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0px)';
            e.target.style.boxShadow = 'none';
          }}
        >
          Explore More
        </button>
      </div>
    </section>
  );
};

export default BackgroundImageSection;
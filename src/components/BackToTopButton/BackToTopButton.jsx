// ✅ BackToTopButton.js
import React, { useEffect, useState } from 'react';
import { FaArrowUp } from 'react-icons/fa'; // Make sure this is correct

const BackToTopButton = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    visible && (
      <button onClick={scrollToTop} style={styles.button}>
        <FaArrowUp style={styles.icon} />
      </button>
    )
  );
};

const styles = {
  button: {
    position: 'fixed',
    bottom: '30px',
    right: '30px',
    backgroundColor: '#000000',
    color: '#fff',
    border: '1px solid #fff',
    borderRadius: '50%',
    padding: '12px',
    cursor: 'pointer',
    boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
    zIndex: 1000,
  },
  icon: {
    fontSize: '20px',
  },
};

export default BackToTopButton; 

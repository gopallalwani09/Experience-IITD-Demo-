import { useState, useEffect } from 'react';
import heroImg from '../assets/hero2.png';

export default function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      // Only calculate scroll parallax while the hero is visible to save performance
      if (window.scrollY < window.innerHeight) {
        setScrollY(window.scrollY);
      }
    };

    // Use passive: true for better scroll performance
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMouseMove = (e) => {
    // Keep the subtle mouse movement if desired
    const x = (window.innerWidth / 2 - e.clientX) / 40;
    const y = (window.innerHeight / 2 - e.clientY) / 40;
    setMousePos({ x, y });
  };

  return (
    <div className="hero" id="home" onMouseMove={handleMouseMove}>
      {/* Background glow moves down the fastest to look the furthest away */}
      <div 
        className="hero-glow"
        style={{ 
          transform: `translate(-50%, -50%) translateY(${scrollY * 0.6}px)` 
        }}
      ></div>

      <div 
        className="hero-content"
        style={{ 
          // Scroll pushes text down at 45% speed, plus mouse movement
          transform: `translate(${mousePos.x * 0.8}px, calc(${mousePos.y * 0.8}px + ${scrollY * 0.45}px))`,
          // Smoothly fade out the text as it scrolls away
          opacity: Math.max(1 - scrollY / 400, 0)
        }}
      >
        <h1>EXPERIENCE IITD</h1>
        <h2>AN INITIATIVE BY </h2>          
        <h2 className='hero-line2'>ACADEMIC OUTREACH & NEW INITIATIVES </h2>          
      </div>

      <img 
        src={heroImg} 
        alt="IIT Delhi Campus" 
        className="hero-image" 
        style={{ 
          // Image moves down at 15% speed (staying relatively anchored)
          transform: `translate(${mousePos.x * -0.5}px, calc(${mousePos.y * -0.5}px + ${scrollY * 0.15}px)) scale(1.02)` 
        }}
      />
      
      <div className="hero-bottom-fade"></div>
    </div>
  );
}
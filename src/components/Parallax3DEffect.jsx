import React, { useEffect, useRef } from 'react';

const Parallax3DEffect = () => {
  const parallaxRef = useRef(null);

  useEffect(() => {
    // Mouse move 3D tilt effect
    const handleMouseMove = (e) => {
      const sections = document.querySelectorAll('.parallax-section');
      const mouseX = (e.clientX / window.innerWidth) - 0.5;
      const mouseY = (e.clientY / window.innerHeight) - 0.5;
      
      sections.forEach((section, index) => {
        const speed = 0.05 * (index + 1);
        const rotateX = mouseY * 10 * speed;
        const rotateY = mouseX * 10 * speed;
        section.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
      });
      
      // Hero text 3D effect
      const heroName = document.querySelector('.hero-name');
      if (heroName) {
        const moveX = mouseX * 20;
        const moveY = mouseY * 20;
        heroName.style.transform = `translateX(${moveX}px) translateY(${moveY}px) translateZ(30px)`;
      }
      
      // Floating elements effect
      const floatingElements = document.querySelectorAll('.stat-item, .lang-item, .exp-item');
      floatingElements.forEach((el, i) => {
        const speed = 0.02 * (i % 5 + 1);
        const x = mouseX * 30 * speed;
        const y = mouseY * 30 * speed;
        el.style.transform = `translateX(${x}px) translateY(${y}px) rotateX(${mouseY * 5}deg) rotateY(${mouseX * 5}deg)`;
      });
    };
    
    // Parallax scroll effect
    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      const parallaxElements = document.querySelectorAll('.parallax-bg');
      
      parallaxElements.forEach((el, index) => {
        const speed = 0.3 + (index * 0.1);
        el.style.transform = `translateY(${scrolled * speed}px)`;
      });
      
      // Fade and scale elements on scroll
      const reveals = document.querySelectorAll('.reveal');
      reveals.forEach((el) => {
        const windowHeight = window.innerHeight;
        const revealTop = el.getBoundingClientRect().top;
        const revealPoint = 150;
        
        if (revealTop < windowHeight - revealPoint) {
          el.classList.add('visible');
          el.style.transform = 'scale(1)';
        }
      });
    };
    
    document.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial call
    
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  
  return null;
};

export default Parallax3DEffect;
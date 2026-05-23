import React, { useEffect } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Ticker from './components/Ticker';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Hackathons from './components/Hackathons';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Parallax3DEffect from './components/Parallax3DEffect';
import ThreeDCubeBackground from './components/3DCubeBackground';
// import CustomCursor from './components/CustomCursor';
import SimpleCursor from './components/SimpleCursor';   


function App() {
  useEffect(() => {
    // Scroll reveal with 3D effect
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          entry.target.style.transform = 'translateZ(30px) scale(1)';
          entry.target.style.opacity = '1';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -100px 0px' });
    
    reveals.forEach(el => observer.observe(el));
    
    return () => observer.disconnect();
  }, []);

  return (
    <div className="App">
      {/* <CustomCursor /> */}
      <SimpleCursor />
      <Parallax3DEffect />
      <ThreeDCubeBackground />
      <Navbar />
      <Hero />
      <Ticker />
      <About />
      <Skills />
      <Experience />
      <Hackathons />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
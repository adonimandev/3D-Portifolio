import React from 'react';

const Hero = () => {
  return (
    <section id="hero" className="parallax-section">
      <div className="hero-bg parallax-bg parallax-layer-1"></div>
      <div className="hero-grid-lines parallax-bg parallax-layer-2"></div>

      <div className="hero-eyebrow">Full Stack · AI/ML · App Developer · Ethiopia</div>

      <h1 className="hero-name">
        Building<br />the <em>Future</em><br />of Tech
      </h1>

      <p className="hero-tagline">
        4+ years crafting intelligent systems, scalable architectures,<br />
        and award-winning products across Ethiopia and beyond.
      </p>

      <div className="hero-cta-row">
        <a href="#experience" className="btn-primary">View Work</a>
        <a href="#contact" className="btn-outline">Get in Touch</a>
      </div>

      <div className="hero-scroll-hint">Scroll to explore</div>
    </section>
  );
};

export default Hero;
import React from 'react';

const Experience = () => {
  const experiences = [
    {
      year: '2025 — Present',
      title: 'AI Developer — Ethiopia National AI Initiative',
      desc: "Contributing to large-scale AI research and development projects shaping Ethiopia's national technology strategy. Building intelligent systems with real-world impact for millions of citizens.",
      badge: 'National Scale'
    },
    {
      year: '2023 — Present',
      title: 'Security Systems Dev — INSA',
      desc: "Working with Ethiopia's Information Network Security Agency to develop and reinforce secure digital infrastructure. Specializing in network security, data protection, and resilient system architecture.",
      badge: 'Government'
    },
    {
      year: '2023 — Present',
      title: 'Full Stack Developer & Team Lead',
      desc: 'Leading a team of 15+ professional developers across multiple product lines. Overseeing architecture decisions, code reviews, and delivery of enterprise-grade applications.',
      badge: 'Leadership'
    },
    {
      year: '2025 — Present',
      title: 'AI Startup Founder — ALX Cohort',
      desc: 'Founded and launched an AI startup through the ALX Africa accelerator. Developed an AI-powered product from ideation to deployment, winning recognition at the Mint and ALX AI Startup competitions.',
      badge: 'Startup · Award Winner'
    }
  ];

  return (
    <section id="experience">
      <div className="reveal">
        <div className="section-label">Experience</div>
        <h2 className="section-title">Where I've <em>Worked</em></h2>
      </div>

      <div className="exp-grid reveal" style={{ transitionDelay: '0.15s' }}>
        {experiences.map((exp, index) => (
          <div key={index} className="exp-item">
            <div className="exp-year">{exp.year}</div>
            <h3 className="exp-title">{exp.title}</h3>
            <p className="exp-desc">{exp.desc}</p>
            <span className="exp-badge">{exp.badge}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
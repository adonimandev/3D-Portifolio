import React from 'react';

const About = () => {
  const stats = [
    { num: '4+', label: 'Years Experience' },
    { num: '20+', label: 'Hackathons' },
    { num: '15+', label: 'Professionals Led' },
    { num: '13', label: 'Languages Mastered' }
  ];

  return (
    <section id="about">
      <div className="reveal">
        <div className="section-label">About</div>
        <h2 className="about-title">
          Developer.<br /><em>Innovator.</em><br />Problem Solver.
        </h2>
        <p className="about-body">
          A passionate full stack developer and AI/ML engineer based in Ethiopia, with over 4 years of experience building intelligent, scalable, and impactful digital products. From enterprise web platforms to cutting-edge AI systems, the work spans industries and technologies — always with a focus on excellence.
        </p>
        <p className="about-body" style={{ marginTop: '1rem' }}>
          Currently contributing to AI development at Ethiopia level and working with INSA — the Information Network Security Agency — pushing the boundaries of what technology can achieve in East Africa.
        </p>
      </div>

      <div className="stats-grid reveal" style={{ transitionDelay: '0.2s' }}>
        {stats.map((stat, index) => (
          <div key={index} className="stat-item mouse-3d">
            <div className="stat-num">{stat.num}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default About;
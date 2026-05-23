import React from 'react';

const Hackathons = () => {
  const hackathons = [
    { name: 'Mint Hackathon', meta: 'Ethiopia · AI & Innovation Track', won: 'Finalist' },
    { name: 'ALX AI Startup Competition', meta: 'Pan-Africa · Startup Track', won: 'Finalist' },
    { name: 'National Cybersecurity Challenge', meta: 'Ethiopia · INSA Sponsored', won: 'Top Finalist' },
    { name: 'Full Stack Development Sprint', meta: 'Regional · Web Platform Track', won: 'Winner' },
    { name: 'ML Model Challenge', meta: 'Online · Computer Vision', won: 'Winner' },
    { name: 'Mobile App Hackathon', meta: 'Africa · Flutter & React Native', won: 'Winner' },
    { name: '20+ Total Competitions', meta: 'Local · Regional · International', won: 'Majority Won' }
  ];

  return (
    <section id="hackathons">
      <div className="reveal">
        <div className="section-label">Competitions</div>
        <h2 className="section-title">Hackathons &amp; <em>Victories</em></h2>
      </div>

      <div className="hack-list reveal" style={{ transitionDelay: '0.1s' }}>
        {hackathons.map((hack, index) => (
          <div key={index} className="hack-item">
            <div>
              <div className="hack-name">{hack.name}</div>
              <div className="hack-meta">{hack.meta}</div>
            </div>
            <span className="hack-won">{hack.won}</span>
          </div>
        ))}
      </div>

      <div className="reveal" style={{ marginTop: '3rem', transitionDelay: '0.3s' }}>
        <p style={{ fontFamily: 'var(--serif)', fontSize: '1.1rem', fontStyle: 'italic', color: 'var(--text-muted)', maxWidth: '600px' }}>
          "Competing is not just about winning — it's about proving what's possible when skill meets urgency."
        </p>
        <div style={{ marginTop: '1rem', width: '60px', height: '1px', background: 'var(--gold)' }}></div>
      </div>
    </section>
  );
};

export default Hackathons;
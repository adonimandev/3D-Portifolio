import React from 'react';

const Contact = () => {
  return (
    <section id="contact">
      <div className="reveal">
        <h2 className="contact-title">
          Let's Build<br /><em>Something</em><br />Great
        </h2>
        <p className="contact-sub">Open to collaborations, consulting, and exciting new challenges.</p>
        <a className="contact-email" href="mailto:adoniyasdev@gmail.com">adoniyasdev@gmail.com</a>
        <br /><br /><br />
        <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', marginTop: '1rem', flexWrap: 'wrap' }}>
          <a href="https://github.com/adonimandev" className="btn-outline" style={{ cursor: 'none' }}>GitHub</a>
          <a href="#" className="btn-outline" style={{ cursor: 'none' }}>LinkedIn</a>
          <a href="#" className="btn-primary" style={{ cursor: 'none' }}>Download CV</a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
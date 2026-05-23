import React from 'react';

const Ticker = () => {
  const tickerItems = [
    'Full Stack Development', 'Artificial Intelligence', 'Machine Learning',
    'App Development', '20+ Hackathons Won', 'INSA Ethiopia',
    'AI Startup Founder', '13 Programming Languages'
  ];

  return (
    <div className="ticker-wrap">
      <div className="ticker">
        {[...tickerItems, ...tickerItems].map((item, index) => (
          <span key={index} className="ticker-item">
            {item}<span>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default Ticker;
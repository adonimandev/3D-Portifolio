import React, { useEffect, useState } from 'react';

const UltraSimpleCursor = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const moveCursor = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    
    // Hide default cursor
    document.body.style.cursor = 'none';
    document.documentElement.style.cursor = 'none';
    
    // Add style to hide all default cursors
    const style = document.createElement('style');
    style.innerHTML = '* { cursor: none !important; } input, textarea { cursor: text !important; }';
    document.head.appendChild(style);
    
    window.addEventListener('mousemove', moveCursor);
    
    return () => {
      window.removeEventListener('mousemove', moveCursor);
      document.body.style.cursor = '';
      document.documentElement.style.cursor = '';
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        left: pos.x,
        top: pos.y,
        width: 12,
        height: 12,
        backgroundColor: '#C9A84C',
        borderRadius: '50%',
        transform: 'translate(-50%, -50%)',
        pointerEvents: 'none',
        zIndex: 9999999,
        transition: 'width 0.1s, height 0.1s',
      }}
    />
  );
};

export default UltraSimpleCursor;
import React, { useEffect, useRef } from 'react';

const ThreeDCubeBackground = () => {
  const cubeRef = useRef(null);
  
  useEffect(() => {
    const cube = cubeRef.current;
    let rotation = 0;
    
    const animate = () => {
      rotation += 0.005;
      if (cube) {
        cube.style.transform = `rotateX(${rotation}deg) rotateY(${rotation * 0.7}deg) rotateZ(${rotation * 0.3}deg)`;
      }
      requestAnimationFrame(animate);
    };
    
    animate();
  }, []);
  
  return (
    <div style={{
      position: 'fixed',
      top: '50%',
      right: '5%',
      width: '300px',
      height: '300px',
      transformStyle: 'preserve-3d',
      pointerEvents: 'none',
      zIndex: 0,
      opacity: 0.05
    }} ref={cubeRef}>
      <div style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        transform: 'translateZ(150px)',
        border: '2px solid var(--gold)',
        background: 'rgba(201,168,76,0.05)'
      }}></div>
      <div style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        transform: 'rotateY(90deg) translateZ(150px)',
        border: '2px solid var(--gold)',
        background: 'rgba(201,168,76,0.05)'
      }}></div>
      <div style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        transform: 'rotateX(90deg) translateZ(150px)',
        border: '2px solid var(--gold)',
        background: 'rgba(201,168,76,0.05)'
      }}></div>
    </div>
  );
};

export default ThreeDCubeBackground;
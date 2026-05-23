import React, { useEffect, useRef } from 'react';

const CustomCursor = () => {
  const cursorRef = useRef(null);
  const ringRef = useRef(null);
  const mousePos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });

  // Function to attach event listeners to ALL interactive elements
  const attachEventListeners = () => {
    // Select ALL possible interactive elements
    const interactiveElements = document.querySelectorAll(
      'a, button, .hack-item, .lang-item, .stat-item, .exp-item, ' +
      '.btn-primary, .btn-outline, .nav-links a, .contact-email, ' +
      '.footer-links a, .skill-tag, .hero-cta-row a, [class*="btn"]'
    );
    
    console.log('Found interactive elements:', interactiveElements.length); // Debug log
    
    const handleMouseEnterInteractive = () => {
      if (cursorRef.current) {
        cursorRef.current.style.width = '20px';
        cursorRef.current.style.height = '20px';
        cursorRef.current.style.background = 'var(--gold-light)';
      }
      if (ringRef.current) {
        ringRef.current.style.width = '60px';
        ringRef.current.style.height = '60px';
        ringRef.current.style.opacity = '0.9';
        ringRef.current.style.border = '2px solid var(--gold-light)';
      }
    };

    const handleMouseLeaveInteractive = () => {
      if (cursorRef.current) {
        cursorRef.current.style.width = '10px';
        cursorRef.current.style.height = '10px';
        cursorRef.current.style.background = 'var(--gold)';
      }
      if (ringRef.current) {
        ringRef.current.style.width = '36px';
        ringRef.current.style.height = '36px';
        ringRef.current.style.opacity = '0.5';
        ringRef.current.style.border = '1px solid var(--gold)';
      }
    };

    interactiveElements.forEach(el => {
      el.removeEventListener('mouseenter', handleMouseEnterInteractive);
      el.removeEventListener('mouseleave', handleMouseLeaveInteractive);
      el.addEventListener('mouseenter', handleMouseEnterInteractive);
      el.addEventListener('mouseleave', handleMouseLeaveInteractive);
    });
  };

  useEffect(() => {
    const cursor = cursorRef.current;
    const ring = ringRef.current;

    const handleMouseMove = (e) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
    };

    const animate = () => {
      if (cursor) {
        cursor.style.left = mousePos.current.x + 'px';
        cursor.style.top = mousePos.current.y + 'px';
      }
      if (ring) {
        // Smooth follow for ring
        ringPos.current.x += (mousePos.current.x - ringPos.current.x) * 0.15;
        ringPos.current.y += (mousePos.current.y - ringPos.current.y) * 0.15;
        ring.style.left = ringPos.current.x + 'px';
        ring.style.top = ringPos.current.y + 'px';
      }
      requestAnimationFrame(animate);
    };

    document.addEventListener('mousemove', handleMouseMove);
    animate();

    // Initial attachment
    setTimeout(attachEventListeners, 100); // Delay to ensure DOM is ready

    // Watch for dynamically added elements
    const observer = new MutationObserver(() => {
      attachEventListeners();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true
    });

    // Also attach on scroll (for lazy-loaded elements)
    window.addEventListener('scroll', attachEventListeners);
    
    // Re-attach on click (for any dynamically loaded content)
    document.addEventListener('click', attachEventListeners);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', attachEventListeners);
      document.removeEventListener('click', attachEventListeners);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        style={{
          width: '10px',
          height: '10px',
          background: 'var(--gold)',
          borderRadius: '50%',
          position: 'fixed',
          top: 0,
          left: 0,
          pointerEvents: 'none',
          zIndex: 9999,
          transform: 'translate(-50%, -50%)',
          transition: 'width 0.2s, height 0.2s, background 0.2s',
        }}
      />
      <div
        ref={ringRef}
        style={{
          width: '36px',
          height: '36px',
          border: '1px solid var(--gold)',
          borderRadius: '50%',
          position: 'fixed',
          top: 0,
          left: 0,
          pointerEvents: 'none',
          zIndex: 9998,
          transform: 'translate(-50%, -50%)',
          transition: 'width 0.3s, height 0.3s, opacity 0.3s, border 0.2s',
          opacity: 0.5,
        }}
      />
    </>
  );
};

export default CustomCursor;
import { useEffect, useRef, useState } from 'react';
import { Box } from '@mui/material';

const CustomCursor = () => {
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [followerPos, setFollowerPos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const reducedMotionRef = useRef(false);
  const isTouchDeviceRef = useRef(false);
  const followerRef = useRef(null);
  const cursorRef = useRef(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = mediaQuery.matches;
    const handler = (e) => { reducedMotionRef.current = e.matches; };
    mediaQuery.addEventListener('change', handler);
    
    isTouchDeviceRef.current = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (isTouchDeviceRef.current || reducedMotionRef.current) {
      setIsVisible(false);
      return;
    }

    const handleMove = (e) => {
      if (!isVisible) setIsVisible(true);
      setCursorPos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isVisible]);

  useEffect(() => {
    if (isTouchDeviceRef.current || reducedMotionRef.current) return;

    const animateFollower = () => {
      followerRef.current = requestAnimationFrame(() => {
        setFollowerPos(prev => ({
          x: prev.x + (cursorPos.x - prev.x) * 0.15,
          y: prev.y + (cursorPos.y - prev.y) * 0.15,
        }));
        animateFollower();
      });
    };

    animateFollower();

    return () => {
      if (followerRef.current) {
        cancelAnimationFrame(followerRef.current);
      }
    };
  }, [cursorPos]);

  useEffect(() => {
    const interactiveElements = document.querySelectorAll(
      'a, button, [role="button"], input, select, textarea, .glass-card, .glass-button, .glass-social, .project-card, [href], [onClick]'
    );

    const handleMouseOver = () => setIsHovering(true);
    const handleMouseOut = () => setIsHovering(false);

    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', handleMouseOver);
      el.addEventListener('mouseleave', handleMouseOut);
    });

    return () => {
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseOver);
        el.removeEventListener('mouseleave', handleMouseOut);
      });
    };
  }, [isHovering]);

  if (isTouchDeviceRef.current || reducedMotionRef.current) {
    return null;
  }

  return (
    <>
      <Box
        ref={cursorRef}
        role="presentation"
        aria-hidden="true"
        style={{
          position: 'fixed',
          left: cursorPos.x,
          top: cursorPos.y,
          transform: 'translate(-50%, -50%)',
          width: isHovering ? 16 : 8,
          height: isHovering ? 16 : 8,
          borderRadius: '50%',
          background: 'radial-gradient(circle, #FBBF24 0%, #F59E0B 100%)',
          boxShadow: isHovering 
            ? '0 0 16px rgba(251, 191, 36, 0.8), 0 0 32px rgba(251, 191, 36, 0.4)'
            : '0 0 8px rgba(251, 191, 36, 0.6), 0 0 16px rgba(251, 191, 36, 0.3)',
          pointerEvents: 'none',
          zIndex: 10000,
          opacity: isVisible ? 1 : 0,
          transition: 'width 0.15s ease, height 0.15s ease, box-shadow 0.15s ease, opacity 0.2s ease',
          mixBlendMode: 'screen',
        }}
      />
      <Box
        role="presentation"
        aria-hidden="true"
        style={{
          position: 'fixed',
          left: followerPos.x,
          top: followerPos.y,
          transform: 'translate(-50%, -50%)',
          width: isHovering ? 56 : 32,
          height: isHovering ? 56 : 32,
          borderRadius: '50%',
          border: isHovering 
            ? '2px solid rgba(251, 191, 36, 0.5)' 
            : '1px solid rgba(251, 191, 36, 0.2)',
          background: isHovering
            ? 'radial-gradient(circle, rgba(251, 191, 36, 0.1) 0%, transparent 70%)'
            : 'transparent',
          boxShadow: isHovering
            ? '0 0 24px rgba(251, 191, 36, 0.2), inset 0 0 24px rgba(251, 191, 36, 0.1)'
            : 'none',
          pointerEvents: 'none',
          zIndex: 9999,
          opacity: isVisible ? 1 : 0,
          transition: 'width 0.3s ease, height 0.3s ease, border 0.3s ease, background 0.3s ease, box-shadow 0.3s ease, opacity 0.2s ease',
        }}
      />
      {isClicking && (
        <Box
          role="presentation"
          aria-hidden="true"
          style={{
            position: 'fixed',
            left: cursorPos.x,
            top: cursorPos.y,
            transform: 'translate(-50%, -50%)',
            width: 40,
            height: 40,
            borderRadius: '50%',
            border: '2px solid #FBBF24',
            pointerEvents: 'none',
            zIndex: 9998,
            opacity: 1,
            animation: 'cursorClick 0.3s ease-out forwards',
            '@keyframes cursorClick': {
              '0%': { transform: 'translate(-50%, -50%) scale(0.5)', opacity: 1 },
              '100%': { transform: 'translate(-50%, -50%) scale(2)', opacity: 0 },
            },
          }}
        />
      )}
      <style>{`
        @keyframes cursorClick {
          0% { transform: translate(-50%, -50%) scale(0.5); opacity: 1; }
          100% { transform: translate(-50%, -50%) scale(2); opacity: 0; }
        }
      `}</style>
    </>
  );
};

export default CustomCursor;
import { useEffect, useRef, useState } from 'react';
import { Box } from '@mui/material';

const GridPattern = ({ intensity = 1 }) => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const timeRef = useRef(0);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = mediaQuery.matches;
    const handler = (e) => { reducedMotionRef.current = e.matches; };
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
    };

    const draw = () => {
      if (reducedMotionRef.current) return;
      
      ctx.clearRect(0, 0, width, height);
      
      timeRef.current += 0.0003 * intensity;
      const offsetX = (Math.sin(timeRef.current) * 40);
      const offsetY = (Math.cos(timeRef.current * 0.7) * 40);

      const gridSize = 60;
      const lineWidth = 0.5;
      
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.03)';
      ctx.lineWidth = lineWidth;
      
      ctx.beginPath();
      for (let x = -gridSize + (offsetX % gridSize); x <= width + gridSize; x += gridSize) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = -gridSize + (offsetY % gridSize); y <= height + gridSize; y += gridSize) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      const dotSize = 1;
      ctx.fillStyle = 'rgba(251, 191, 36, 0.06)';
      for (let x = -gridSize + (offsetX % gridSize); x <= width + gridSize; x += gridSize) {
        for (let y = -gridSize + (offsetY % gridSize); y <= height + gridSize; y += gridSize) {
          const dist = Math.sqrt(Math.pow(x - width/2, 2) + Math.pow(y - height/2, 2));
          const maxDist = Math.sqrt(Math.pow(width/2, 2) + Math.pow(height/2, 2));
          const opacity = 0.06 * (1 - dist / maxDist) * 0.5;
          if (opacity > 0.01) {
            ctx.globalAlpha = opacity;
            ctx.beginPath();
            ctx.arc(x, y, dotSize, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      ctx.globalAlpha = 1;

      animationRef.current = requestAnimationFrame(draw);
    };

    resize();
    draw();
    
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(animationRef.current);
      window.removeEventListener('resize', resize);
    };
  }, [intensity]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
      aria-hidden="true"
    />
  );
};

const GradientBlobs = ({ count = 3 }) => {
  const blobsRef = useRef([]);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = mediaQuery.matches;
    const handler = (e) => { reducedMotionRef.current = e.matches; };
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (reducedMotionRef.current) return;
    
    blobsRef.current = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      vx: (Math.random() - 0.5) * 0.02,
      vy: (Math.random() - 0.5) * 0.02,
      size: 30 + Math.random() * 40,
      color: i % 3 === 0 ? 'rgba(251, 191, 36, 0.08)' : 
             i % 3 === 1 ? 'rgba(220, 38, 38, 0.06)' : 
             'rgba(139, 92, 246, 0.06)',
      blur: 60 + Math.random() * 40,
    }));
  }, [count, reducedMotionRef.current]);

  useEffect(() => {
    if (reducedMotionRef.current) return;
    
    const animate = () => {
      blobsRef.current.forEach(blob => {
        blob.x += blob.vx;
        blob.y += blob.vy;
        
        if (blob.x < -blob.size) blob.x = 100 + blob.size;
        if (blob.x > 100 + blob.size) blob.x = -blob.size;
        if (blob.y < -blob.size) blob.y = 100 + blob.size;
        if (blob.y > 100 + blob.size) blob.y = -blob.size;
        
        if (Math.random() < 0.001) {
          blob.vx = (Math.random() - 0.5) * 0.02;
          blob.vy = (Math.random() - 0.5) * 0.02;
        }
      });
      requestAnimationFrame(animate);
    };
    
    animate();
  }, [reducedMotionRef.current]);

  return (
    <Box
      sx={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 0,
        overflow: 'hidden',
      }}
      aria-hidden="true"
    >
      {blobsRef.current.map((blob, i) => (
        <Box
          key={i}
          sx={{
            position: 'absolute',
            left: `${blob.x}%`,
            top: `${blob.y}%`,
            width: `${blob.size}%`,
            height: `${blob.size}%`,
            borderRadius: '50%',
            background: blob.color,
            filter: `blur(${blob.blur}px)`,
            transform: 'translate(-50%, -50%)',
            transition: 'all 0.1s ease-out',
          }}
        />
      ))}
    </Box>
  );
};

const Particles = ({ count = 30 }) => {
  const particlesRef = useRef([]);
  const reducedMotionRef = useRef(false);
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = mediaQuery.matches;
    const handler = (e) => { reducedMotionRef.current = e.matches; };
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
    };

    const initParticles = () => {
      particlesRef.current = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: 1 + Math.random() * 2,
        color: Math.random() > 0.7 ? '#FBBF24' : 
               Math.random() > 0.5 ? '#DC2626' : 
               '#8B5CF6',
        opacity: 0.1 + Math.random() * 0.3,
        life: Math.random() * Math.PI * 2,
      }));
    };

    const draw = () => {
      if (reducedMotionRef.current) return;
      
      ctx.clearRect(0, 0, width, height);
      
      particlesRef.current.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.life += 0.01;
        
        const waveOpacity = Math.sin(p.life) * 0.15 + p.opacity;
        const currentOpacity = Math.max(0.05, Math.min(0.5, waveOpacity));
        
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;
        
        ctx.globalAlpha = currentOpacity;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 4;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });
      ctx.globalAlpha = 1;
      
      for (let i = 0; i < particlesRef.current.length; i++) {
        for (let j = i + 1; j < particlesRef.current.length; j++) {
          const p1 = particlesRef.current[i];
          const p2 = particlesRef.current[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < 120) {
            ctx.strokeStyle = `rgba(251, 191, 36, ${0.03 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }
      
      animationRef.current = requestAnimationFrame(draw);
    };

    resize();
    initParticles();
    draw();
    
    window.addEventListener('resize', () => {
      resize();
      initParticles();
    });
    
    return () => {
      cancelAnimationFrame(animationRef.current);
      window.removeEventListener('resize', resize);
    };
  }, [count]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1,
      }}
      aria-hidden="true"
    />
  );
};

const CircuitPattern = ({ opacity = 0.02 }) => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = mediaQuery.matches;
    const handler = (e) => { reducedMotionRef.current = e.matches; };
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
    };

    const paths = [];
    const generatePaths = () => {
      paths.length = 0;
      const cols = Math.ceil(width / 120);
      const rows = Math.ceil(height / 120);
      
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * 120 + Math.random() * 40 - 20;
          const y = j * 120 + Math.random() * 40 - 20;
          
          if (Math.random() > 0.5) {
            paths.push({
              x, y,
              type: Math.random() > 0.5 ? 'h' : 'v',
              length: 40 + Math.random() * 80,
              segments: 1 + Math.floor(Math.random() * 3),
            });
          }
        }
      }
    };

    const draw = () => {
      if (reducedMotionRef.current) return;
      
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = `rgba(251, 191, 36, ${opacity})`;
      ctx.lineWidth = 1;
      ctx.lineCap = 'round';
      
      paths.forEach(path => {
        ctx.beginPath();
        ctx.moveTo(path.x, path.y);
        
        let cx = path.x;
        let cy = path.y;
        let dir = path.type === 'h' ? 1 : -1;
        
        for (let s = 0; s < path.segments; s++) {
          const len = path.length / path.segments;
          if (dir > 0) {
            cx += len;
          } else {
            cy += len;
          }
          ctx.lineTo(cx, cy);
          dir *= -1;
        }
        ctx.stroke();
      });
      
      animationRef.current = requestAnimationFrame(draw);
    };

    resize();
    generatePaths();
    draw();
    
    window.addEventListener('resize', () => {
      resize();
      generatePaths();
    });
    
    return () => {
      cancelAnimationFrame(animationRef.current);
      window.removeEventListener('resize', resize);
    };
  }, [opacity]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
      aria-hidden="true"
    />
  );
};

const MouseGlow = () => {
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = mediaQuery.matches;
    const handler = (e) => { reducedMotionRef.current = e.matches; };
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (reducedMotionRef.current) return;
    
    const handleMove = (e) => {
      setMousePos({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };
    
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <Box
      sx={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 2,
      }}
      aria-hidden="true"
    >
      <Box
        sx={{
          position: 'absolute',
          left: `${mousePos.x}%`,
          top: `${mousePos.y}%`,
          transform: 'translate(-50%, -50%)',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(251, 191, 36, 0.04) 0%, transparent 70%)',
          filter: 'blur(80px)',
          transition: 'left 0.1s ease-out, top 0.1s ease-out',
          pointerEvents: 'none',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          left: `${mousePos.x}%`,
          top: `${mousePos.y}%`,
          transform: 'translate(-50%, -50%)',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.03) 0%, transparent 70%)',
          filter: 'blur(60px)',
          transition: 'left 0.15s ease-out, top 0.15s ease-out',
          pointerEvents: 'none',
        }}
      />
    </Box>
  );
};

export const BackgroundEffects = ({ 
  showGrid = true, 
  showBlobs = true, 
  showParticles = true, 
  showCircuit = false,
  showMouseGlow = false,
  gridIntensity = 1,
  blobCount = 3,
  particleCount = 30,
}) => {
  return (
    <Box
      sx={{
        position: 'fixed',
        inset: 0,
        zIndex: -1,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
      aria-hidden="true"
    >
      {showBlobs && <GradientBlobs count={blobCount} />}
      {showGrid && <GridPattern intensity={gridIntensity} />}
      {showCircuit && <CircuitPattern opacity={0.02} />}
      {showParticles && <Particles count={particleCount} />}
      {showMouseGlow && <MouseGlow />}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, #0A0A0A 0%, #0D0D0D 50%, #0A0A0A 100%)',
          zIndex: -1,
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(251, 191, 36, 0.03) 0%, transparent 50%), radial-gradient(ellipse 60% 40% at 80% 100%, rgba(139, 92, 246, 0.02) 0%, transparent 50%)',
          pointerEvents: 'none',
        }}
      />
    </Box>
  );
};

export default BackgroundEffects;
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { Box, Typography, Container } from '@mui/material';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';
import GitHubIcon from '@mui/icons-material/GitHub';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';

const roles = [
  'Cybersecurity Student',
  'Aspiring SOC Analyst',
  'Blue Team Practitioner',
  'Python Developer',
];

export default function Hero() {
  const containerRef = useRef(null);
  const roleRef = useRef(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = mediaQuery.matches;
    const handler = (e) => { reducedMotionRef.current = e.matches; };
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo('.hero-particle', { opacity: 0, scale: 0 }, { opacity: 0.6, scale: 1, duration: 0.8, stagger: 0.03 })
        .fromTo('.hero-bat-symbol', { opacity: 0, scale: 0, rotation: -180 }, { opacity: 1, scale: 1, rotation: 0, duration: 1.2, ease: 'back.out(1.5)' }, 0.1)
        .fromTo('.hero-badge', { opacity: 0, y: 20, clipPath: 'circle(0% at 50% 50%)' }, { opacity: 1, y: 0, clipPath: 'circle(100% at 50% 50%)', duration: 0.8 }, 0.4)
        .fromTo('.hero-name', { opacity: 0, y: 30, clipPath: 'inset(0 100% 0 0)' }, { opacity: 1, y: 0, clipPath: 'inset(0 0% 0 0)', duration: 1 }, 0.6)
        .fromTo('.hero-role-wrapper', { opacity: 0, y: 25 }, { opacity: 1, y: 0, duration: 0.7 }, 0.9)
        .fromTo('.hero-bio', { opacity: 0, y: 25 }, { opacity: 1, y: 0, duration: 0.7 }, 1.1)
        .fromTo('.hero-buttons', { opacity: 0, y: 25 }, { opacity: 1, y: 0, duration: 0.7 }, 1.3)
        .fromTo('.hero-social', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, 1.5)
        .fromTo('.hero-scroll', { opacity: 0 }, { opacity: 1, duration: 0.5 }, 1.7)
        .fromTo('.hero-float-card', { opacity: 0, y: 40, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.15, ease: 'back.out(1.2)' }, 1.0);
    }, containerRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (roleRef.current && !reducedMotionRef.current) {
      gsap.fromTo(
        roleRef.current,
        { opacity: 0, y: 15, clipPath: 'inset(0 100% 0 0)' },
        { opacity: 1, y: 0, clipPath: 'inset(0 0% 0 0)', duration: 0.5, ease: 'power2.out' }
      );
    }
  }, [roleIndex]);

  const handleMouseMove = (e) => {
    if (!reducedMotionRef.current) {
      const rect = containerRef.current?.getBoundingClientRect();
      if (rect) {
        setMousePos({
          x: ((e.clientX - rect.left) / rect.width - 0.5) * 30,
          y: ((e.clientY - rect.top) / rect.height - 0.5) * 30,
        });
      }
    }
  };

  return (
    <Box
      ref={containerRef}
      onMouseMove={handleMouseMove}
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Box sx={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <Box sx={{ position: 'absolute', top: '10%', left: '50%', transform: 'translateX(-50%)', width: 700, height: 700, borderRadius: '50%', background: 'radial-gradient(circle, rgba(251,191,36,0.05) 0%, transparent 70%)', filter: 'blur(80px)' }} />
        <Box sx={{ position: 'absolute', bottom: '10%', left: '5%', width: 350, height: 350, borderRadius: '50%', background: 'rgba(251,191,36,0.02)', filter: 'blur(100px)' }} />
        <Box sx={{ position: 'absolute', top: '30%', right: '10%', width: 250, height: 250, borderRadius: '50%', background: 'rgba(139,92,246,0.02)', filter: 'blur(100px)' }} />
        <Box sx={{ position: 'absolute', bottom: '20%', right: '20%', width: 200, height: 200, borderRadius: '50%', background: 'rgba(220,38,38,0.02)', filter: 'blur(80px)' }} />

        <Box
          sx={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: 250,
            background: 'linear-gradient(0deg, #0A0A0A, transparent)',
            zIndex: 1,
          }}
        />
      </Box>

      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 2 }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1.2fr 0.8fr' }, gap: 4, alignItems: 'center', minHeight: 'calc(100vh - 80px)', px: 2 }}>
          <Box sx={{ textAlign: { xs: 'center', lg: 'left' } }}>
            <Box className="hero-bat-symbol" sx={{ display: 'none' }} />

            <Box className="hero-badge" sx={{ opacity: 0, display: 'inline-flex', alignItems: 'center', gap: 1, px: 3, py: 1, border: '1px solid rgba(251,191,36,0.2)', borderRadius: 0, mb: 4, background: 'rgba(251,191,36,0.03)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)' }}>
              <Box sx={{ width: 8, height: 8, borderRadius: '50%', background: '#FBBF24', animation: 'pulse 2s ease-in-out infinite', boxShadow: '0 0 12px #FBBF24', '@keyframes pulse': { '0%, 100%': { opacity: 1, transform: 'scale(1)' }, '50%': { opacity: 0.5, transform: 'scale(0.8)' } } }} />
              <Typography variant="body2" color="text.secondary" sx={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 500, letterSpacing: 1 }}>
                Cybersecurity Portfolio
              </Typography>
            </Box>

            <Box className="hero-name" sx={{ opacity: 0 }}>
              <Typography variant="h1" sx={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: { xs: '2.8rem', sm: '3.5rem', md: '4.5rem', lg: '5.5rem' }, mb: 1.5, letterSpacing: '-0.02em', lineHeight: 1.05 }}>
                Hi, I&apos;m{' '}
                <Box component="span" sx={{ background: 'linear-gradient(135deg, #FBBF24, #F59E0B, #FBBF24)', backgroundSize: '200% 100%', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', animation: 'shimmer 3s ease-in-out infinite' }}>
                  Avinash Kotarya
                </Box>
              </Typography>
            </Box>

            <Box className="hero-role-wrapper" sx={{ opacity: 0, mb: 3, minHeight: '3rem' }}>
              <Typography variant="h5" sx={{ fontWeight: 400, color: '#94A3B8', display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap', justifyContent: { xs: 'center', lg: 'flex-start' } }}>
                <span style={{ color: '#64748B' }}>I&apos;m a</span>
                <span
                  ref={roleRef}
                  style={{ 
                    color: '#FBBF24', 
                    fontFamily: "'JetBrains Mono', monospace", 
                    fontWeight: 600, 
                    textShadow: '0 0 16px rgba(251,191,36,0.4)',
                    position: 'relative',
                  }}
                >
                  {roles[roleIndex]}
                </span>
              </Typography>
            </Box>

            <Box className="hero-bio" sx={{ opacity: 0, mb: 4, maxWidth: 580 }}>
              <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.1rem', lineHeight: 1.8, textAlign: { xs: 'center', lg: 'left' } }}>
                Cybersecurity student at IPS Academy, Indore. Building an offensive-security
                foundation while developing defensive skills in SOC operations, log analysis,
                and incident response. Creator of OptimumXRecon.
              </Typography>
            </Box>

            <Box className="hero-buttons" sx={{ opacity: 0, display: 'flex', gap: 1.5, flexWrap: 'wrap', mb: 5, justifyContent: { xs: 'center', lg: 'flex-start' } }}>
              <Link
                to="/contact"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 1, padding: '16px 36px',
                  background: 'linear-gradient(135deg, #FBBF24, #D97706)',
                  color: '#0A0A0A', borderRadius: 0, fontWeight: 700, fontSize: '0.9rem',
                  textDecoration: 'none', cursor: 'pointer',
                  boxShadow: '0 4px 24px rgba(251, 191, 36, 0.4), 0 0 0 1px rgba(251,191,36,0.2)',
                  transition: 'all 0.3s ease',
                  textTransform: 'uppercase',
                  letterSpacing: 1,
                  position: 'relative',
                  overflow: 'hidden',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.2) 0%, transparent 50%)',
                    opacity: 0,
                    transition: 'opacity 0.2s ease',
                  },
                  '&:hover': {
                    transform: 'translateY(-3px) scale(1.02)',
                    boxShadow: '0 8px 32px rgba(251, 191, 36, 0.5), 0 0 0 1px rgba(251,191,36,0.3)',
                    '&::before': { opacity: 1 },
                  },
                  '&:active': { transform: 'translateY(0) scale(0.98)' },
                }}
              >
                Get In Touch
              </Link>
              <Link
                to="/projects"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 1, padding: '16px 36px',
                  border: '1px solid rgba(251,191,36,0.3)', color: '#F8FAFC', borderRadius: 0,
                  fontWeight: 600, fontSize: '0.9rem', textDecoration: 'none', cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  textTransform: 'uppercase',
                  letterSpacing: 1,
                  background: 'rgba(251,191,36,0.05)',
                  backdropFilter: 'blur(8px)',
                  WebkitBackdropFilter: 'blur(8px)',
                  '&:hover': {
                    borderColor: '#FBBF24',
                    background: 'rgba(251,191,36,0.15)',
                    transform: 'translateY(-3px)',
                    boxShadow: '0 8px 32px rgba(251,191,36,0.15)',
                  },
                  '&:active': { transform: 'translateY(0) scale(0.98)' },
                }}
              >
                View Projects
              </Link>
            </Box>

            <Box className="hero-social" sx={{ opacity: 0, display: 'flex', gap: 1, justifyContent: { xs: 'center', lg: 'flex-start' }, mb: { xs: 4, lg: 0 } }}>
              <Box
                component="a" href="https://github.com/OpTiMuS-mov" target="_blank" rel="noreferrer"
                sx={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  width: 48, height: 48, borderRadius: 0,
                  border: '1px solid rgba(251,191,36,0.2)', color: '#94A3B8',
                  background: 'rgba(20,20,20,0.5)',
                  backdropFilter: 'blur(8px)',
                  WebkitBackdropFilter: 'blur(8px)',
                  textDecoration: 'none',
                  transition: 'all 0.3s ease',
                  '&:hover': { borderColor: '#FBBF24', color: '#FBBF24', background: 'rgba(251,191,36,0.1)', transform: 'translateY(-4px) scale(1.1)', boxShadow: '0 8px 24px rgba(251,191,36,0.2)' },
                }}
                aria-label="GitHub"
              >
                <GitHubIcon fontSize="large" />
              </Box>
              <Box
                component="a" href="https://linkedin.com/in/avinash-kotarya-0a37b1331" target="_blank" rel="noreferrer"
                sx={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  width: 48, height: 48, borderRadius: 0,
                  border: '1px solid rgba(251,191,36,0.2)', color: '#94A3B8',
                  background: 'rgba(20,20,20,0.5)',
                  backdropFilter: 'blur(8px)',
                  WebkitBackdropFilter: 'blur(8px)',
                  textDecoration: 'none',
                  transition: 'all 0.3s ease',
                  '&:hover': { borderColor: '#FBBF24', color: '#FBBF24', background: 'rgba(251,191,36,0.1)', transform: 'translateY(-4px) scale(1.1)', boxShadow: '0 8px 24px rgba(251,191,36,0.2)' },
                }}
                aria-label="LinkedIn"
              >
                <LinkedInIcon fontSize="large" />
              </Box>
              <Box
                component="a" href="mailto:avinashkotarya@email.com"
                sx={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  width: 48, height: 48, borderRadius: 0,
                  border: '1px solid rgba(251,191,36,0.2)', color: '#94A3B8',
                  background: 'rgba(20,20,20,0.5)',
                  backdropFilter: 'blur(8px)',
                  WebkitBackdropFilter: 'blur(8px)',
                  textDecoration: 'none',
                  transition: 'all 0.3s ease',
                  '&:hover': { borderColor: '#FBBF24', color: '#FBBF24', background: 'rgba(251,191,36,0.1)', transform: 'translateY(-4px) scale(1.1)', boxShadow: '0 8px 24px rgba(251,191,36,0.2)' },
                }}
                aria-label="Email"
              >
                <EmailIcon fontSize="large" />
              </Box>
            </Box>

            <Box
              className="hero-scroll"
              sx={{
                opacity: 0, position: 'absolute', bottom: 40, left: '50%', transform: 'translateX(-50%)',
                color: '#64748B',
                animation: 'bounce 2.5s ease-in-out infinite',
                '@keyframes bounce': { '0%, 100%': { transform: 'translateX(-50%) translateY(0)' }, '50%': { transform: 'translateX(-50%) translateY(12px)' } },
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 0.5,
                cursor: 'pointer',
                zIndex: 10,
                '&:hover': { color: '#FBBF24' },
              }}
              onClick={() => {
                const el = document.getElementById('about');
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth' });
                } else {
                  window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
                }
              }}
            >
              <Typography variant="caption" sx={{ fontFamily: "'JetBrains Mono', monospace", letterSpacing: 2 }}>Scroll</Typography>
              <ArrowDownwardIcon />
            </Box>
          </Box>

          <Box sx={{ display: { xs: 'none', lg: 'grid' }, gridTemplateColumns: 'repeat(2, 1fr)', gap: 1.5 }}>
            <Box className="hero-float-card" sx={{ opacity: 0, position: 'relative', style: { transform: `translate(${mousePos.x * 0.3}px, ${mousePos.y * 0.3}px)` } }}>
              <Box sx={{ position: 'absolute', inset: -1, borderRadius: 0, background: 'linear-gradient(135deg, rgba(251,191,36,0.2), transparent)', filter: 'blur(20px)', zIndex: -1, opacity: 0.5 }} />
              <Box sx={{ p: 3, background: 'rgba(20,20,20,0.7)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid rgba(251,191,36,0.15)', borderRadius: 0, boxShadow: '0 8px 32px rgba(0,0,0,0.4)', transition: 'all 0.3s ease', '&:hover': { borderColor: 'rgba(251,191,36,0.3)', boxShadow: '0 16px 48px rgba(0,0,0,0.5), 0 0 0 1px rgba(251,191,36,0.2)' } }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <Box sx={{ width: 40, height: 40, borderRadius: 0, background: 'rgba(251,191,36,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FBBF24' }}>
                    <Typography variant="h4" sx={{ fontSize: '1.5rem' }}>🛡️</Typography>
                  </Box>
                  <Typography variant="h6" sx={{ color: '#FBBF24', fontFamily: "'Space Grotesk', sans-serif" }}>Cybersecurity</Typography>
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                  Learning VAPT, network security, and threat analysis. Building tools for reconnaissance and vulnerability assessment.
                </Typography>
              </Box>
            </Box>

            <Box className="hero-float-card" sx={{ opacity: 0, position: 'relative', style: { transform: `translate(${mousePos.x * -0.2}px, ${mousePos.y * -0.2}px)` } }}>
              <Box sx={{ position: 'absolute', inset: -1, borderRadius: 0, background: 'linear-gradient(135deg, rgba(139,92,246,0.2), transparent)', filter: 'blur(20px)', zIndex: -1, opacity: 0.5 }} />
              <Box sx={{ p: 3, background: 'rgba(20,20,20,0.7)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid rgba(251,191,36,0.15)', borderRadius: 0, boxShadow: '0 8px 32px rgba(0,0,0,0.4)', transition: 'all 0.3s ease', '&:hover': { borderColor: 'rgba(251,191,36,0.3)', boxShadow: '0 16px 48px rgba(0,0,0,0.5), 0 0 0 1px rgba(251,191,36,0.2)' } }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <Box sx={{ width: 40, height: 40, borderRadius: 0, background: 'rgba(139,92,246,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#8B5CF6' }}>
                    <Typography variant="h4" sx={{ fontSize: '1.5rem' }}>⚡</Typography>
                  </Box>
                  <Typography variant="h6" sx={{ color: '#8B5CF6', fontFamily: "'Space Grotesk', sans-serif" }}>Development</Typography>
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                  Python, Java, and web technologies. Creating automation scripts, CLI tools, and full-stack applications.
                </Typography>
              </Box>
            </Box>

            <Box className="hero-float-card" sx={{ opacity: 0, position: 'relative', style: { transform: `translate(${mousePos.x * 0.2}px, ${mousePos.y * 0.4}px)` } }}>
              <Box sx={{ position: 'absolute', inset: -1, borderRadius: 0, background: 'linear-gradient(135deg, rgba(22,163,74,0.2), transparent)', filter: 'blur(20px)', zIndex: -1, opacity: 0.5 }} />
              <Box sx={{ p: 3, background: 'rgba(20,20,20,0.7)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid rgba(251,191,36,0.15)', borderRadius: 0, boxShadow: '0 8px 32px rgba(0,0,0,0.4)', transition: 'all 0.3s ease', '&:hover': { borderColor: 'rgba(251,191,36,0.3)', boxShadow: '0 16px 48px rgba(0,0,0,0.5), 0 0 0 1px rgba(251,191,36,0.2)' } }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <Box sx={{ width: 40, height: 40, borderRadius: 0, background: 'rgba(22,163,74,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#16a34a' }}>
                    <Typography variant="h4" sx={{ fontSize: '1.5rem' }}>🎬</Typography>
                  </Box>
                  <Typography variant="h6" sx={{ color: '#16a34a', fontFamily: "'Space Grotesk', sans-serif" }}>Content Creation</Typography>
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                  Video editing and production for tech communities. Event coverage, reels, and visual storytelling.
                </Typography>
              </Box>
            </Box>

            <Box className="hero-float-card" sx={{ opacity: 0, position: 'relative', style: { transform: `translate(${mousePos.x * -0.3}px, ${mousePos.y * -0.1}px)` } }}>
              <Box sx={{ position: 'absolute', inset: -1, borderRadius: 0, background: 'linear-gradient(135deg, rgba(220,38,38,0.2), transparent)', filter: 'blur(20px)', zIndex: -1, opacity: 0.5 }} />
              <Box sx={{ p: 3, background: 'rgba(20,20,20,0.7)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid rgba(251,191,36,0.15)', borderRadius: 0, boxShadow: '0 8px 32px rgba(0,0,0,0.4)', transition: 'all 0.3s ease', '&:hover': { borderColor: 'rgba(251,191,36,0.3)', boxShadow: '0 16px 48px rgba(0,0,0,0.5), 0 0 0 1px rgba(251,191,36,0.2)' } }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <Box sx={{ width: 40, height: 40, borderRadius: 0, background: 'rgba(220,38,38,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#DC2626' }}>
                    <Typography variant="h4" sx={{ fontSize: '1.5rem' }}>🔬</Typography>
                  </Box>
                  <Typography variant="h6" sx={{ color: '#DC2626', fontFamily: "'Space Grotesk', sans-serif" }}>Research</Typography>
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                  Exploring AI security, reverse engineering, and emerging threat landscapes. Continuous learning mindset.
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
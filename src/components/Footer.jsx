import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Box, Typography, Container, IconButton } from '@mui/material';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import EmailIcon from '@mui/icons-material/Email';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef(null);
  const contentRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 300);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(contentRef.current,
        { opacity: 0, y: 30, clipPath: 'inset(100% 0 0 0)' },
        { opacity: 1, y: 0, clipPath: 'inset(0% 0 0 0)', duration: 0.7, ease: 'power3.out',
          scrollTrigger: { trigger: footerRef.current, start: 'top 90%', toggleActions: 'play none none none' } }
      );
    }, footerRef);
    return () => ctx.revert();
  }, []);

  const handleBtnHover = (el, enter) => {
    gsap.to(el, { y: enter ? -3 : 0, scale: enter ? 1.1 : 1, duration: 0.25, ease: 'power2.out' });
  };

  const socialBtnSx = {
    width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center',
    border: '1px solid rgba(251,191,36,0.2)', borderRadius: 0, color: '#94A3B8',
    background: 'rgba(20,20,20,0.5)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)',
    textDecoration: 'none', transition: 'all 0.3s ease',
    '&:hover': { borderColor: '#FBBF24', color: '#FBBF24', background: 'rgba(251,191,36,0.1)', transform: 'translateY(-4px) scale(1.1)', boxShadow: '0 8px 24px rgba(251,191,36,0.2)' },
  };

  return (
    <footer ref={footerRef} sx={{ background: 'rgba(10,10,10,0.9)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)', borderTop: '1px solid rgba(251,191,36,0.1)', py: 4, px: 2, position: 'relative' }}>
      <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg, transparent, #FBBF24, transparent)', opacity: 0.5 }} />
      <Container maxWidth="lg">
        <Box ref={contentRef} sx={{ opacity: 0 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              
              <Box>
                <Typography sx={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: '1.1rem' }}>
                  <span style={{ color: '#FBBF24' }}>{'<'}</span>Avinash<span style={{ color: '#FBBF24' }}>{'>'}</span>
                </Typography>
                <Typography variant="body2" color="text.disabled" sx={{ mt: 0.5 }}>Building the future, one line of code at a time.</Typography>
              </Box>
            </Box>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <IconButton
                component="a" href="https://github.com/OpTiMuS-mov" target="_blank" rel="noreferrer"
                size="small" sx={socialBtnSx}
                onMouseEnter={(e) => handleBtnHover(e.currentTarget, true)}
                onMouseLeave={(e) => handleBtnHover(e.currentTarget, false)}
                aria-label="GitHub"
              >
                <GitHubIcon fontSize="small" />
              </IconButton>
              <IconButton
                component="a" href="https://linkedin.com/in/avinash-kotarya-0a37b1331" target="_blank" rel="noreferrer"
                size="small" sx={socialBtnSx}
                onMouseEnter={(e) => handleBtnHover(e.currentTarget, true)}
                onMouseLeave={(e) => handleBtnHover(e.currentTarget, false)}
                aria-label="LinkedIn"
              >
                <LinkedInIcon fontSize="small" />
              </IconButton>
              <IconButton
                component="a" href="mailto:avinashkotarya@email.com"
                size="small" sx={socialBtnSx}
                onMouseEnter={(e) => handleBtnHover(e.currentTarget, true)}
                onMouseLeave={(e) => handleBtnHover(e.currentTarget, false)}
                aria-label="Email"
              >
                <EmailIcon fontSize="small" />
              </IconButton>
            </Box>
          </Box>

          <Box sx={{ borderTop: '1px solid rgba(251,191,36,0.1)', pt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
            <Typography variant="body2" color="text.disabled" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              Made with <FavoriteBorderIcon sx={{ color: '#DC2626', fontSize: 14 }} /> by Avinash Kotarya
            </Typography>
          </Box>
        </Box>
      </Container>

      {/* Fixed scroll-to-top button at bottom-right corner */}
      {scrolled && (
        <IconButton
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          size="small"
          sx={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            zIndex: 1000,
            ...socialBtnSx,
            '&:hover': {
              borderColor: '#FBBF24',
              color: '#FBBF24',
              background: 'rgba(251,191,36,0.1)',
              transform: 'translateY(-4px) scale(1.1)',
              boxShadow: '0 8px 24px rgba(251,191,36,0.2)',
            },
          }}
          aria-label="Back to top"
        >
          <KeyboardArrowUpIcon fontSize="small" />
        </IconButton>
      )}
    </footer>
  );
}
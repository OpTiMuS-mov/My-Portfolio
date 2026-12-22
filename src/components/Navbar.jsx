import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import {
  AppBar, Toolbar, Typography, Box, IconButton, Drawer, List, ListItem,
  ListItemText, Container, useScrollTrigger, useMediaQuery, useTheme,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';
import GitHubIcon from '@mui/icons-material/GitHub';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Skills', path: '/skills' },
  { name: 'Projects', path: '/projects' },
  { name: 'Experience', path: '/experience' },
  { name: 'Education', path: '/education' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 30 });
  const navLinksRef = useRef([]);
  const indicatorRef = useRef(null);
  const activePath = location.pathname;
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const cleanups = [];
    navLinksRef.current.forEach((el, i) => {
      if (!el) return;
      const handleEnter = () => gsap.to(el, { y: -2, color: '#FBBF24', duration: 0.25, ease: 'power2.out' });
      const handleLeave = () => {
        const highlightActive = navLinks[i].name === 'Home' ? activePath === '/' : activePath === navLinks[i].path;
        gsap.to(el, { y: 0, color: highlightActive ? '#FBBF24' : '#94A3B8', duration: 0.25, ease: 'power2.out' });
      };
      el.addEventListener('mouseenter', handleEnter);
      el.addEventListener('mouseleave', handleLeave);
      cleanups.push(() => {
        el.removeEventListener('mouseenter', handleEnter);
        el.removeEventListener('mouseleave', handleLeave);
      });
    });
    return () => cleanups.forEach((fn) => fn());
  }, [activePath, isMobile]);

  useEffect(() => {
    if (indicatorRef.current && !isMobile) {
      const activeIndex = navLinks.findIndex(link => 
        link.name === 'Home' ? activePath === '/' : activePath === link.path
      );
      if (activeIndex !== -1) {
        const activeEl = navLinksRef.current[activeIndex];
        if (activeEl) {
          const rect = activeEl.getBoundingClientRect();
          const containerRect = activeEl.parentElement?.getBoundingClientRect();
          if (containerRect) {
            gsap.to(indicatorRef.current, {
              x: rect.left - containerRect.left,
              width: rect.width,
              opacity: 1,
              duration: 0.4,
              ease: 'power3.out',
            });
          }
        }
      }
    }
  }, [activePath, isMobile]);

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          background: scrolled ? 'rgba(10,10,10,0.85)' : 'rgba(10,10,10,0.6)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          borderBottom: scrolled ? '1px solid rgba(251,191,36,0.15)' : '1px solid transparent',
          boxShadow: scrolled ? '0 4px 32px rgba(0,0,0,0.4), 0 0 0 1px rgba(251,191,36,0.05)' : 'none',
          transition: 'all 0.3s ease',
          zIndex: 1100,
        }}
      >
        <Container maxWidth="xl">
          <Toolbar sx={{ justifyContent: 'space-between', px: 0, minHeight: 64 }}>
            <Link
              to="/"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: 700,
                fontSize: '1.1rem',
                color: '#F8FAFC',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                textDecoration: 'none',
              }}
              aria-label="Go to homepage"
            >
              <Box sx={{ display: 'flex' }}></Box>
              <span style={{ color: '#FBBF24' }}>{'<'}</span>
              OptimumXRecon
              <span style={{ color: '#FBBF24' }}>{'>'}</span>
            </Link>

            {!isMobile && (
              <Box sx={{ display: 'flex', gap: 0.5, alignItems: 'center', position: 'relative' }}>
                <Box
                  ref={indicatorRef}
                  sx={{
                    position: 'absolute',
                    bottom: 0,
                    height: 3,
                    borderRadius: '3px 3px 0 0',
                    background: 'linear-gradient(90deg, #FBBF24, #F59E0B)',
                    boxShadow: '0 0 12px rgba(251,191,36,0.6), 0 0 24px rgba(251,191,36,0.3)',
                    opacity: 0,
                    zIndex: 1,
                    transition: 'none',
                  }}
                />
                {navLinks.map((link, i) => {
                  const highlightActive = link.name === 'Home' ? activePath === '/' :
                    activePath === link.path;

                  return (
                    <Link
                      key={link.name}
                      to={link.path}
                      ref={(el) => (navLinksRef.current[i] = el)}
                      style={{
                        position: 'relative',
                        zIndex: 2,
                        fontWeight: highlightActive ? 600 : 500,
                        color: highlightActive ? '#FBBF24' : '#94A3B8',
                        textDecoration: 'none',
                        fontSize: '0.875rem',
                        padding: '10px 16px',
                        borderRadius: '8px 8px 0 0',
                        transition: 'color 0.2s ease',
                      }}
                      aria-current={highlightActive ? 'page' : undefined}
                    >
                      {link.name}
                    </Link>
                  );
                })}
                <Box sx={{ display: 'flex', gap: 0.5, ml: 1 }}>
                  <IconButton
                    component="a"
                    href="https://github.com/OpTiMuS-mov"
                    target="_blank"
                    rel="noreferrer"
                    size="small"
                    sx={{ color: '#94A3B8', '&:hover': { color: '#FBBF24', background: 'rgba(251,191,36,0.1)' } }}
                    aria-label="GitHub"
                  >
                    <GitHubIcon fontSize="small" />
                  </IconButton>
                  <IconButton
                    component="a"
                    href="https://linkedin.com/in/avinash-kotarya-0a37b1331"
                    target="_blank"
                    rel="noreferrer"
                    size="small"
                    sx={{ color: '#94A3B8', '&:hover': { color: '#FBBF24', background: 'rgba(251,191,36,0.1)' } }}
                    aria-label="LinkedIn"
                  >
                    <LinkedInIcon fontSize="small" />
                  </IconButton>
                  <IconButton
                    component="a"
                    href="mailto:avinashkotarya@email.com"
                    size="small"
                    sx={{ color: '#94A3B8', '&:hover': { color: '#FBBF24', background: 'rgba(251,191,36,0.1)' } }}
                    aria-label="Email"
                  >
                    <EmailIcon fontSize="small" />
                  </IconButton>
                </Box>
              </Box>
            )}

            {isMobile && (
              <IconButton
                onClick={() => setMobileOpen(true)}
                sx={{ color: 'text.primary', '&:hover': { background: 'rgba(251,191,36,0.1)' } }}
                aria-label="Open menu"
                aria-expanded={mobileOpen}
              >
                <MenuIcon />
              </IconButton>
            )}
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        slotProps={{
          paper: {
            sx: {
              background: 'rgba(10,10,10,0.95)',
              backdropFilter: 'blur(24px)',
              WebkitBackdropFilter: 'blur(24px)',
              borderLeft: '1px solid rgba(251,191,36,0.15)',
              boxShadow: '-16px 0 48px rgba(0,0,0,0.5)',
            }
          }
        }}
        ModalProps={{
          keepMounted: true,
        }}
      >
        <Box sx={{ width: 280, p: 3, display: 'flex', flexDirection: 'column', height: '100%' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Typography sx={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700 }}>
                <span style={{ color: '#FBBF24' }}>{'<'}</span>OptimumXRecon<span style={{ color: '#FBBF24' }}>{'>'}</span>
              </Typography>
            </Box>
            <IconButton onClick={() => setMobileOpen(false)} sx={{ '&:hover': { background: 'rgba(251,191,36,0.1)' } }}>
              <CloseIcon />
            </IconButton>
          </Box>
          <List>
            {navLinks.map((link) => {
              const highlightActive = link.name === 'Home' ? activePath === '/' :
                activePath === link.path;

              return (
                <ListItem
                  key={link.name}
                  component={Link}
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  sx={{
                    borderRadius: 0,
                    mb: 1,
                    textDecoration: 'none',
                    px: 2,
                    py: 1.5,
                    '&:hover': { background: 'rgba(251,191,36,0.08)' },
                  }}
                >
                  <ListItemText
                    primary={link.name}
                    primaryTypographyProps={{
                      fontWeight: highlightActive ? 700 : 500,
                      color: highlightActive ? '#FBBF24' : '#F8FAFC',
                    }}
                  />
                </ListItem>
              );
            })}
          </List>
          <Box sx={{ mt: 'auto', pt: 3, borderTop: '1px solid rgba(251,191,36,0.1)' }}>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 2, textTransform: 'uppercase', letterSpacing: 2 }}>
              Connect
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <IconButton
                component="a"
                href="https://github.com/OpTiMuS-mov"
                target="_blank"
                rel="noreferrer"
                size="small"
                sx={{ color: '#94A3B8', '&:hover': { color: '#FBBF24', background: 'rgba(251,191,36,0.1)' } }}
                aria-label="GitHub"
              >
                <GitHubIcon fontSize="small" />
              </IconButton>
              <IconButton
                component="a"
                href="https://linkedin.com/in/avinash-kotarya-0a37b1331"
                target="_blank"
                rel="noreferrer"
                size="small"
                sx={{ color: '#94A3B8', '&:hover': { color: '#FBBF24', background: 'rgba(251,191,36,0.1)' } }}
                aria-label="LinkedIn"
              >
                <LinkedInIcon fontSize="small" />
              </IconButton>
              <IconButton
                component="a"
                href="mailto:avinashkotarya@email.com"
                size="small"
                sx={{ color: '#94A3B8', '&:hover': { color: '#FBBF24', background: 'rgba(251,191,36,0.1)' } }}
                aria-label="Email"
              >
                <EmailIcon fontSize="small" />
              </IconButton>
            </Box>
          </Box>
        </Box>
      </Drawer>
    </>
  );
}
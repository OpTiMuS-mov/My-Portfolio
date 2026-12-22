import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Box, Typography, Container, Card, Grid } from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import CodeIcon from '@mui/icons-material/Code';
import VideoCameraFrontIcon from '@mui/icons-material/VideoCameraFront';
import SecurityIcon from '@mui/icons-material/Security';
import BuildIcon from '@mui/icons-material/Build';
import SchoolIcon from '@mui/icons-material/School';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { label: 'Certifications', value: '8+' },
  { label: 'Languages Known', value: '3+' },
  { label: 'Technologies', value: '15+' },
  { label: 'Years of Learning', value: '2+' },
];

const details = [
  { icon: <LocationOnIcon />, label: 'Location', value: 'Indore, India' },
  { icon: <SchoolIcon />, label: 'Education', value: 'B.Tech at IPS Academy' },
  { icon: <CalendarTodayIcon />, label: 'Started', value: '2024' },
  { icon: <CodeIcon />, label: 'Focus', value: 'Defensive Security / SOC' },
];

const roles = [
  { icon: <SecurityIcon />, title: 'Defensive Security Focus', desc: 'SOC operations, log analysis, threat detection', color: '#DC2626' },
  { icon: <BuildIcon />, title: 'Python Developer', desc: 'Building tools like OptimumXRecon', color: '#F59E0B' },
  { icon: <VideoCameraFrontIcon />, title: 'Video Editor', desc: 'Creative media for college clubs', color: '#FBBF24' },
];

export default function About() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const bioRef = useRef(null);
  const detailCardsRef = useRef([]);
  const rolesContainerRef = useRef(null);
  const roleCardsRef = useRef([]);
  const statsRef = useRef(null);
  const statCardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headerRef.current,
        { opacity: 0, y: 40, clipPath: 'circle(0% at 50% 50%)' },
        { opacity: 1, y: 0, clipPath: 'circle(100% at 50% 50%)', duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: headerRef.current, start: 'top 85%', toggleActions: 'play none none none' } }
      );
      gsap.fromTo(bioRef.current,
        { opacity: 0, y: 50, clipPath: 'inset(0 100% 0 0)' },
        { opacity: 1, y: 0, clipPath: 'inset(0 0% 0 0)', duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: bioRef.current, start: 'top 80%', toggleActions: 'play none none none' } }
      );
      gsap.fromTo(detailCardsRef.current,
        { opacity: 0, y: 40, clipPath: 'circle(0% at 50% 50%)' },
        { opacity: 1, y: 0, clipPath: 'circle(100% at 50% 50%)', duration: 0.6, stagger: 0.12, ease: 'power3.out',
          scrollTrigger: { trigger: detailCardsRef.current[0]?.parentElement, start: 'top 80%', toggleActions: 'play none none none' } }
      );
      gsap.fromTo(rolesContainerRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
          scrollTrigger: { trigger: rolesContainerRef.current, start: 'top 80%', toggleActions: 'play none none none' } }
      );
      gsap.fromTo(roleCardsRef.current,
        { opacity: 0, x: -30, clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)' },
        { opacity: 1, x: 0, clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)', duration: 0.6, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: rolesContainerRef.current, start: 'top 75%', toggleActions: 'play none none none' } }
      );
      gsap.fromTo(statCardsRef.current,
        { opacity: 0, y: 30, clipPath: 'inset(100% 0 0 0)' },
        { opacity: 1, y: 0, clipPath: 'inset(0% 0 0 0)', duration: 0.6, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: statsRef.current, start: 'top 85%', toggleActions: 'play none none none' } }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleHover = (el, enter) => {
    gsap.to(el, { x: enter ? 6 : 0, borderColor: enter ? '#FBBF24' : 'rgba(251,191,36,0.15)', duration: 0.3, ease: 'power2.out' });
  };
  const handleStatHover = (el, enter) => {
    gsap.to(el, { y: enter ? -5 : 0, borderColor: enter ? '#FBBF24' : 'rgba(251,191,36,0.15)', boxShadow: enter ? '0 12px 40px rgba(251,191,36,0.1)' : 'none', duration: 0.3, ease: 'power2.out' });
  };
  const handleRoleHover = (el, enter, color) => {
    gsap.to(el, { x: enter ? 8 : 0, borderColor: enter ? color : 'rgba(251,191,36,0.15)', boxShadow: enter ? `0 8px 24px ${color}20` : 'none', duration: 0.3, ease: 'power2.out' });
  };

  return (
    <Box ref={sectionRef} id="about" sx={{ py: { xs: 6, lg: 10 }, px: 2, position: 'relative' }}>
      <Box sx={{ position: 'absolute', inset: 0, zIndex: -1, pointerEvents: 'none' }}>
        <Box sx={{ position: 'absolute', top: '20%', left: '5%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(251,191,36,0.03) 0%, transparent 70%)', filter: 'blur(80px)' }} />
        <Box sx={{ position: 'absolute', bottom: '20%', right: '5%', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,92,246,0.03) 0%, transparent 70%)', filter: 'blur(80px)' }} />
      </Box>
      
      <Container maxWidth="lg">
        <Box ref={headerRef} sx={{ textAlign: 'center', mb: 6, opacity: 0 }}>
          <Typography variant="caption" sx={{ color: '#FBBF24', textTransform: 'uppercase', letterSpacing: 3, fontFamily: "'JetBrains Mono', monospace" }}>About Me</Typography>
          <Typography variant="h2" sx={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: { xs: '2rem', md: '3.2rem' }, letterSpacing: '-0.02em', lineHeight: 1.2 }}>
            Get to know{' '}
            <Box component="span" sx={{ background: 'linear-gradient(135deg, #FBBF24, #F59E0B)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>me better</Box>
          </Typography>
        </Box>

        <Grid container spacing={3}>
          <Grid size={{ xs: 12, lg: 7 }}>
            <Card ref={bioRef} sx={{ p: { xs: 3, lg: 4 }, height: '100%', opacity: 0, border: '1px solid rgba(251,191,36,0.15)', background: 'rgba(20,20,20,0.7)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', borderRadius: 0, position: 'relative', overflow: 'hidden', '&::before': { content: '""', position: 'absolute', left: 0, top: 0, bottom: 0, width: 4, background: 'linear-gradient(180deg, #FBBF24, #F59E0B)' } }}>
              <Typography variant="h5" sx={{ mb: 2, color: '#FBBF24', fontFamily: "'Space Grotesk', sans-serif" }}>Hello there!</Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 2, lineHeight: 1.8 }}>
                I&apos;m <Box component="span" sx={{ fontWeight: 700, color: '#F8FAFC' }}>Avinash Kotarya</Box>, a passionate and driven student from
                <Box component="span" sx={{ fontWeight: 700, color: '#F8FAFC' }}> Indore, Madhya Pradesh, India</Box>. I&apos;m currently pursuing my
                B.Tech at <Box component="span" sx={{ fontWeight: 700, color: '#F8FAFC' }}>IPS Academy, Rajendra Nagar, Indore</Box>, where I started
                my academic journey in 2024.
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 2, lineHeight: 1.8 }}>
                I have a strong interest in software development, particularly in
                <Box component="span" sx={{ fontWeight: 700, color: '#F8FAFC' }}> Python</Box> and <Box component="span" sx={{ fontWeight: 700, color: '#F8FAFC' }}>C++</Box>. My cybersecurity
                journey started with VAPT and offensive techniques, and has since progressed toward
                <Box component="span" sx={{ fontWeight: 700, color: '#F8FAFC' }}> defensive security</Box> —
                <Box component="span" sx={{ fontWeight: 700, color: '#F8FAFC' }}> SOC operations</Box>,
                <Box component="span" sx={{ fontWeight: 700, color: '#F8FAFC' }}> log analysis</Box>, and
                <Box component="span" sx={{ fontWeight: 700, color: '#F8FAFC' }}> threat detection</Box>.
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 2, lineHeight: 1.8 }}>
                Beyond coding, I&apos;m a skilled <Box component="span" sx={{ fontWeight: 700, color: '#F8FAFC' }}>Video Editor</Box> with a creative eye for
                storytelling through visuals. I&apos;ve produced event reels and highlight videos for multiple college clubs
                including <Box component="span" sx={{ fontWeight: 700, color: '#F8FAFC' }}>Netryx Club</Box>, <Box component="span" sx={{ fontWeight: 700, color: '#F8FAFC' }}>TCC Club</Box>, and
                <Box component="span" sx={{ fontWeight: 700, color: '#F8FAFC' }}> Creative Club at IPS Academy</Box>.
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8 }}>
                My goal is to leverage technology to solve real-world problems and contribute
                meaningfully to the tech industry. I&apos;m always eager to take on new challenges.
              </Typography>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, lg: 5 }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.5 }}>
                {details.map((d, i) => (
                  <Card
                    key={d.label}
                    ref={(el) => (detailCardsRef.current[i] = el)}
                    sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 1.2, opacity: 0, cursor: 'default', border: '1px solid rgba(251,191,36,0.15)', background: 'rgba(20,20,20,0.6)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', borderRadius: 0, transition: 'all 0.3s ease' }}
                    onMouseEnter={(e) => handleHover(e.currentTarget, true)}
                    onMouseLeave={(e) => handleHover(e.currentTarget, false)}
                  >
                    <Box sx={{ color: '#FBBF24', display: 'flex', width: 40, height: 40, borderRadius: 0, background: 'rgba(251,191,36,0.1)', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      {d.icon}
                    </Box>
                    <Box>
                      <Typography variant="caption" color="text.disabled" sx={{ textTransform: 'uppercase', letterSpacing: 1, display: 'block', fontFamily: "'JetBrains Mono', monospace" }}>{d.label}</Typography>
                      <Typography variant="body2" fontWeight={600} sx={{ color: '#F8FAFC' }}>{d.value}</Typography>
                    </Box>
                  </Card>
                ))}
              </Box>

              <Card
                ref={rolesContainerRef}
                sx={{
                  p: 2.5, opacity: 0,
                  background: 'linear-gradient(135deg, rgba(10,10,10,0.9) 0%, rgba(20,20,20,0.7) 100%)',
                  border: '1px solid rgba(251,191,36,0.15)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  borderRadius: 0,
                }}
              >
                <Typography variant="caption" sx={{ color: '#FBBF24', textTransform: 'uppercase', letterSpacing: 2, fontFamily: "'JetBrains Mono', monospace", display: 'block', mb: 2 }}>
                  What I Do
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  {roles.map((role, i) => (
                    <Card
                      key={role.title}
                      ref={(el) => (roleCardsRef.current[i] = el)}
                      variant="outlined"
                      sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 1.5, borderColor: 'rgba(251,191,36,0.15)', cursor: 'default', opacity: 0, background: 'rgba(20,20,20,0.5)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)', borderRadius: 0, transition: 'all 0.3s ease' }}
                      onMouseEnter={(e) => handleRoleHover(e.currentTarget, true, role.color)}
                      onMouseLeave={(e) => handleRoleHover(e.currentTarget, false, role.color)}
                    >
                      <Box sx={{ width: 48, height: 48, borderRadius: 10, background: `${role.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: role.color, flexShrink: 0 }}>
                        {role.icon}
                      </Box>
                      <Box>
                        <Typography variant="body2" fontWeight={700} sx={{ lineHeight: 1.2, color: '#F8FAFC' }}>{role.title}</Typography>
                        <Typography variant="caption" color="text.disabled" sx={{ lineHeight: 1.3 }}>{role.desc}</Typography>
                      </Box>
                    </Card>
                  ))}
                </Box>
              </Card>
            </Box>
          </Grid>
        </Grid>

        <Box ref={statsRef}>
          <Grid container spacing={2} sx={{ mt: 5 }}>
            {stats.map((s, i) => (
              <Grid key={s.label} size={{ xs: 6, md: 3 }}>
                <Card
                  ref={(el) => (statCardsRef.current[i] = el)}
                  sx={{ p: 3, textAlign: 'center', opacity: 0, cursor: 'default', border: '1px solid rgba(251,191,36,0.15)', background: 'rgba(20,20,20,0.6)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', borderRadius: 0, transition: 'all 0.3s ease', position: 'relative', overflow: 'hidden', '&::before': { content: '""', position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(90deg, #FBBF24, #F59E0B)', opacity: 0, transition: 'opacity 0.3s ease' }, '&:hover::before': { opacity: 1 } }}
                  onMouseEnter={(e) => handleStatHover(e.currentTarget, true)}
                  onMouseLeave={(e) => handleStatHover(e.currentTarget, false)}
                >
                  <Typography variant="h4" sx={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: 2, background: 'linear-gradient(135deg, #FBBF24, #F59E0B)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>{s.value}</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1, fontFamily: "'JetBrains Mono', monospace", fontSize: '0.8rem' }}>{s.label}</Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}
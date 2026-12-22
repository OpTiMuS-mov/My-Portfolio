import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Box, Typography, Container, Card, Chip } from '@mui/material';
import TimelineIcon from '@mui/icons-material/Timeline';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import VideoCameraBackIcon from '@mui/icons-material/VideoCameraBack';
import BugReportIcon from '@mui/icons-material/BugReport';
import SecurityIcon from '@mui/icons-material/Security';

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    title: 'VAPT Analyst',
    company: 'Cybergrow',
    location: 'Indore, MP',
    period: '2024 – Present',
    type: 'Specialization',
    typeColor: '#DC2626',
    icon: <BugReportIcon />,
    description: 'Performing Vulnerability Assessment and Penetration Testing on web applications and networks. Identifying security loopholes and suggesting mitigation strategies.',
    skills: ['VAPT', 'Burp Suite', 'Nmap', 'Metasploit', 'OWASP Top 10'],
  },
  {
    title: 'Cyber Security Intern',
    company: 'Cybergrow',
    location: 'Indore, MP',
    period: 'Jan 2025 – Apr 2025',
    type: 'Internship',
    typeColor: '#FBBF24',
    icon: <SecurityIcon />,
    description: 'Conducted vulnerability assessments and penetration testing for client applications. Identified critical security flaws and provided remediation recommendations.',
    skills: ['VAPT', 'Burp Suite', 'Nmap', 'Report Writing'],
  },
  {
    title: 'Freelance Security Consultant',
    company: 'Self-Employed',
    location: 'Remote',
    period: '2024 – Present',
    type: 'Freelance',
    typeColor: '#F59E0B',
    icon: <RocketLaunchIcon />,
    description: 'Providing cybersecurity consultation and penetration testing services to small businesses. Conducting security audits and vulnerability assessments.',
    skills: ['OSINT', 'Network Security', 'Python', 'Kali Linux'],
  },
  {
    title: 'Video Editor',
    company: 'Netryx Club, IPS Academy',
    location: 'Indore, MP',
    period: '2024 – Present',
    type: 'Club Leadership',
    typeColor: '#16a34a',
    icon: <VideoCameraBackIcon />,
    description: 'Creating and editing promotional videos, event coverage, and social media content for the college club. Managing video production workflow from concept to final output.',
    skills: ['Video Editing', 'Adobe Premiere Pro', 'After Effects', 'Content Creation'],
  },
];

export default function Experience() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const leftCardsRef = useRef([]);
  const rightCardsRef = useRef([]);
  const centerLineRef = useRef(null);
  const dotRefs = useRef([]);
  const connectorRefs = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headerRef.current,
        { opacity: 0, y: 40, clipPath: 'circle(0% at 50% 50%)' },
        { opacity: 1, y: 0, clipPath: 'circle(100% at 50% 50%)', duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: headerRef.current, start: 'top 85%', toggleActions: 'play none none none' } }
      );
      gsap.fromTo(centerLineRef.current,
        { scaleY: 0 },
        { scaleY: 1, duration: 1.2, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none none' } }
      );
      leftCardsRef.current.forEach((card, i) => {
        if (!card) return;
        gsap.fromTo(card,
          { opacity: 0, x: -60, clipPath: 'inset(0 100% 0 0)' },
          { opacity: 1, x: 0, clipPath: 'inset(0 0% 0 0)', duration: 0.7, delay: i * 0.2, ease: 'power3.out',
            scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none none none' } }
        );
      });
      rightCardsRef.current.forEach((card, i) => {
        if (!card) return;
        gsap.fromTo(card,
          { opacity: 0, x: 60, clipPath: 'inset(0 0 0 100%)' },
          { opacity: 1, x: 0, clipPath: 'inset(0 0 0 0%)', duration: 0.7, delay: i * 0.2, ease: 'power3.out',
            scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none none none' } }
        );
      });
      dotRefs.current.forEach((dot, i) => {
        if (!dot) return;
        gsap.fromTo(dot,
          { scale: 0 },
          { scale: 1, duration: 0.4, delay: 0.3 + i * 0.15, ease: 'back.out(2)',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none none' } }
        );
      });
      connectorRefs.current.forEach((connector, i) => {
        if (!connector) return;
        gsap.fromTo(connector,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.6, delay: 0.4 + i * 0.15, ease: 'power3.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none none' } }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleCardHover = (el, enter) => {
    gsap.to(el, { y: enter ? -6 : 0, boxShadow: enter ? '0 12px 40px rgba(251,191,36,0.1)' : 'none', duration: 0.3, ease: 'power2.out' });
  };

  return (
    <Box ref={sectionRef} id="experience" sx={{ py: { xs: 6, lg: 10 }, px: 2, background: 'transparent', position: 'relative', overflow: 'hidden' }}>
      <Box sx={{ position: 'absolute', inset: 0, zIndex: -1, pointerEvents: 'none' }}>
        <Box sx={{ position: 'absolute', top: '10%', left: '5%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(251,191,36,0.02) 0%, transparent 70%)', filter: 'blur(80px)' }} />
        <Box sx={{ position: 'absolute', bottom: '10%', right: '5%', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,92,246,0.02) 0%, transparent 70%)', filter: 'blur(80px)' }} />
      </Box>
      
      <Container maxWidth="lg">
        <Box ref={headerRef} sx={{ textAlign: 'center', mb: 6, opacity: 0 }}>
          <Typography variant="caption" sx={{ color: '#FBBF24', textTransform: 'uppercase', letterSpacing: 3, fontFamily: "'JetBrains Mono', monospace" }}>Experience</Typography>
          <Typography variant="h2" sx={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: { xs: '2rem', md: '3.2rem' }, letterSpacing: '-0.02em', lineHeight: 1.2 }}>
            Professional{' '}
            <Box component="span" sx={{ background: 'linear-gradient(135deg, #FBBF24, #F59E0B)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>journey</Box>
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mt: 2, maxWidth: 600, mx: 'auto' }}>
            My path through cybersecurity, development, and creative roles — each experience shaping my technical perspective.
          </Typography>
        </Box>

        <Box sx={{ position: 'relative' }}>
          <Box
            ref={centerLineRef}
            sx={{
              position: 'absolute',
              left: '50%',
              top: 0,
              bottom: 0,
              width: 3,
              background: 'linear-gradient(180deg, #FBBF24, #DC2626, #F59E0B, #16a34a)',
              transform: 'translateX(-50%)',
              transformOrigin: 'top',
              borderRadius: 2,
              zIndex: 1,
              display: { xs: 'none', md: 'block' },
              boxShadow: '0 0 10px rgba(251,191,36,0.2)',
            }}
          />

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {experiences.map((exp, i) => {
              const isLeft = i % 2 === 0;
              return (
                <Box key={exp.title} sx={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Box
                    ref={(el) => (dotRefs.current[i] = el)}
                    sx={{
                      position: 'absolute',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      width: 18,
                      height: 18,
                      borderRadius: '50%',
                      background: exp.typeColor,
                      border: '4px solid #0A0A0A',
                      zIndex: 2,
                      display: { xs: 'none', md: 'block' },
                      boxShadow: `0 0 16px ${exp.typeColor}80, 0 0 0 2px ${exp.typeColor}40`,
                      transition: 'all 0.3s ease',
                    }}
                  />

                  <Box
                    ref={(el) => (connectorRefs.current[i] = el)}
                    sx={{
                      position: 'absolute',
                      top: '50%',
                      height: 2,
                      background: `linear-gradient(${isLeft ? '270deg' : '90deg'}, ${exp.typeColor}80, transparent)`,
                      zIndex: 1,
                      display: { xs: 'none', md: 'block' },
                      transformOrigin: isLeft ? 'right' : 'left',
                      ...(isLeft
                        ? { right: '50%', width: 'calc(5% + 12px)', transform: 'translateY(-50%)' }
                        : { left: '50%', width: 'calc(5% + 12px)', transform: 'translateY(-50%)' }
                      ),
                    }}
                  />

                  <Box sx={{
                    width: { xs: '100%', md: '45%' },
                    ml: { xs: 0, md: isLeft ? 0 : 'auto' },
                    mr: { xs: 0, md: isLeft ? 'auto' : 0 },
                    pr: { xs: 0, md: isLeft ? 6 : 0 },
                    pl: { xs: 0, md: isLeft ? 0 : 6 },
                    display: 'flex',
                    justifyContent: { xs: 'center', md: isLeft ? 'flex-end' : 'flex-start' },
                  }}>
                    <Card
                      ref={(el) => {
                        if (isLeft) leftCardsRef.current[i] = el;
                        else rightCardsRef.current[i] = el;
                      }}
                      sx={{
                        p: 3,
                        width: '100%',
                        maxWidth: '100%',
                        borderLeft: isLeft ? `4px solid ${exp.typeColor}` : 'none',
                        borderRight: isLeft ? 'none' : `4px solid ${exp.typeColor}`,
                        borderTop: 'none',
                        borderBottom: 'none',
                        opacity: 0,
                        cursor: 'default',
                        background: 'rgba(20,20,20,0.7)',
                        backdropFilter: 'blur(16px)',
                        WebkitBackdropFilter: 'blur(16px)',
                        borderRadius: 0,
                        borderColor: 'rgba(251,191,36,0.15)',
                        boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
                        transition: 'all 0.3s ease',
                        position: 'relative',
                        '&::before': {
                          content: '""',
                          position: 'absolute',
                          top: 0,
                          left: isLeft ? 0 : 'auto',
                          right: isLeft ? 'auto' : 0,
                          width: 4,
                          height: '100%',
                          background: `linear-gradient(180deg, ${exp.typeColor}, ${exp.typeColor}80)`,
                          opacity: 0,
                          transition: 'opacity 0.3s ease',
                        },
                        '&:hover::before': { opacity: 1 },
                        '&:hover': { 
                          borderColor: exp.typeColor,
                          boxShadow: `0 12px 48px rgba(0,0,0,0.5), 0 0 0 1px ${exp.typeColor}30`,
                        },
                      }}
                      onMouseEnter={(e) => handleCardHover(e.currentTarget, true)}
                      onMouseLeave={(e) => handleCardHover(e.currentTarget, false)}
                    >
                      <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start', mb: 2 }}>
                        <Box sx={{ width: 52, height: 52, borderRadius: 0, background: `${exp.typeColor}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: exp.typeColor, flexShrink: 0 }}>
                          {exp.icon}
                        </Box>
                        <Box sx={{ flex: 1, minWidth: 0 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                            <Typography variant="h6" sx={{ fontSize: '1.1rem', color: '#F8FAFC', fontFamily: "'Space Grotesk', sans-serif" }}>{exp.title}</Typography>
                            <Chip label={exp.type} size="small" sx={{ height: 22, fontSize: '0.65rem', background: `${exp.typeColor}20`, color: exp.typeColor, fontWeight: 600, fontFamily: "'JetBrains Mono', monospace" }} />
                          </Box>
                          <Typography variant="body2" sx={{ color: '#94A3B8', mt: 0.5 }}>{exp.company} · {exp.location}</Typography>
                        </Box>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                        <TimelineIcon sx={{ fontSize: 14, color: '#64748B' }} />
                        <Typography variant="caption" sx={{ fontFamily: "'JetBrains Mono', monospace", color: '#64748B' }}>{exp.period}</Typography>
                      </Box>
                      <Typography variant="body2" sx={{ lineHeight: 1.7, mb: 2, color: '#CBD5E1' }}>{exp.description}</Typography>
                      <Box sx={{ display: 'flex', gap: 0.75, flexWrap: 'wrap' }}>
                        {exp.skills.map((skill) => (
                          <Chip key={skill} label={skill} size="small" sx={{ background: 'rgba(20,20,20,0.5)', color: '#94A3B8', fontSize: '0.7rem', border: '1px solid rgba(251,191,36,0.15)', fontWeight: 500, fontFamily: "'JetBrains Mono', monospace" }} />
                        ))}
                      </Box>
                    </Card>
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
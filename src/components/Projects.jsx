import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiGithub, FiVideo, FiCode } from 'react-icons/fi';
import { SiInstagram } from 'react-icons/si';
import { Box, Typography, Container, Card, Chip, Grid } from '@mui/material';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    title: 'OptimumXRecon',
    description: 'Modular Python reconnaissance toolkit. Features DNS lookups, port scanning, WHOIS, SSL/TLS info, HTTP security headers, technology detection, and subdomain enumeration. Team: Avinash Kotarya (Team Lead / Backend), Yash Sunsariya (Frontend), Garima Mandloi (Testing & Documentation).',
    tech: ['Python', 'argparse', 'requests', 'dnspython', 'python-whois', 'Rich'],
    color: '#FBBF24',
    github: 'https://github.com/OpTiMuS-mov/OptimumXRecon',
    type: 'code',
    featured: true,
    category: 'Cybersecurity',
  },
  {
    id: 2,
    title: 'SOC Investigation Reports',
    description: 'Ongoing collection of documented cybersecurity investigations: Brutus (Linux SSH brute-force log analysis), Assistant (Windows PCA artefact analysis), CincoDeTiburon (PCAPNG network traffic analysis), Logjammer (Windows event-log DFIR). Evidence-based, conservative ATT&CK mapping.',
    tech: ['Linux', 'Windows Forensics', 'PCAP', 'MITRE ATT&CK'],
    color: '#DC2626',
    github: 'https://github.com/OpTiMuS-mov/SOC-Investigation-Reports',
    type: 'code',
    featured: true,
    category: 'Cybersecurity',
  },
  {
    id: 3,
    title: 'Netryx Club Inauguration',
    description: 'Event highlight reel capturing the official inauguration of the Netryx Club — marking the beginning of a new chapter in tech and innovation at IPS Academy.',
    tech: ['Event Production', 'Video Editing'],
    color: '#16a34a',
    reel: 'https://www.instagram.com/reel/DOst5qVATsL/',
    type: 'reel',
    featured: false,
    category: 'Content Creation',
  },
  {
    id: 4,
    title: 'Netryx Club Reveal',
    description: 'A high-energy reveal video unveiling the Netryx Club identity, building hype and excitement among the student community at IPS Academy.',
    tech: ['Event Production', 'Video Editing'],
    color: '#22C55E',
    reel: 'https://www.instagram.com/reel/DOqaTmiCXAK/',
    type: 'reel',
    featured: false,
    category: 'Content Creation',
  },
  {
    id: 4,
    title: 'TCC x BEIYO Collaboration',
    description: 'A dynamic collaboration project between TCC Club and BEIYO, showcasing the synergy of creativity and innovation through compelling visual content.',
    tech: ['Collaboration', 'Content Creation'],
    color: '#F59E0B',
    reel: 'https://www.instagram.com/reel/DPveCtmkk7E/',
    type: 'reel',
    featured: false,
    category: 'Content Creation',
  },
  {
    id: 5,
    title: 'TCC Club Rishikesh Travel',
    description: "A travel vlog documenting the TCC Club's journey to Rishikesh — capturing adventure, bonding, and unforgettable moments amidst the mountains and Ganges.",
    tech: ['Travel Vlog', 'Storytelling'],
    color: '#DC2626',
    reel: 'https://www.instagram.com/reel/DPZEg7_jD00/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
    type: 'reel',
    featured: false,
    category: 'Content Creation',
  },
  {
    id: 6,
    title: 'Netryx x Ai Open sec x Cloud Ai Tech Collaboration',
    description: 'A creative showcase of the collaborative efforts between Netryx, Ai Open Sec, and Cloud Ai Tech, highlighting innovative projects and shared visions in the tech community.',
    tech: ['Creative Direction', 'Visual Design'],
    color: '#FBBF24',
    reel: 'https://www.instagram.com/reel/Dang9JUofrt/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
    type: 'reel',
    featured: false,
    category: 'Content Creation',
  },
  {
    id: 7,
    title: 'TCC Reveal',
    description: 'An exciting surprise reveal video for the TCC Club, crafted to surprise and engage the audience with a dramatic unveiling.',
    tech: ['Video Production', 'Event Coverage'],
    color: '#8B5CF6',
    reel: 'https://www.instagram.com/reel/DPMsy-OjGKT/',
    type: 'reel',
    featured: false,
    category: 'Content Creation',
  },
];

const categories = ['All', 'Cybersecurity', 'Content Creation'];

function ProjectCard({ project, index, isVisible }) {
  const cardRef = useRef(null);
  const [hoverState, setHoverState] = useState({ x: 0, y: 0, isHovering: false });

  useEffect(() => {
    if (isVisible && cardRef.current) {
      gsap.fromTo(cardRef.current,
        { opacity: 0, y: 40, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, delay: index * 0.08, ease: 'power3.out' }
      );
    }
  }, [isVisible, index]);

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (rect) {
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
      setHoverState({ x, y, isHovering: true });
    }
  };

  const handleMouseLeave = () => {
    setHoverState({ x: 0, y: 0, isHovering: false });
  };

  const handleLinkHover = (el, enter) => {
    gsap.to(el, { scale: enter ? 1.15 : 1, color: enter ? '#FBBF24' : '#94A3B8', duration: 0.2, ease: 'power2.out' });
  };

  const tiltStyle = hoverState.isHovering ? {
    transform: `perspective(1000px) rotateX(${-hoverState.y}deg) rotateY(${hoverState.x}deg) translateZ(10px) scale(1.02)`,
  } : {
    transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px) scale(1)',
  };

  const iconComponents = {
    code: <FiCode size={24} />,
    reel: <FiVideo size={24} />,
  };

  return (
    <Card
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      sx={{
        p: 0,
        opacity: isVisible ? 1 : 0,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        background: 'rgba(20,20,20,0.7)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: '1px solid rgba(251,191,36,0.15)',
        borderRadius: 0,
        boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
        transition: 'all 0.3s ease',
        transformStyle: 'preserve-3d',
        perspective: 1000,
        position: 'relative',
        overflow: 'hidden',
        ...tiltStyle,
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: 0,
          background: `linear-gradient(135deg, ${project.color}08 0%, transparent 50%)`,
          opacity: hoverState.isHovering ? 1 : 0,
          transition: 'opacity 0.3s ease',
          pointerEvents: 'none',
          zIndex: 1,
        },
      }}
    >
      <Box sx={{ position: 'relative', zIndex: 2, p: 3, display: 'flex', flexDirection: 'column', height: '100%' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box sx={{ width: 44, height: 44, borderRadius: 10, background: `${project.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: project.color }}>
              {iconComponents[project.type]}
            </Box>
            <Chip
              label={project.category}
              size="small"
              sx={{ height: 22, fontSize: '0.65rem', background: `${project.color}20`, color: project.color, fontWeight: 600, fontFamily: "'JetBrains Mono', monospace" }}
            />
          </Box>
          <Box sx={{ display: 'flex', gap: 0.5 }}>
            {project.github && (
              <Box
                component="a"
                href={project.github}
                target="_blank"
                rel="noreferrer"
                sx={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  width: 36, height: 36, borderRadius: 0,
                  border: '1px solid rgba(251,191,36,0.2)', color: '#94A3B8',
                  background: 'rgba(20,20,20,0.5)',
                  backdropFilter: 'blur(8px)',
                  WebkitBackdropFilter: 'blur(8px)',
                  transition: 'all 0.2s ease',
                  '&:hover': { borderColor: '#FBBF24', color: '#FBBF24', background: 'rgba(251,191,36,0.1)', transform: 'scale(1.1)' },
                }}
                aria-label={`View ${project.title} on GitHub`}
                onMouseEnter={(e) => handleLinkHover(e.currentTarget, true)}
                onMouseLeave={(e) => handleLinkHover(e.currentTarget, false)}
              >
                <FiGithub size={16} />
              </Box>
            )}
            {project.reel && (
              <Box
                component="a"
                href={project.reel}
                target="_blank"
                rel="noreferrer"
                sx={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  width: 36, height: 36, borderRadius: 0,
                  border: '1px solid rgba(251,191,36,0.2)', color: '#94A3B8',
                  background: 'rgba(20,20,20,0.5)',
                  backdropFilter: 'blur(8px)',
                  WebkitBackdropFilter: 'blur(8px)',
                  transition: 'all 0.2s ease',
                  '&:hover': { borderColor: '#FBBF24', color: '#FBBF24', background: 'rgba(251,191,36,0.1)', transform: 'scale(1.1)' },
                }}
                aria-label={`View ${project.title} on Instagram`}
                onMouseEnter={(e) => handleLinkHover(e.currentTarget, true)}
                onMouseLeave={(e) => handleLinkHover(e.currentTarget, false)}
              >
                <SiInstagram size={16} />
              </Box>
            )}
          </Box>
        </Box>

        <Typography variant="h6" sx={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, mb: 1.5, color: '#F8FAFC' }}>
          {project.title}
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.7, flex: 1 }}>
          {project.description}
        </Typography>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, pt: 1 }}>
          {project.tech.map((t) => (
            <Chip
              key={t}
              label={t}
              size="small"
              sx={{ height: 24, fontSize: '0.7rem', background: `${project.color}10`, color: project.color, border: `1px solid ${project.color}30`, fontWeight: 500, fontFamily: "'JetBrains Mono', monospace" }}
            />
          ))}
        </Box>
      </Box>
      <Box
        sx={{
          position: 'absolute',
          bottom: -60,
          right: -60,
          width: 180,
          height: 180,
          borderRadius: '50%',
          background: project.color,
          filter: 'blur(80px)',
          opacity: hoverState.isHovering ? 0.1 : 0,
          transition: 'opacity 0.4s ease',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />
    </Card>
  );
}

export default function Projects() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const ctaRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [visibleProjects, setVisibleProjects] = useState({});

  const filteredProjects = projects.filter(p => 
    activeCategory === 'All' || p.category === activeCategory
  );

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headerRef.current,
        { opacity: 0, y: 40, clipPath: 'circle(0% at 50% 50%)' },
        { opacity: 1, y: 0, clipPath: 'circle(100% at 50% 50%)', duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: headerRef.current, start: 'top 85%', toggleActions: 'play none none none' } }
      );
      if (ctaRef.current) {
        gsap.fromTo(ctaRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out',
            scrollTrigger: { trigger: ctaRef.current, start: 'top 90%', toggleActions: 'play none none none' } }
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    filteredProjects.forEach((p, i) => {
      setTimeout(() => {
        setVisibleProjects(prev => ({ ...prev, [p.id]: true }));
      }, i * 80);
    });
    projects.filter(p => !filteredProjects.includes(p)).forEach(p => {
      setVisibleProjects(prev => ({ ...prev, [p.id]: false }));
    });
  }, [activeCategory]);

  return (
    <Box ref={sectionRef} id="projects" sx={{ py: { xs: 6, lg: 10 }, px: 2, position: 'relative', background: 'transparent' }}>
      <Box sx={{ position: 'absolute', inset: 0, zIndex: -1, pointerEvents: 'none' }}>
        <Box sx={{ position: 'absolute', top: '10%', left: '5%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(251,191,36,0.02) 0%, transparent 70%)', filter: 'blur(80px)' }} />
        <Box sx={{ position: 'absolute', bottom: '10%', right: '5%', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,92,246,0.02) 0%, transparent 70%)', filter: 'blur(80px)' }} />
      </Box>
      
      <Container maxWidth="xl">
        <Box ref={headerRef} sx={{ textAlign: 'center', mb: 4, opacity: 0 }}>
          <Typography variant="caption" sx={{ color: '#FBBF24', textTransform: 'uppercase', letterSpacing: 3, fontFamily: "'JetBrains Mono', monospace" }}>Projects</Typography>
          <Typography variant="h2" sx={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: { xs: '2rem', md: '3.2rem' }, letterSpacing: '-0.02em', lineHeight: 1.2 }}>
            Things I&apos;ve <span className="gradient-text">built</span>
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mt: 2, maxWidth: 600, mx: 'auto' }}>
            A collection of projects showcasing my journey across cybersecurity, development, and content creation.
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: 'center', mb: 5 }}>
          {categories.map((cat) => (
            <Chip
              key={cat}
              label={cat}
              onClick={() => setActiveCategory(cat)}
              sx={{
                height: 36,
                fontSize: '0.8rem',
                fontWeight: activeCategory === cat ? 700 : 500,
                background: activeCategory === cat ? 'linear-gradient(135deg, #FBBF24, #D97706)' : 'rgba(20,20,20,0.7)',
                color: activeCategory === cat ? '#0A0A0A' : '#94A3B8',
                border: activeCategory === cat ? 'none' : '1px solid rgba(251,191,36,0.15)',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                borderRadius: 0,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                '&:hover': {
                  background: activeCategory === cat ? 'linear-gradient(135deg, #FCD34D, #FBBF24)' : 'rgba(251,191,36,0.1)',
                  borderColor: activeCategory === cat ? 'none' : '#FBBF24',
                  color: activeCategory === cat ? '#0A0A0A' : '#FBBF24',
                },
              }}
            />
          ))}
        </Box>

        <Grid container spacing={3} sx={{ mb: 5 }}>
          {filteredProjects.map((project, i) => (
            <Grid key={project.id} size={{ xs: 12, md: project.featured ? 12 : 6 }} style={{ opacity: visibleProjects[project.id] ? 1 : 0, transition: 'opacity 0.3s ease' }}>
              <ProjectCard project={project} index={i} isVisible={visibleProjects[project.id]} />
            </Grid>
          ))}
        </Grid>

        {filteredProjects.length === 0 && (
          <Box sx={{ textAlign: 'center', py: 6, opacity: 0.6 }}>
            <Typography variant="h6" color="text.secondary">No projects found in this category</Typography>
          </Box>
        )}

        <Box ref={ctaRef} sx={{ opacity: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, p: 3, border: '1px dashed rgba(251,191,36,0.2)', borderRadius: 0, background: 'rgba(20,20,20,0.5)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' }}>
          <Box sx={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(251,191,36,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FBBF24' }}>
            <FiCode size={20} />
          </Box>
          <Typography variant="body1" color="text.secondary">
            More projects coming soon as I continue learning and building!
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
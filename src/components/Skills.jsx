import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Box, Typography, Container, Card, Grid } from '@mui/material';
import SecurityIcon from '@mui/icons-material/Security';
import DevicesIcon from '@mui/icons-material/Devices';
import TerminalIcon from '@mui/icons-material/Terminal';
import CloudIcon from '@mui/icons-material/Cloud';
import CodeIcon from '@mui/icons-material/Code';
import BugReportIcon from '@mui/icons-material/BugReport';

gsap.registerPlugin(ScrollTrigger);

const skillIcons = {
  'Cybersecurity Fundamentals': '🛡️',
  'Penetration Testing (VAPT)': '🎯',
  'Network Security': '🌐',
  'OSINT': '🔍',
  'Threat Analysis': '⚠️',
  'Security Auditing': '📋',
  'Kali Linux': '🐧',
  'Wireshark': '📡',
  'Burp Suite': '⚔️',
  'Nmap': '🛰️',
  'Metasploit': '💥',
  'VirusTotal API': '🔗',
  'Python': '🐍',
  'Java': '☕',
  'C++': '⚙️',
  'JavaScript/TypeScript': '📜',
  'SQL': '🗄️',
  'Bash/Shell': '💻',
  'Git & GitHub': '🌿',
  'VS Code': '📝',
  'Docker': '🐳',
  'Linux Administration': '🐧',
  'CI/CD': '🔄',
  'REST APIs': '🔌',
  'TCP/IP & Network Protocols': '📡',
  'Linux (Kali, Ubuntu)': '🐧',
  'Windows Internals': '🪟',
  'DNS & HTTP/HTTPS': '🌐',
  'Firewall Configuration': '🧱',
  'Virtualization': '☁️',
  'OWASP Top 10': '📋',
  'MITRE ATT&CK': '🎯',
  'NIST Cybersecurity Framework': '📐',
  'Secure Code Review': '🔍',
  'Incident Response': '🚨',
  'Malware Analysis Basics': '🦠',
};

const categories = [
  {
    title: 'Cybersecurity',
    icon: <SecurityIcon />,
    color: '#FBBF24',
    skills: [
      { name: 'Cybersecurity Fundamentals', level: 85 },
      { name: 'Penetration Testing (VAPT)', level: 80 },
      { name: 'Network Security', level: 75 },
      { name: 'OSINT', level: 70 },
      { name: 'Threat Analysis', level: 65 },
      { name: 'Security Auditing', level: 70 },
    ],
  },
  {
    title: 'Security Tools',
    icon: <TerminalIcon />,
    color: '#F59E0B',
    skills: [
      { name: 'Kali Linux', level: 80 },
      { name: 'Wireshark', level: 75 },
      { name: 'Burp Suite', level: 70 },
      { name: 'Nmap', level: 75 },
      { name: 'Metasploit', level: 65 },
      { name: 'VirusTotal API', level: 70 },
    ],
  },
  {
    title: 'Programming',
    icon: <CodeIcon />,
    color: '#8B5CF6',
    skills: [
      { name: 'Python', level: 80 },
      { name: 'Java', level: 75 },
      { name: 'C++', level: 70 },
      { name: 'JavaScript/TypeScript', level: 65 },
      { name: 'SQL', level: 70 },
      { name: 'Bash/Shell', level: 70 },
    ],
  },
  {
    title: 'Development Tools',
    icon: <DevicesIcon />,
    color: '#16a34a',
    skills: [
      { name: 'Git & GitHub', level: 80 },
      { name: 'VS Code', level: 85 },
      { name: 'Docker', level: 60 },
      { name: 'Linux Administration', level: 75 },
      { name: 'CI/CD', level: 55 },
      { name: 'REST APIs', level: 70 },
    ],
  },
  {
    title: 'Networking & OS',
    icon: <CloudIcon />,
    color: '#06B6D4',
    skills: [
      { name: 'TCP/IP & Network Protocols', level: 75 },
      { name: 'Linux (Kali, Ubuntu)', level: 80 },
      { name: 'Windows Internals', level: 65 },
      { name: 'DNS & HTTP/HTTPS', level: 75 },
      { name: 'Firewall Configuration', level: 60 },
      { name: 'Virtualization', level: 65 },
    ],
  },
  {
    title: 'Security Frameworks',
    icon: <BugReportIcon />,
    color: '#DC2626',
    skills: [
      { name: 'OWASP Top 10', level: 80 },
      { name: 'MITRE ATT&CK', level: 65 },
      { name: 'NIST Cybersecurity Framework', level: 60 },
      { name: 'Secure Code Review', level: 65 },
      { name: 'Incident Response', level: 55 },
      { name: 'Malware Analysis Basics', level: 50 },
    ],
  },
];

function SkillBar({ color, level, name }) {
  // Unique animation name per skill so each bar fills to its own level.
  // A shared '@keyframes skillBarFill' name caused every bar to resolve to the
  // last-defined keyframe (50%), leaving all bars stuck at half.
  const animName = `skillBarFill-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  return (
    <Box sx={{ mb: 1.5 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
        <Typography variant="body2" fontWeight={600}></Typography>
        <Typography variant="caption" color="text.disabled">{level}%</Typography>
      </Box>
      <Box
        sx={{
          height: 6,
          borderRadius: 3,
          backgroundColor: '#1E1E1E',
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        <Box
          sx={{
            height: '100%',
            width: `${level}%`,
            borderRadius: 3,
            background: `linear-gradient(90deg, ${color}, ${color}dd)`,
            boxShadow: `0 0 8px ${color}40`,
            transformOrigin: 'left',
            animation: `${animName} 1s ease-out forwards`,
            [`@keyframes ${animName}`]: {
              from: { width: 0 },
              to: { width: `${level}%` },
            },
          }}
        />
      </Box>
    </Box>
  );
}

export default function Skills() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const categoryCardsRef = useRef([]);
  const skillTilesRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headerRef.current,
        { opacity: 0, y: 40, clipPath: 'circle(0% at 50% 50%)' },
        { opacity: 1, y: 0, clipPath: 'circle(100% at 50% 50%)', duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: headerRef.current, start: 'top 85%', toggleActions: 'play none none none' } }
      );
      categoryCardsRef.current.forEach((card, ci) => {
        if (!card) return;
        gsap.fromTo(card,
          { opacity: 0, y: 50, clipPath: 'circle(0% at 50% 50%)' },
          { opacity: 1, y: 0, clipPath: 'circle(100% at 50% 50%)', duration: 0.8, delay: ci * 0.1, ease: 'power3.out',
            scrollTrigger: { trigger: card, start: 'top 82%', toggleActions: 'play none none none' } }
        );
      });
      const flatTiles = skillTilesRef.current.filter(Boolean);
      gsap.fromTo(flatTiles,
        { opacity: 0, y: 30, clipPath: 'inset(100% 0 0 0)' },
        { opacity: 1, y: 0, clipPath: 'inset(0% 0 0 0)', duration: 0.5, stagger: 0.05, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 60%', toggleActions: 'play none none none' } }
        );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleTileHover = (el, enter, color) => {
    gsap.to(el, {
      y: enter ? -8 : 0,
      boxShadow: enter ? `0 16px 48px ${color}20` : 'none',
      borderColor: enter ? color : 'rgba(251,191,36,0.15)',
      duration: 0.3, ease: 'power2.out',
    });
  };



  return (
    <Box ref={sectionRef} id="skills" sx={{ py: { xs: 6, lg: 10 }, px: 2, position: 'relative', background: 'transparent' }}>
      <Box sx={{ position: 'absolute', inset: 0, zIndex: -1, pointerEvents: 'none' }}>
        <Box sx={{ position: 'absolute', top: '10%', left: '5%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(251,191,36,0.02) 0%, transparent 70%)', filter: 'blur(80px)' }} />
        <Box sx={{ position: 'absolute', bottom: '10%', right: '5%', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,92,246,0.02) 0%, transparent 70%)', filter: 'blur(80px)' }} />
      </Box>
      
      <Container maxWidth="xl">
        <Box ref={headerRef} sx={{ textAlign: 'center', mb: 6, opacity: 0 }}>
          <Typography variant="caption" sx={{ color: '#FBBF24', textTransform: 'uppercase', letterSpacing: 3, fontFamily: "'JetBrains Mono', monospace" }}>Skills</Typography>
          <Typography variant="h2" sx={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: { xs: '2rem', md: '3.2rem' }, letterSpacing: '-0.02em', lineHeight: 1.2 }}>
            Technologies I{' '}
            <Box component="span" sx={{ background: 'linear-gradient(135deg, #FBBF24, #F59E0B)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>work with</Box>
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mt: 2, maxWidth: 600, mx: 'auto' }}>
            A curated collection of technologies, tools, and frameworks I&apos;ve worked with across cybersecurity, development, and infrastructure domains.
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
          {categories.map((cat, ci) => (
            <Card key={cat.title} ref={(el) => (categoryCardsRef.current[ci] = el)} sx={{ p: { xs: 2.5, lg: 3 }, opacity: 0, border: '1px solid rgba(251,191,36,0.15)', background: 'rgba(20,20,20,0.7)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', borderRadius: 0, position: 'relative', '&::before': { content: '""', position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${cat.color}, ${cat.color}80)` } }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3, color: cat.color }}>
                <Box sx={{ width: 44, height: 44, borderRadius: 10, background: `${cat.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {cat.icon}
                </Box>
                <Typography variant="h6" sx={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700 }}>{cat.title}</Typography>
              </Box>
              <Grid container spacing={2}>
                {cat.skills.map((skill, si) => (
                  <Grid key={skill.name} size={{ xs: 12, sm: 6, md: 4 }}>
                    <Card
                      ref={(el) => { skillTilesRef.current[ci * 10 + si] = el; }}
                      variant="outlined"
                      sx={{ p: 2.5, textAlign: 'center', borderColor: 'rgba(251,191,36,0.15)', cursor: 'default', opacity: 0, background: 'rgba(20,20,20,0.5)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)', borderRadius: 0, transition: 'all 0.3s ease', position: 'relative', overflow: 'hidden', '&::before': { content: '""', position: 'absolute', inset: 0, background: `linear-gradient(135deg, ${cat.color}08, transparent)`, opacity: 0, transition: 'opacity 0.3s ease', pointerEvents: 'none' }, '&:hover::before': { opacity: 1 } }}
                      onMouseEnter={(e) => handleTileHover(e.currentTarget, true, cat.color)}
                      onMouseLeave={(e) => handleTileHover(e.currentTarget, false, cat.color)}
                    >
                      <Typography variant="h4" sx={{ mb: 1, fontSize: '2.5rem', lineHeight: 1 }}>{skillIcons[skill.name] || '●'}</Typography>
                      <Typography variant="body2" fontWeight={600} sx={{ mb: 1.5, color: '#F8FAFC', fontSize: '0.95rem' }}>{skill.name}</Typography>
                      <SkillBar color={cat.color} level={skill.level} name={skill.name} />
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Card>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
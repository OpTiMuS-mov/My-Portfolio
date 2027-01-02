import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Box, Typography, Container, Card, Grid } from '@mui/material';
import AcademicCapIcon from '@mui/icons-material/School';
import BookIcon from '@mui/icons-material/MenuBook';
import TrophyIcon from '@mui/icons-material/EmojiEvents';
import CodeIcon from '@mui/icons-material/Code';
import SecurityIcon from '@mui/icons-material/Security';
import BugReportIcon from '@mui/icons-material/BugReport';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import PsychologyIcon from '@mui/icons-material/Psychology';
import ChatIcon from '@mui/icons-material/Chat';
import BuildIcon from '@mui/icons-material/Build';
import SchoolIcon from '@mui/icons-material/School';
import CredlyBadge from './CredlyBadge';

gsap.registerPlugin(ScrollTrigger);

const certColors = {
  Cpp: '#00599C', Java: '#ED8B00', Cyber: '#FBBF24', AI: '#2563EB',
  COFPS: '#F59E0B', VAPT: '#DC2626', ICIP: '#8B5CF6', Workshop: '#06B6D4',
};

const certIcons = {
  Cpp: <CodeIcon />, Java: <BuildIcon />, Cyber: <SecurityIcon />, AI: <ChatIcon />,
  COFPS: <CodeIcon />, VAPT: <BugReportIcon />, ICIP: <WorkspacePremiumIcon />, Workshop: <PsychologyIcon />,
};

const certifications = [
  { title: 'COFPS (Certified Offensive & Defensive Python Specialist)', issuer: 'Cyber Security Certification', colorKey: 'COFPS' },
  { title: 'VAPT (Vulnerability Assessment & Penetration Testing)', issuer: 'Cyber Security Certification', colorKey: 'VAPT' },
  { title: 'ICIP (Industry Certified Internship Program)', issuer: 'Professional Certification', colorKey: 'ICIP' },
  { title: 'Splunk Engineer', issuer: "Let's Defend", colorKey: 'Cyber' },
  { title: 'Incident Management', issuer: "Let's Defend", colorKey: 'Cyber' },
  { title: 'MSHTML Analyzer', issuer: "Let's Defend", colorKey: 'Cyber' },
  { title: 'Networking Basics', issuer: 'Cisco Networking Academy (Credly)', colorKey: 'Cyber' },
  { title: 'Introduction to Generative AI', issuer: 'Simplilearn', colorKey: 'AI' },
  { title: 'AI Tools Workshop', issuer: 'AI & Technology Workshop', colorKey: 'Workshop' },
  { title: 'C++ Training', issuer: 'Spoken Tutorial, EduPyramids, SINE, IIT Bombay', colorKey: 'Cpp' },
  { title: 'Java Training', issuer: 'Spoken Tutorial, EduPyramids, SINE, IIT Bombay', colorKey: 'Java' },
];

// HTB Academy badges earned (badge name -> official HTB badge artwork slug).
// Artwork is served from HTB's own academy badge CDN; a graceful fallback is
// rendered if an image fails to load, so no broken image link ever shows.
const htbBadges = [
  { name: 'Academician', slug: 'academician' },
  { name: 'Crawl, Walk, Run', slug: 'crawl-walk-run' },
  { name: 'Lab Builder', slug: 'lab-builder' },
  { name: 'Malware Engineer', slug: 'malware-engineer' },
  { name: 'Intel Hunter', slug: 'intel-hunter' },
  { name: 'Force Watcher', slug: 'force-watcher' },
  { name: 'Livebreaker', slug: 'livebreaker' },
  { name: 'File Slayer', slug: 'file-slayer' },
  { name: 'Core Analyzer', slug: 'core-analyzer' },
  { name: 'Log Tracker', slug: 'log-tracker' },
  { name: 'Hook Breaker', slug: 'hook-breaker' },
  { name: 'Shield Architect', slug: 'shield-architect' },
  { name: 'SIEM Neophyte', slug: 'siem-neophyte' },
  { name: 'SOC Initiate', slug: 'soc-initiate' },
  { name: 'Data Ranger', slug: 'data-ranger' },
  { name: 'VT Scout', slug: 'vt-scout' },
  { name: 'Response Conductor', slug: 'response-conductor' },
  { name: 'Triage Pathfinder', slug: 'triage-pathfinder' },
  { name: 'IM Novice', slug: 'im-novice' },
  { name: 'Corporate Guardian', slug: 'corporate-guardian' },
  { name: 'Alert Seeker', slug: 'alert-seeker' },
];

const HTB_BADGE_URL = (slug) => `https://static.hackthebox.com/academy/badges/${slug}.png`;

function HtbBadge({ name, slug, href }) {
  const [broken, setBroken] = useState(false);
  const imageUrl = HTB_BADGE_URL(slug);
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      sx={{ textDecoration: 'none', display: 'contents' }}
    >
      <Card
        sx={{
          p: 1.5,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 1,
          borderColor: 'rgba(159,239,0,0.25)',
          background: 'rgba(20,20,20,0.6)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderRadius: 0,
          transition: 'all 0.3s ease',
          '&:hover': { borderColor: '#9FEF00', transform: 'translateY(-2px)' },
        }}
      >
        <Box
          sx={{
            width: 64,
            height: 64,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(159,239,0,0.1)',
            border: `1px solid ${broken ? 'rgba(251,191,36,0.25)' : 'rgba(159,239,0,0.25)'}`,
            flexShrink: 0,
          }}
        >
          {!broken && (
            <img
              src={imageUrl}
              alt={name}
              width="64"
              height="64"
              style={{ borderRadius: 0, display: 'block' }}
              onError={() => setBroken(true)}
            />
          )}
          {broken && (
            <Box
              sx={{
                width: 30,
                height: 30,
                borderRadius: 0,
                background: '#9FEF00',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Typography
                variant="caption"
                sx={{ color: '#000', fontWeight: 700, fontSize: '0.65rem', textTransform: 'uppercase' }}
              >
                {name.charAt(0)}
              </Typography>
            </Box>
          )}
        </Box>
        <Typography
          variant="caption"
          sx={{
            fontWeight: 600,
            color: '#F8FAFC',
            fontSize: '0.75rem',
            textAlign: 'center',
            lineHeight: 1.3,
            mt: 0.5,
          }}
        >
          {name}
        </Typography>
      </Card>
    </a>
  );
}

export default function Education() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const eduCardsRef = useRef([]);
  const certHeaderRef = useRef(null);
  const certCardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headerRef.current,
        { opacity: 0, y: 40, clipPath: 'circle(0% at 50% 50%)' },
        { opacity: 1, y: 0, clipPath: 'circle(100% at 50% 50%)', duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: headerRef.current, start: 'top 85%', toggleActions: 'play none none none' } }
      );
      eduCardsRef.current.forEach((card, i) => {
        if (!card) return;
        gsap.fromTo(card,
          { opacity: 0, x: -40, clipPath: 'inset(0 100% 0 0)' },
          { opacity: 1, x: 0, clipPath: 'inset(0 0% 0 0)', duration: 0.7, delay: i * 0.15, ease: 'power3.out',
            scrollTrigger: { trigger: card, start: 'top 82%', toggleActions: 'play none none none' } }
        );
      });
      gsap.fromTo(certHeaderRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out',
          scrollTrigger: { trigger: certHeaderRef.current, start: 'top 85%', toggleActions: 'play none none none' } }
      );
      certCardsRef.current.forEach((card, i) => {
        if (!card) return;
        gsap.fromTo(card,
          { opacity: 0, y: 30, clipPath: 'inset(100% 0 0 0)' },
          { opacity: 1, y: 0, clipPath: 'inset(0% 0 0 0)', duration: 0.5, delay: i * 0.08, ease: 'power3.out',
            scrollTrigger: { trigger: certHeaderRef.current, start: 'top 80%', toggleActions: 'play none none none' } }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleCardHover = (el, enter) => {
    gsap.to(el, { x: enter ? 6 : 0, borderColor: enter ? '#FBBF24' : 'rgba(251,191,36,0.15)', duration: 0.3, ease: 'power2.out' });
  };
  const handleCertHover = (el, enter) => {
    gsap.to(el, { y: enter ? -5 : 0, borderColor: enter ? '#FBBF24' : 'rgba(251,191,36,0.15)', duration: 0.3, ease: 'power2.out' });
  };

  const educationData = [
    { title: 'B.Tech (Bachelor of Technology) in Cybersecurity', school: 'IPS Academy, Institute of Engineering & Science, Indore', period: '2024 – Present', status: 'In Progress', statusColor: '#16a34a', desc: 'Pursuing a degree in Cybersecurity. Actively developing defensive security, SOC investigation, Windows forensics, and network analysis capabilities.', icon: <AcademicCapIcon /> },
    { title: 'Higher Secondary (12th)', school: 'Kendriya Vidyalaya No.2, Indore, MP', period: 'Completed', status: 'Completed', statusColor: '#FBBF24', desc: 'Completed higher secondary education with a focus on Science and Mathematics. Built a strong academic foundation that sparked my interest in technology and problem-solving.', icon: <BookIcon /> },
    { title: 'Secondary (10th)', school: 'Kendriya Vidyalaya No.2, Indore, MP', period: 'Completed', status: 'Completed', statusColor: '#FBBF24', desc: 'Completed secondary education at Kendriya Vidyalaya with a solid foundation in Science, Mathematics, and English.', icon: <SchoolIcon /> },
  ];

  return (
    <Box ref={sectionRef} id="education" sx={{ py: { xs: 6, lg: 10 }, px: 2, background: 'transparent', position: 'relative' }}>
      <Box sx={{ position: 'absolute', inset: 0, zIndex: -1, pointerEvents: 'none' }}>
        <Box sx={{ position: 'absolute', top: '10%', left: '5%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(251,191,36,0.02) 0%, transparent 70%)', filter: 'blur(80px)' }} />
        <Box sx={{ position: 'absolute', bottom: '10%', right: '5%', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,92,246,0.02) 0%, transparent 70%)', filter: 'blur(80px)' }} />
      </Box>
      
      <Container maxWidth="lg">
        <Box ref={headerRef} sx={{ textAlign: 'center', mb: 5, opacity: 0 }}>
          <Typography variant="caption" sx={{ color: '#FBBF24', textTransform: 'uppercase', letterSpacing: 3, fontFamily: "'JetBrains Mono', monospace" }}>Education</Typography>
          <Typography variant="h2" sx={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: { xs: '2rem', md: '3.2rem' }, letterSpacing: '-0.02em', lineHeight: 1.2 }}>
            Academic{' '}
            <Box component="span" sx={{ background: 'linear-gradient(135deg, #FBBF24, #F59E0B)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>journey</Box>
          </Typography>
        </Box>

        <Grid container spacing={3}>
          <Grid size={{ xs: 12, lg: 7 }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {educationData.map((edu, i) => (
                <Card
                  key={edu.title}
                  ref={(el) => (eduCardsRef.current[i] = el)}
                  sx={{ p: 3, borderLeft: `4px solid ${edu.statusColor}`, opacity: 0, cursor: 'default', background: 'rgba(20,20,20,0.7)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', borderRadius: 0, border: '1px solid rgba(251,191,36,0.15)', boxShadow: '0 8px 32px rgba(0,0,0,0.4)', transition: 'all 0.3s ease', position: 'relative', overflow: 'hidden', '&::before': { content: '""', position: 'absolute', inset: 0, background: `linear-gradient(135deg, ${edu.statusColor}08, transparent)`, opacity: 0, transition: 'opacity 0.3s ease', pointerEvents: 'none' }, '&:hover::before': { opacity: 1 } }}
                  onMouseEnter={(e) => handleCardHover(e.currentTarget, true)}
                  onMouseLeave={(e) => handleCardHover(e.currentTarget, false)}
                >
                  <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start', mb: 2 }}>
                    <Box sx={{ width: 52, height: 52, borderRadius: 0, background: 'rgba(251,191,36,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FBBF24', flexShrink: 0 }}>
                      {edu.icon}
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="h6" sx={{ fontSize: '1.1rem', fontFamily: "'Space Grotesk', sans-serif" }}>{edu.title}</Typography>
                      <Typography variant="body2" color="text.secondary">{edu.school}</Typography>
                    </Box>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                    <Typography variant="caption" sx={{ fontFamily: "'JetBrains Mono', monospace", color: '#64748B' }}>{edu.period}</Typography>
                    <Typography variant="caption" sx={{ fontWeight: 600, px: 1.5, py: 0.25, borderRadius: 0, fontSize: '0.7rem', background: `${edu.statusColor}15`, color: edu.statusColor }}>{edu.status}</Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>{edu.desc}</Typography>
                </Card>
              ))}
              <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-start', gap: 2, flexWrap: 'wrap' }}>
                <CredlyBadge badgeId="d7e5178c-7592-46cb-bd12-98a112a702d6" />
                <CredlyBadge badgeId="c0793207-ee30-4aff-8155-f1013db0e120" />
              </Box>

              {/* Hack The Box — profile link, Challenge & Sherlock, and all 21 academy badges */}
              <Box sx={{ mt: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <Box
                    sx={{
                      width: 32,
                      height: 32,
                      borderRadius: 6,
                      background: 'rgba(159,239,0,0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: '1px solid rgba(159,239,0,0.2)',
                    }}
                  >
                    <TrophyIcon sx={{ color: '#9FEF00', fontSize: 20 }} />
                  </Box>
                  <Typography variant="h6" sx={{ color: '#FBBF24', fontFamily: "'Space Grotesk', sans-serif" }}>
                    Hack The Box
                  </Typography>
                </Box>

                <Box sx={{ mb: 2 }}>
                  <a
                    href="https://app.hackthebox.com/profile/019ef411-c496-71f3-8a32-ab1fd8594989"
                    target="_blank"
                    rel="noreferrer"
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 1,
                      color: '#9FEF00',
                      textDecoration: 'none',
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      '&:hover': { color: '#FBBF24' },
                    }}
                  >
                    View HTB Profile
                  </a>
                </Box>

                {/* Challenge & Sherlock achievements — kept separate from academy badges */}
                <Typography variant="caption" sx={{ color: 'text.secondary', mb: 1, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: 1 }}>
                  Challenge & Sherlock
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 3 }}>
                  <a href="https://labs.hackthebox.com/achievement/challenge/3656184/646" target="_blank" rel="noreferrer"><img src="https://htb-mp-prod-public-storage.s3.eu-central-1.amazonaws.com/challenge_categories/e4da3b7fbbce2345d7772b0674a318d5.svg" alt="Flag Command" width="80" height="80" style={{ borderRadius: 0 }} /></a>
                  <a href="https://labs.hackthebox.com/achievement/challenge/3656184/806" target="_blank" rel="noreferrer"><img src="https://htb-mp-prod-public-storage.s3.eu-central-1.amazonaws.com/challenge_categories/c4ca4238a0b923820dcc509a6f75849b.svg" alt="SpookyPass" width="80" height="80" style={{ borderRadius: 0 }} /></a>
                  <a href="https://labs.hackthebox.com/achievement/sherlock/3656184/1971" target="_blank" rel="noreferrer"><img src="https://cdn.services-k8s.prod.aws.htb.systems/content/sherlocks/avatar/a367ab69-dd1c-461a-9c81-2aae76c2bb5b-1796656528.png" alt="FortySeven-2" width="80" height="80" style={{ borderRadius: 0 }} /></a>
                  {/* Logjammer — HTB Sherlock (Blue Team / SOC Investigation) */}
                  <a
                    href="https://github.com/OpTiMuS-mov/SOC-Investigation-Reports/tree/main/Windows-Investigations/Logjammer"
                    target="_blank"
                    rel="noreferrer"
                    sx={{ textDecoration: 'none', display: 'contents' }}
                  >
                    <Card
                      sx={{
                        p: 1.5,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 1,
                        borderColor: 'rgba(159,239,0,0.25)',
                        background: 'rgba(20,20,20,0.6)',
                        backdropFilter: 'blur(12px)',
                        WebkitBackdropFilter: 'blur(12px)',
                        borderRadius: 0,
                        width: 80,
                        flexShrink: 0,
                        transition: 'all 0.3s ease',
                        '&:hover': { borderColor: '#9FEF00', transform: 'translateY(-2px)' },
                      }}
                    >
                      <Box
                        sx={{
                          width: 48,
                          height: 48,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          background: 'rgba(159,239,0,0.1)',
                          border: '1px solid rgba(159,239,0,0.25)',
                          flexShrink: 0,
                        }}
                      >
                        <TrophyIcon sx={{ color: '#9FEF00', fontSize: 24 }} />
                      </Box>
                      <Typography variant="caption" sx={{ fontWeight: 600, color: '#F8FAFC', fontSize: '0.65rem', textAlign: 'center', lineHeight: 1.3, mt: 0.5 }}>
                        Logjammer
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#9FEF00', fontSize: '0.6rem', textAlign: 'center', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                        Sherlock • Completed
                      </Typography>
                    </Card>
                  </a>
                </Box>

                {/* HTB Academy badges — all 21 earned badges */}
                <Typography variant="caption" sx={{ color: 'text.secondary', mb: 1, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: 1 }}>
                  HTB Academy Badges
                </Typography>
                <Grid container spacing={2}>
                  {htbBadges.map((badge) => (
                    <Grid item key={badge.name} xs={6} sm={4} md={3} lg={2}>
                      <HtbBadge name={badge.name} slug={badge.slug} href="https://app.hackthebox.com/profile/019ef411-c496-71f3-8a32-ab1fd8594989" />
                    </Grid>
                  ))}
                </Grid>
              </Box>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, lg: 5 }}>
            <Box ref={certHeaderRef} sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3, color: '#FBBF24', opacity: 0 }}>
              <Box sx={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(251,191,36,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <TrophyIcon sx={{ color: '#FBBF24' }} />
              </Box>
              <Typography variant="h6" sx={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700 }}>Certifications</Typography>
            </Box>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {certifications.map((cert, i) => {
                const color = certColors[cert.colorKey];
                return (
                  <Card
                    key={cert.title}
                    ref={(el) => (certCardsRef.current[i] = el)}
                    variant="outlined"
                    sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 1.5, borderColor: 'rgba(251,191,36,0.15)', cursor: 'default', opacity: 0, background: 'rgba(20,20,20,0.5)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)', borderRadius: 0, transition: 'all 0.3s ease', position: 'relative', overflow: 'hidden', '&::before': { content: '""', position: 'absolute', left: 0, top: 0, bottom: 0, width: 4, background: `linear-gradient(180deg, ${color}, ${color}80)`, opacity: 0, transition: 'opacity 0.3s ease' }, '&:hover::before': { opacity: 1 } }}
                    onMouseEnter={(e) => handleCertHover(e.currentTarget, true)}
                    onMouseLeave={(e) => handleCertHover(e.currentTarget, false)}
                  >
                    <Box sx={{ width: 44, height: 44, borderRadius: 10, background: `${color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: color, flexShrink: 0 }}>
                      {certIcons[cert.colorKey]}
                    </Box>
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography variant="body2" fontWeight={600} sx={{ lineHeight: 1.3, color: '#F8FAFC', fontSize: '0.9rem' }}>{cert.title}</Typography>
                      <Typography variant="caption" color="text.disabled" sx={{ lineHeight: 1.3, fontSize: '0.75rem' }}>{cert.issuer}</Typography>
                    </Box>
                  </Card>
                );
              })}
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

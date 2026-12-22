import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import toast, { Toaster } from 'react-hot-toast';
import { Box, Typography, Container, Card, Grid, Button } from '@mui/material';
import { SiInstagram, SiGithub, SiGmail, SiWhatsapp, SiGooglemaps } from 'react-icons/si';
import { FaLinkedinIn } from 'react-icons/fa';
import SendIcon from '@mui/icons-material/Send';

gsap.registerPlugin(ScrollTrigger);

const WHATSAPP_NUMBER = '917724014443';

const subjects = [
  'Project Collaboration',
  'Freelance Work',
  'Job Opportunity',
  'General Inquiry',
];

const validationSchema = Yup.object({
  name: Yup.string().min(2, 'Name must be at least 2 characters').required('Name is required'),
  email: Yup.string().email('Invalid email address').required('Email is required'),
  subject: Yup.string().required('Please select a subject'),
  message: Yup.string().min(10, 'Message must be at least 10 characters').required('Message is required'),
});

const sendToWhatsApp = (values) => {
  const text = `Hello, I'm reaching out regarding: *${values.subject}*\n\nName: ${values.name}\nEmail: ${values.email}\n\nMessage:\n${values.message}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
};

const contactItems = [
  { icon: <SiGmail size={20} />, label: 'Email', value: 'avinashkotarya@email.com' },
  { icon: <SiGooglemaps size={20} />, label: 'Location', value: 'Indore, Madhya Pradesh, India' },
  { icon: <FaLinkedinIn size={20} />, label: 'LinkedIn', value: 'Connect on LinkedIn', link: 'https://linkedin.com/in/avinash-kotarya-0a37b1331' },
  { icon: <SiGithub size={20} />, label: 'GitHub', value: 'View Projects', link: 'https://github.com/OpTiMuS-mov' },
  { icon: <SiInstagram size={20} />, label: 'Instagram', value: '@avinx.mov', link: 'https://instagram.com/avinx.mov' },
  { icon: <SiWhatsapp size={20} />, label: 'WhatsApp', value: '+91 7724014443', link: `https://wa.me/${WHATSAPP_NUMBER}` },
];

export default function Contact() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const leftColRef = useRef(null);
  const contactCardsRef = useRef([]);
  const formCardRef = useRef(null);
  const formFieldsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headerRef.current,
        { opacity: 0, y: 40, clipPath: 'circle(0% at 50% 50%)' },
        { opacity: 1, y: 0, clipPath: 'circle(100% at 50% 50%)', duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: headerRef.current, start: 'top 85%', toggleActions: 'play none none none' } }
      );
      gsap.fromTo(leftColRef.current,
        { opacity: 0, x: -40, clipPath: 'inset(0 100% 0 0)' },
        { opacity: 1, x: 0, clipPath: 'inset(0 0% 0 0)', duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: leftColRef.current, start: 'top 80%', toggleActions: 'play none none none' } }
      );
      contactCardsRef.current.forEach((card, i) => {
        if (!card) return;
        gsap.fromTo(card,
          { opacity: 0, x: -20, clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)' },
          { opacity: 1, x: 0, clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)', duration: 0.5, delay: i * 0.12, ease: 'power3.out',
            scrollTrigger: { trigger: leftColRef.current, start: 'top 75%', toggleActions: 'play none none none' } }
        );
      });
      gsap.fromTo(formCardRef.current,
        { opacity: 0, y: 50, clipPath: 'inset(100% 0 0 0)' },
        { opacity: 1, y: 0, clipPath: 'inset(0% 0 0 0)', duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: formCardRef.current, start: 'top 80%', toggleActions: 'play none none none' } }
      );
      formFieldsRef.current.forEach((field, i) => {
        if (!field) return;
        gsap.fromTo(field,
          { opacity: 0, x: -20, clipPath: 'inset(0 100% 0 0)' },
          { opacity: 1, x: 0, clipPath: 'inset(0 0% 0 0)', duration: 0.5, delay: 0.3 + i * 0.1, ease: 'power3.out',
            scrollTrigger: { trigger: formCardRef.current, start: 'top 75%', toggleActions: 'play none none none' } }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleContactHover = (el, enter) => {
    gsap.to(el, { x: enter ? 8 : 0, borderColor: enter ? '#FBBF24' : 'rgba(251,191,36,0.15)', duration: 0.3, ease: 'power2.out' });
  };
  const handleBtnHover = (el, enter) => {
    gsap.to(el, { scale: enter ? 1.02 : 1, duration: 0.25, ease: 'power2.out' });
  };

  return (
    <Box ref={sectionRef} id="contact" sx={{ py: { xs: 6, lg: 10 }, px: 2, position: 'relative', background: 'transparent' }}>
      <Box sx={{ position: 'absolute', inset: 0, zIndex: -1, pointerEvents: 'none' }}>
        <Box sx={{ position: 'absolute', top: '10%', left: '5%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(251,191,36,0.03) 0%, transparent 70%)', filter: 'blur(80px)' }} />
        <Box sx={{ position: 'absolute', bottom: '10%', right: '5%', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,92,246,0.03) 0%, transparent 70%)', filter: 'blur(80px)' }} />
        <Box sx={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(251,191,36,0.01) 0%, transparent 70%)', filter: 'blur(100px)' }} />
      </Box>
      
      <Toaster position="top-center" />
      <Container maxWidth="lg">
        <Box ref={headerRef} sx={{ textAlign: 'center', mb: 6, opacity: 0 }}>
          <Typography variant="caption" sx={{ color: '#FBBF24', textTransform: 'uppercase', letterSpacing: 3, fontFamily: "'JetBrains Mono', monospace" }}>Contact</Typography>
          <Typography variant="h2" sx={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: { xs: '2rem', md: '3.2rem' }, letterSpacing: '-0.02em', lineHeight: 1.2 }}>
            Let&apos;s{' '}
            <Box component="span" sx={{ background: 'linear-gradient(135deg, #FBBF24, #F59E0B)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>connect</Box>
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mt: 2, maxWidth: 600, mx: 'auto' }}>
            Have a project in mind or want to collaborate? I&apos;m always open to discussing new opportunities.
          </Typography>
        </Box>

        <Grid container spacing={3}>
          <Grid size={{ xs: 12, lg: 5 }}>
            <Box ref={leftColRef} sx={{ opacity: 0 }}>
              <Typography variant="h6" sx={{ mb: 1, color: '#FBBF24', fontFamily: "'Space Grotesk', sans-serif" }}>Get in touch</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 4, lineHeight: 1.7 }}>
                I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of something exciting.
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                {contactItems.map((item, i) => (
                  <Card
                    key={item.label}
                    ref={(el) => (contactCardsRef.current[i] = el)}
                    variant="outlined"
                    component={item.link ? 'a' : 'div'}
                    href={item.link || undefined}
                    target={item.link ? '_blank' : undefined}
                    rel={item.link ? 'noreferrer' : undefined}
                    sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 2, borderColor: 'rgba(251,191,36,0.15)', cursor: item.link ? 'pointer' : 'default', opacity: 0, textDecoration: 'none', color: 'inherit', background: 'rgba(20,20,20,0.6)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', borderRadius: 0, transition: 'all 0.3s ease', position: 'relative', overflow: 'hidden', '&::before': { content: '""', position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(251,191,36,0.08), transparent)', opacity: 0, transition: 'opacity 0.3s ease', pointerEvents: 'none' }, '&:hover::before': { opacity: 1 } }}
                    onMouseEnter={(e) => handleContactHover(e.currentTarget, true)}
                    onMouseLeave={(e) => handleContactHover(e.currentTarget, false)}
                  >
                    <Box sx={{ width: 48, height: 48, borderRadius: 10, background: 'rgba(251,191,36,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FBBF24', flexShrink: 0 }}>
                      {item.icon}
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="caption" color="text.disabled" sx={{ textTransform: 'uppercase', letterSpacing: 1, display: 'block', fontFamily: "'JetBrains Mono', monospace" }}>{item.label}</Typography>
                      <Typography variant="body2" fontWeight={600} sx={{ color: item.link ? '#FBBF24' : '#F8FAFC' }}>
                        {item.value}
                      </Typography>
                    </Box>
                  </Card>
                ))}
              </Box>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, lg: 7 }}>
            <Card ref={formCardRef} sx={{ p: { xs: 3, lg: 4 }, opacity: 0, borderTop: '3px solid #FBBF24', position: 'relative', overflow: 'visible', background: 'rgba(20,20,20,0.8)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', borderRadius: 0, border: '1px solid rgba(251,191,36,0.15)', boxShadow: '0 16px 48px rgba(0,0,0,0.5)' }}>
              <Box sx={{ position: 'absolute', top: -14, left: 20, opacity: 0.7, animation: 'batWing 2s ease-in-out infinite', transformOrigin: 'center bottom' }}>
                <svg width="28" height="14" viewBox="0 0 100 50" fill="#FBBF24" xmlns="http://www.w3.org/2000/svg" style={{ filter: 'drop-shadow(0 0 6px rgba(251,191,36,0.4))' }}>
                  <path d="M50 0C50 0 47 8 42 12C37 16 32 17 27 16C22 15 18 13 14 12C10 11 7 11 5 12C3 13 2 15 2 15C2 15 3 18 6 21C9 24 12 25 14 24C12 27 9 31 6 35C6 35 10 33 15 30C18 28 21 26 24 25C27 24 30 24 33 25C36 26 39 28 42 31C45 34 48 38 50 42C52 38 55 34 58 31C61 28 64 26 67 25C70 24 73 24 76 25C79 26 82 28 85 30C90 33 94 35 94 35C91 31 88 27 86 24C88 25 91 24 94 21C97 18 98 15 98 15C98 15 97 13 95 12C93 11 90 11 86 12C82 13 78 15 73 16C68 17 63 16 58 12C53 8 50 0 50 0Z"/>
                </svg>
              </Box>
              <Box sx={{ position: 'absolute', top: -10, right: 30, opacity: 0.5, animation: 'batWing 2.5s ease-in-out 0.5s infinite', transformOrigin: 'center bottom', transform: 'scaleX(-1)' }}>
                <svg width="22" height="11" viewBox="0 0 100 50" fill="#FBBF24" xmlns="http://www.w3.org/2000/svg" style={{ filter: 'drop-shadow(0 0 4px rgba(251,191,36,0.3))' }}>
                  <path d="M50 0C50 0 47 8 42 12C37 16 32 17 27 16C22 15 18 13 14 12C10 11 7 11 5 12C3 13 2 15 2 15C2 15 3 18 6 21C9 24 12 25 14 24C12 27 9 31 6 35C6 35 10 33 15 30C18 28 21 26 24 25C27 24 30 24 33 25C36 26 39 28 42 31C45 34 48 38 50 42C52 38 55 34 58 31C61 28 64 26 67 25C70 24 73 24 76 25C79 26 82 28 85 30C90 33 94 35 94 35C91 31 88 27 86 24C88 25 91 24 94 21C97 18 98 15 98 15C98 15 97 13 95 12C93 11 90 11 86 12C82 13 78 15 73 16C68 17 63 16 58 12C53 8 50 0 50 0Z"/>
                </svg>
              </Box>
              <Box sx={{ position: 'absolute', bottom: -10, right: 15, opacity: 0.4, animation: 'batWing 3s ease-in-out 1s infinite', transformOrigin: 'center top', transform: 'scaleY(-1)' }}>
                <svg width="18" height="9" viewBox="0 0 100 50" fill="#FBBF24" xmlns="http://www.w3.org/2000/svg" style={{ filter: 'drop-shadow(0 0 3px rgba(251,191,36,0.3))' }}>
                  <path d="M50 0C50 0 47 8 42 12C37 16 32 17 27 16C22 15 18 13 14 12C10 11 7 11 5 12C3 13 2 15 2 15C2 15 3 18 6 21C9 24 12 25 14 24C12 27 9 31 6 35C6 35 10 33 15 30C18 28 21 26 24 25C27 24 30 24 33 25C36 26 39 28 42 31C45 34 48 38 50 42C52 38 55 34 58 31C61 28 64 26 67 25C70 24 73 24 76 25C79 26 82 28 85 30C90 33 94 35 94 35C91 31 88 27 86 24C88 25 91 24 94 21C97 18 98 15 98 15C98 15 97 13 95 12C93 11 90 11 86 12C82 13 78 15 73 16C68 17 63 16 58 12C53 8 50 0 50 0Z"/>
                </svg>
              </Box>
              <Typography variant="h6" sx={{ mb: 0.5, color: '#FBBF24', fontFamily: "'Space Grotesk', sans-serif" }}>Send a Message</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>Fill out the form below and I&apos;ll get back to you soon.</Typography>
              <Formik
                initialValues={{ name: '', email: '', subject: '', message: '' }}
                validationSchema={validationSchema}
                validateOnBlur
                validateOnChange={false}
                onSubmit={(values, { resetForm }) => {
                  sendToWhatsApp(values);
                  toast.success('Opening WhatsApp with your message!', {
                    duration: 4000,
                    style: { background: 'rgba(20,20,20,0.95)', color: '#F8FAFC', border: '1px solid #FBBF24', backdropFilter: 'blur(16px)' },
                    iconTheme: { primary: '#FBBF24', secondary: '#141414' },
                  });
                  resetForm();
                }}
              >
                {({ isSubmitting, errors, touched, setFieldTouched }) => {
                  const markAllTouched = () => {
                    ['name', 'email', 'subject', 'message'].forEach((f) => setFieldTouched(f, true, false));
                  };
                  return (
                    <Form>
                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                        <Box ref={(el) => (formFieldsRef.current[0] = el)} sx={{ opacity: 0 }}>
                          <Typography variant="body2" fontWeight={600} color="text.secondary" sx={{ mb: 0.75 }}>Name</Typography>
                          <Field
                            name="name" type="text" placeholder="Your name"
                            sx={{
                              width: '100%', padding: '14px 18px', borderRadius: 0,
                              background: 'rgba(10,10,10,0.8)', border: '1px solid #2A2A2A',
                              color: '#F8FAFC', fontSize: '0.95rem', outline: 'none',
                              fontFamily: 'inherit', transition: 'all 0.2s ease',
                              '&:focus': { borderColor: '#FBBF24', boxShadow: '0 0 0 3px rgba(251,191,36,0.2), 0 0 20px rgba(251,191,36,0.1)' },
                              '&::placeholder': { color: '#64748B' },
                            }}
                          />
                          {touched.name && errors.name && (
                            <Typography variant="caption" sx={{ color: '#DC2626', mt: 0.5, display: 'block' }}>{errors.name}</Typography>
                          )}
                        </Box>
                        <Box ref={(el) => (formFieldsRef.current[1] = el)} sx={{ opacity: 0 }}>
                          <Typography variant="body2" fontWeight={600} color="text.secondary" sx={{ mb: 0.75 }}>Email</Typography>
                          <Field
                            name="email" type="email" placeholder="your@email.com"
                            sx={{
                              width: '100%', padding: '14px 18px', borderRadius: 0,
                              background: 'rgba(10,10,10,0.8)', border: '1px solid #2A2A2A',
                              color: '#F8FAFC', fontSize: '0.95rem', outline: 'none',
                              fontFamily: 'inherit', transition: 'all 0.2s ease',
                              '&:focus': { borderColor: '#FBBF24', boxShadow: '0 0 0 3px rgba(251,191,36,0.2), 0 0 20px rgba(251,191,36,0.1)' },
                              '&::placeholder': { color: '#64748B' },
                            }}
                          />
                          {touched.email && errors.email && (
                            <Typography variant="caption" sx={{ color: '#DC2626', mt: 0.5, display: 'block' }}>{errors.email}</Typography>
                          )}
                        </Box>
                        <Box ref={(el) => (formFieldsRef.current[2] = el)} sx={{ opacity: 0 }}>
                          <Typography variant="body2" fontWeight={600} color="text.secondary" sx={{ mb: 0.75 }}>Subject</Typography>
                          <Box sx={{ position: 'relative' }}>
                            <Field
                              as="select"
                              name="subject"
                              sx={{
                                width: '100%', padding: '14px 48px 14px 18px', borderRadius: 0,
                                background: 'rgba(10,10,10,0.8)', border: '1px solid #2A2A2A',
                                color: '#F8FAFC', fontSize: '0.95rem', outline: 'none',
                                fontFamily: 'inherit', cursor: 'pointer', appearance: 'none',
                                transition: 'all 0.2s ease',
                                '&:focus': { borderColor: '#FBBF24', boxShadow: '0 0 0 3px rgba(251,191,36,0.2), 0 0 20px rgba(251,191,36,0.1)' },
                              }}
                            >
                              <option value="" disabled style={{ background: '#0A0A0A', color: '#94A3B8' }}>Select a subject</option>
                              {subjects.map((s) => (
                                <option key={s} value={s} style={{ background: '#0A0A0A', color: '#F8FAFC' }}>{s}</option>
                              ))}
                            </Field>
                            <Box sx={{
                              position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)',
                              pointerEvents: 'none', color: '#64748B', display: 'flex', alignItems: 'center',
                            }}>
                              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                              </svg>
                            </Box>
                          </Box>
                          {touched.subject && errors.subject && (
                            <Typography variant="caption" sx={{ color: '#DC2626', mt: 0.5, display: 'block' }}>{errors.subject}</Typography>
                          )}
                        </Box>
                        <Box ref={(el) => (formFieldsRef.current[3] = el)} sx={{ opacity: 0 }}>
                          <Typography variant="body2" fontWeight={600} color="text.secondary" sx={{ mb: 0.75 }}>Message</Typography>
                          <Field
                            name="message" placeholder="Tell me about your project or idea..." as="textarea" rows={4}
                            sx={{
                              width: '100%', padding: '14px 18px', borderRadius: 0,
                              background: 'rgba(10,10,10,0.8)', border: '1px solid #2A2A2A',
                              color: '#F8FAFC', fontSize: '0.95rem', outline: 'none',
                              fontFamily: 'inherit', resize: 'none', transition: 'all 0.2s ease',
                              '&:focus': { borderColor: '#FBBF24', boxShadow: '0 0 0 3px rgba(251,191,36,0.2), 0 0 20px rgba(251,191,36,0.1)' },
                              '&::placeholder': { color: '#64748B' },
                            }}
                          />
                          {touched.message && errors.message && (
                            <Typography variant="caption" sx={{ color: '#DC2626', mt: 0.5, display: 'block' }}>{errors.message}</Typography>
                          )}
                        </Box>
                        <Box
                          ref={(el) => (formFieldsRef.current[4] = el)}
                          sx={{ opacity: 0 }}
                          onMouseEnter={(e) => handleBtnHover(e.currentTarget, true)}
                          onMouseLeave={(e) => handleBtnHover(e.currentTarget, false)}
                        >
                          <Button
                            type="submit"
                            disabled={isSubmitting}
                            fullWidth
                            endIcon={<SendIcon />}
                            onClick={markAllTouched}
                            sx={{
                              py: 1.5,
                              background: 'linear-gradient(135deg, #FBBF24, #D97706)',
                              color: '#0A0A0A', borderRadius: 0, fontWeight: 700, fontSize: '0.95rem',
                              textTransform: 'uppercase', letterSpacing: 1,
                              boxShadow: '0 4px 20px rgba(251, 191, 36, 0.4)',
                              '&:hover': {
                                background: 'linear-gradient(135deg, #D97706, #B45309)',
                                boxShadow: '0 8px 30px rgba(251,191,36,0.5)',
                                transform: 'translateY(-2px)',
                              },
                              '&:active': { transform: 'translateY(0) scale(0.98)' },
                              '&.Mui-disabled': { opacity: 0.6, color: '#fff' },
                              transition: 'all 0.2s ease',
                            }}
                          >
                            {isSubmitting ? 'Sending...' : 'Send Message'}
                          </Button>
                        </Box>
                      </Box>
                    </Form>
                  );
                }}
              </Formik>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
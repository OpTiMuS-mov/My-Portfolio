import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#FBBF24',
      light: '#FCD34D',
      dark: '#D97706',
      contrastText: '#0A0A0A',
    },
    secondary: {
      main: '#8B5CF6',
      light: '#A78BFA',
      dark: '#7C3AED',
      contrastText: '#F8FAFC',
    },
    error: {
      main: '#DC2626',
      light: '#EF4444',
      dark: '#B91C1C',
    },
    success: {
      main: '#16a34a',
      light: '#22C55E',
      dark: '#15803D',
    },
    warning: {
      main: '#F59E0B',
      light: '#FBBF24',
      dark: '#D97706',
    },
    info: {
      main: '#06B6D4',
      light: '#22D3EE',
      dark: '#0891B2',
    },
    background: {
      default: '#0A0A0A',
      paper: '#141414',
      secondary: '#0D0D0D',
    },
    text: {
      primary: '#F8FAFC',
      secondary: '#94A3B8',
      disabled: '#64748B',
    },
    divider: '#2A2A2A',
    glass: {
      bg: 'rgba(20, 20, 20, 0.7)',
      bgStrong: 'rgba(20, 20, 20, 0.85)',
      border: 'rgba(251, 191, 36, 0.15)',
      borderStrong: 'rgba(251, 191, 36, 0.3)',
      highlight: 'rgba(255, 255, 255, 0.03)',
      highlightHover: 'rgba(255, 255, 255, 0.06)',
      shadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
      shadowHover: '0 16px 48px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(251, 191, 36, 0.2)',
    },
    accent: {
      main: '#FBBF24',
      glow: 'rgba(251, 191, 36, 0.4)',
      glowStrong: 'rgba(251, 191, 36, 0.6)',
    },
  },
  typography: {
    fontFamily: "'Inter', 'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif",
    h1: {
      fontWeight: 800,
      letterSpacing: '-0.02em',
      fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
      lineHeight: 1.1,
    },
    h2: {
      fontWeight: 800,
      letterSpacing: '-0.02em',
      fontSize: 'clamp(1.75rem, 4vw, 3rem)',
      lineHeight: 1.2,
    },
    h3: {
      fontWeight: 700,
      letterSpacing: '-0.01em',
      fontSize: 'clamp(1.25rem, 3vw, 1.75rem)',
      lineHeight: 1.3,
    },
    h4: {
      fontWeight: 700,
      letterSpacing: '0',
      fontSize: 'clamp(1.1rem, 2.5vw, 1.35rem)',
      lineHeight: 1.4,
    },
    h5: {
      fontWeight: 600,
      letterSpacing: '0',
      fontSize: '1.1rem',
      lineHeight: 1.4,
    },
    h6: {
      fontWeight: 600,
      letterSpacing: '0',
      fontSize: '1rem',
      lineHeight: 1.5,
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.7,
      letterSpacing: '0.01em',
    },
    body2: {
      fontSize: '0.9rem',
      lineHeight: 1.6,
      letterSpacing: '0.01em',
    },
    caption: {
      fontSize: '0.75rem',
      lineHeight: 1.5,
      letterSpacing: '0.05em',
      textTransform: 'uppercase',
    },
    button: {
      fontWeight: 600,
      letterSpacing: '0.05em',
      textTransform: 'none',
    },
    fontFamilyMono: "'JetBrains Mono', 'Fira Code', monospace",
    fontFamilyDisplay: "'Space Grotesk', 'Inter', sans-serif",
  },
  shape: {
    borderRadius: 12,
  },
  shadows: [
    'none',
    '0 2px 8px rgba(0, 0, 0, 0.3)',
    '0 4px 16px rgba(0, 0, 0, 0.35)',
    '0 8px 24px rgba(0, 0, 0, 0.4)',
    '0 12px 32px rgba(0, 0, 0, 0.45)',
    '0 16px 40px rgba(0, 0, 0, 0.5)',
    '0 20px 48px rgba(0, 0, 0, 0.5)',
    '0 24px 56px rgba(0, 0, 0, 0.5)',
    '0 32px 64px rgba(0, 0, 0, 0.5)',
    '0 40px 80px rgba(0, 0, 0, 0.5)',
    '0 48px 96px rgba(0, 0, 0, 0.5)',
    '0 56px 112px rgba(0, 0, 0, 0.5)',
    '0 64px 128px rgba(0, 0, 0, 0.5)',
    '0 72px 144px rgba(0, 0, 0, 0.5)',
    '0 80px 160px rgba(0, 0, 0, 0.5)',
    '0 88px 176px rgba(0, 0, 0, 0.5)',
    '0 96px 192px rgba(0, 0, 0, 0.5)',
    '0 104px 208px rgba(0, 0, 0, 0.5)',
    '0 112px 224px rgba(0, 0, 0, 0.5)',
    '0 120px 240px rgba(0, 0, 0, 0.5)',
    '0 128px 256px rgba(0, 0, 0, 0.5)',
    '0 136px 272px rgba(0, 0, 0, 0.5)',
    '0 144px 288px rgba(0, 0, 0, 0.5)',
    '0 152px 304px rgba(0, 0, 0, 0.5)',
    '0 160px 320px rgba(0, 0, 0, 0.5)',
  ],
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        '*': {
          scrollbarWidth: 'thin',
          scrollbarColor: '#FBBF24 #0A0A0A',
        },
        '*::-webkit-scrollbar': {
          width: 6,
          height: 6,
        },
        '*::-webkit-scrollbar-track': {
          background: '#0A0A0A',
        },
        '*::-webkit-scrollbar-thumb': {
          background: 'linear-gradient(180deg, #FBBF24, #D97706)',
          borderRadius: 3,
        },
        '*::-webkit-scrollbar-thumb:hover': {
          background: 'linear-gradient(180deg, #FCD34D, #FBBF24)',
        },
        '*::-webkit-scrollbar-corner': {
          background: '#0A0A0A',
        },
        html: {
          scrollBehavior: 'smooth',
        },
        body: {
          background: '#0A0A0A',
          color: '#F8FAFC',
        },
        '::selection': {
          background: '#FBBF24',
          color: '#0A0A0A',
        },
        '@keyframes float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        '@keyframes pulse-glow': {
          '0%, 100%': { opacity: 0.3, filter: 'blur(60px)' },
          '50%': { opacity: 0.6, filter: 'blur(80px)' },
        },
        '@keyframes rotate-slow': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        '@keyframes shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
    MuiContainer: {
      styleOverrides: {
        root: {
          maxWidth: '1280px',
          '@media (min-width: 1920px)': {
            maxWidth: '1440px',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          background: 'rgba(20, 20, 20, 0.7)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid rgba(251, 191, 36, 0.15)',
          borderRadius: 16,
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
          transition: 'all 250ms ease',
          '&:hover': {
            background: 'rgba(20, 20, 20, 0.85)',
            borderColor: 'rgba(251, 191, 36, 0.3)',
            boxShadow: '0 16px 48px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(251, 191, 36, 0.2)',
            transform: 'translateY(-4px)',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
        elevation1: {
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.4)',
        },
        elevation3: {
          boxShadow: '0 12px 40px rgba(0, 0, 0, 0.5)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontWeight: 700,
          fontSize: '0.875rem',
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
          padding: '14px 28px',
          transition: 'all 200ms ease',
        },
        contained: {
          boxShadow: '0 4px 20px rgba(251, 191, 36, 0.3)',
          '&:hover': {
            boxShadow: '0 8px 30px rgba(251, 191, 36, 0.5)',
            transform: 'translateY(-2px)',
          },
          '&:active': {
            transform: 'translateY(0) scale(0.98)',
          },
        },
        outlined: {
          borderWidth: 1,
          borderColor: 'rgba(251, 191, 36, 0.3)',
          '&:hover': {
            borderWidth: 1,
            borderColor: '#FBBF24',
            background: 'rgba(251, 191, 36, 0.1)',
          },
        },
        text: {
          '&:hover': {
            background: 'rgba(251, 191, 36, 0.1)',
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
            background: 'rgba(10, 10, 10, 0.8)',
            '& fieldset': {
              borderColor: '#2A2A2A',
            },
            '&:hover fieldset': {
              borderColor: 'rgba(251, 191, 36, 0.5)',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#FBBF24',
              boxShadow: '0 0 0 3px rgba(251, 191, 36, 0.2)',
            },
          },
          '& .MuiInputLabel-root': {
            color: '#94A3B8',
            '&.Mui-focused': {
              color: '#FBBF24',
            },
          },
          '& .MuiInputBase-input': {
            color: '#F8FAFC',
            '&::placeholder': {
              color: '#64748B',
              opacity: 1,
            },
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontWeight: 500,
          fontSize: '0.75rem',
          fontFamily: "'JetBrains Mono', monospace",
        },
        outlined: {
          borderColor: 'rgba(251, 191, 36, 0.2)',
          '&:hover': {
            background: 'rgba(251, 191, 36, 0.08)',
          },
        },
      },
    },
    MuiLink: {
      styleOverrides: {
        root: {
          color: '#FBBF24',
          fontWeight: 500,
          transition: 'all 150ms ease',
          '&:hover': {
            color: '#FCD34D',
          },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          transition: 'all 200ms ease',
          '&:hover': {
            background: 'rgba(251, 191, 36, 0.1)',
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          background: '#0A0A0A',
          borderRight: '1px solid #2A2A2A',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
        },
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: {
          borderRadius: 4,
          backgroundColor: '#1E1E1E',
          height: 6,
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        indicator: {
          height: 3,
          borderRadius: 3,
          background: 'linear-gradient(90deg, #FBBF24, #F59E0B)',
          boxShadow: '0 0 10px rgba(251, 191, 36, 0.5)',
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          fontWeight: 600,
          fontSize: '0.875rem',
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
          color: '#94A3B8',
          minHeight: 48,
          '&.Mui-selected': {
            color: '#FBBF24',
          },
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          background: 'rgba(20, 20, 20, 0.95)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid rgba(251, 191, 36, 0.2)',
          borderRadius: 8,
          fontSize: '0.75rem',
          fontWeight: 500,
          padding: '8px 12px',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5)',
        },
        arrow: {
          color: 'rgba(20, 20, 20, 0.95)',
        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          background: 'rgba(20, 20, 20, 0.95)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid rgba(251, 191, 36, 0.2)',
          borderRadius: 12,
          boxShadow: '0 16px 48px rgba(0, 0, 0, 0.5)',
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          margin: '4px 8px',
          '&:hover': {
            background: 'rgba(251, 191, 36, 0.1)',
          },
          '&.Mui-selected': {
            background: 'rgba(251, 191, 36, 0.15)',
            '&:hover': {
              background: 'rgba(251, 191, 36, 0.2)',
            },
          },
        },
      },
    },
  },
  transitions: {
    duration: {
      shortest: 150,
      shorter: 200,
      short: 250,
      standard: 300,
      complex: 375,
      enteringScreen: 225,
      leavingScreen: 195,
    },
    easing: {
      easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
      easeOut: 'cubic-bezier(0.0, 0, 0.2, 1)',
      easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
      sharp: 'cubic-bezier(0.4, 0, 0.6, 1)',
    },
  },
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
      xxl: 1920,
    },
  },
});

export default theme;
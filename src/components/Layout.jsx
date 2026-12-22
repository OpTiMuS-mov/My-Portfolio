import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './Navbar';
import ScrollToTop from './ScrollToTop';
import BatAnimations from './BatAnimations';
import BackgroundEffects from './BackgroundEffects';
import CustomCursor from './CustomCursor';
import Footer from './Footer';

gsap.registerPlugin(ScrollTrigger);

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [pathname]);

  return (
    <>
      <BackgroundEffects 
        showGrid={true}
        showBlobs={true}
        showParticles={true}
        showCircuit={false}
        showMouseGlow={true}
        gridIntensity={1}
        blobCount={3}
        particleCount={25}
      />
      <CustomCursor />
      <ScrollToTop />
      <BatAnimations />
      <Navbar />
      <main style={{ position: 'relative', zIndex: 10 }}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
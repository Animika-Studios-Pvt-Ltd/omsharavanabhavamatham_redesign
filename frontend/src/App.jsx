import React, { useEffect, useState } from 'react';
import HeroSection from './components/HeroSection';
import BabajiSection from './components/BabajiSection';
import ServicesSection from './components/ServicesSection';
import NewsCalendarSection from './components/NewsCalendarSection';
import SocialImpactSection from './components/SocialImpactSection';
import MediaSection from './components/MediaSection';
import HowToGetHereSection from './components/HowToGetHereSection';
import Footer from './components/Footer';
import OmSharvanabhavaMathamPage from './pages/OmSharvanabhavaMathamPage';
import BabajiBirthPage from './pages/BabajiBirthPage';
import SriMahaGanapathiTemplePage from './pages/SriMahaGanapathiTemplePage';
import FadeContent from './components/FadeContent';
import './App.css';

const fadeProps = {
  effect: 'mist',
  duration: 2.8,
  ease: 'power2.out',
  threshold: 0.1,
  once: true,
};

export default function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname);

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  if (pathname === '/om-sharvanababa-matham') {
    return <OmSharvanabhavaMathamPage />;
  }

  if (pathname === '/babajis-birth') {
    return <BabajiBirthPage />;
  }

  if (pathname === '/sri-maha-ganapathi-temple') {
    return <SriMahaGanapathiTemplePage />;
  }

  return (
    <div className="app-container">
      <main>
        <HeroSection />
        <BabajiSection />
        <FadeContent {...fadeProps} delay={0.05}>
          <ServicesSection />
        </FadeContent>
        <FadeContent {...fadeProps}>
          <NewsCalendarSection />
        </FadeContent>
        <FadeContent {...fadeProps}>
          <SocialImpactSection />
        </FadeContent>
        <FadeContent {...fadeProps}>
          <MediaSection />
        </FadeContent>
        <FadeContent {...fadeProps}>
          <HowToGetHereSection />
        </FadeContent>
      </main>
      <FadeContent {...fadeProps}>
        <Footer />
      </FadeContent>
    </div>
  );
}

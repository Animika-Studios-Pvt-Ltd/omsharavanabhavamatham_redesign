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
import TemplePage from './pages/TemplePage';
import SriSiddarsPage from './pages/SriSiddarsPage';
import PoojaPage from './pages/PoojaPage';
import SocialImpactPage from './pages/SocialImpactPage';
import SocialImpactDetailPage from './pages/SocialImpactDetailPage';
import { SOCIAL_IMPACT_PAGES } from './data/socialImpactData';
import { TEMPLES_LIST } from './data/templesData';
import { BABAJI_PAGES } from './data/babajiData';
import { MATHAM_PAGES } from './data/mathamData';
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

  if (MATHAM_PAGES.some((page) => page.slug === pathname)) {
    return <OmSharvanabhavaMathamPage slug={pathname} />;
  }

  if (BABAJI_PAGES.some((page) => page.slug === pathname)) {
    return <BabajiBirthPage slug={pathname} />;
  }

  /* All Temples menu pages share one responsive TemplePage template */
  if (pathname === '/sri-siddars') {
    return <SriSiddarsPage />;
  }

  if (TEMPLES_LIST.some((temple) => temple.slug === pathname)) {
    return <TemplePage slug={pathname} />;
  }

  if (pathname === '/pooja') {
    return <PoojaPage />;
  }

  if (pathname === '/social-impact') {
    return <SocialImpactPage />;
  }

  if (SOCIAL_IMPACT_PAGES.some((page) => page.slug === pathname)) {
    return <SocialImpactDetailPage slug={pathname} />;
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

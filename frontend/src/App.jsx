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
import './App.css';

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

  return (
    <div className="app-container">
      <main>
        {/* Section 1: Floating Navbar & Temple Hero */}
        <HeroSection />
        {/* Section 2: Sri Sharavana Baba */}
        <BabajiSection />
        {/* Section 3: Book a Pooja, Donate, Devotee Experiences */}
        <ServicesSection />
        {/* Section 4: News & Events + Calendar */}
        <NewsCalendarSection />
        {/* Section 5: Social Impact */}
        <SocialImpactSection />
        {/* Section 6: Babaji's Videos & Divine Voice */}
        <MediaSection />
        {/* Section 7: How To Get Here */}
        <HowToGetHereSection />
      </main>
      <Footer />
    </div>
  );
}

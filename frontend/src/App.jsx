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
import DevoteeExperiencePage from './pages/DevoteeExperiencePage';
import TemplePage from './pages/TemplePage';
import SriSiddarsPage from './pages/SriSiddarsPage';
import PoojaPage from './pages/PoojaPage';
import SocialImpactPage from './pages/SocialImpactPage';
import SocialImpactDetailPage from './pages/SocialImpactDetailPage';
import ContactUsPage from './pages/ContactUsPage';
import AshramsCentresPage from './pages/AshramsCentresPage';
import YouthWingPage from './pages/YouthWingPage';
import BecomeVolunteerPage from './pages/BecomeVolunteerPage';
import SitemapPage from './pages/SitemapPage';
import InfoPage from './pages/InfoPage';
import { LEGAL_PAGES } from './data/legalPagesData';
import { SOCIAL_IMPACT_PAGES } from './data/socialImpactData';
import { TEMPLES_LIST } from './data/templesData';
import { BABAJI_PAGES } from './data/babajiData';
import {
  MATHAM_PAGES,
  MATHAM_FACILITIES_SLUGS,
  FACILITIES_CANONICAL,
} from './data/mathamData';
import './App.css';

export default function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname);

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  /* Matham overview + History / Founder / Vision share one merged page;
     Guest Houses / Kitchen / Admin / Cloak / Parking share Facilities */
  if (
    pathname === FACILITIES_CANONICAL ||
    MATHAM_FACILITIES_SLUGS.includes(pathname) ||
    MATHAM_PAGES.some((page) => page.slug === pathname)
  ) {
    return <OmSharvanabhavaMathamPage slug={pathname} />;
  }

  if (pathname === '/devotees-experience') {
    return <DevoteeExperiencePage />;
  }

  /* Birth + Education + Growing Years + Mission share one merged page */
  const babajiLifePaths = [
    '/babajis-birth',
    '/education',
    '/growing-years',
    '/babaji-mission',
  ];
  if (babajiLifePaths.includes(pathname)) {
    return <BabajiBirthPage />;
  }

  if (BABAJI_PAGES.some((page) => page.slug === pathname)) {
    return <BabajiBirthPage />;
  }

  if (pathname === '/sri-siddars') {
    return <SriSiddarsPage />;
  }

  /* All Temples menu pages share one responsive TemplePage template */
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

  if (pathname === '/contact-us') {
    return <ContactUsPage />;
  }

  if (pathname === '/ashrams-and-centres') {
    return <AshramsCentresPage />;
  }

  if (pathname === '/sitemap') {
    return <SitemapPage />;
  }

  if (LEGAL_PAGES.some((page) => page.slug === pathname)) {
    return <InfoPage slug={pathname} />;
  }

  if (pathname === '/youth-wing') {
    return <YouthWingPage />;
  }

  if (pathname === '/become-a-volunteer') {
    return <BecomeVolunteerPage />;
  }

  return (
    <div className="app-container">
      <main>
        <HeroSection />
        <BabajiSection />
        <ServicesSection />
        <NewsCalendarSection />
        <SocialImpactSection />
        <MediaSection />
        <HowToGetHereSection />
      </main>
      <Footer />
    </div>
  );
}

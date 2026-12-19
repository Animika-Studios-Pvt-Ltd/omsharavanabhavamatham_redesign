import React from 'react';
import HeroSection from '../components/HeroSection';
import Footer from '../components/Footer';
import ActionCardsSection from '../components/ActionCardsSection';
import ScrollReveal from '../components/ScrollReveal';
import { LEGAL_PAGES } from '../data/legalPagesData';
import './OmSharvanabhavaMathamPage.css';

export default function InfoPage({ slug }) {
  const page = LEGAL_PAGES.find((item) => item.slug === slug) || LEGAL_PAGES[0];

  return (
    <div className="app-container">
      <main>
        <HeroSection
          bannerSrc="/images/inner-page-banner-1.webp?v=2"
          bannerAlt={page.title}
          useCurveMask
        />

        <div className="container matham-page-content">
          <nav className="matham-breadcrumb" aria-label="Breadcrumb">
            <a href="/" className="matham-breadcrumb-link">
              Home
            </a>
            <span className="matham-breadcrumb-sep">&gt;</span>
            <span className="matham-breadcrumb-current">{page.title}</span>
          </nav>

          <ScrollReveal
            as="section"
            className="matham-intro-section"
            threshold={0.18}
          >
            <div
              className="matham-heading-wrap reveal-item"
              style={{ '--reveal-delay': '0ms' }}
            >
              <img
                src="/images/motif-1.webp"
                alt=""
                aria-hidden="true"
                className="matham-heading-motif"
              />
              <h1 className="matham-page-title font-serif-heading">{page.heading}</h1>
            </div>

            <div
              className="matham-intro-text reveal-item"
              style={{ '--reveal-delay': '180ms' }}
            >
              {page.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>
          </ScrollReveal>

          <ActionCardsSection />
        </div>
      </main>

      <Footer />
    </div>
  );
}

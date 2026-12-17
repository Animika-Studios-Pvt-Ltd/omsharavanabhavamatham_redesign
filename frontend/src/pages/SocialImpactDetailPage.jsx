import React from 'react';
import HeroSection from '../components/HeroSection';
import Footer from '../components/Footer';
import { SOCIAL_IMPACT_PAGES } from '../data/socialImpactData';
import './OmSharvanabhavaMathamPage.css';

export default function SocialImpactDetailPage({ slug }) {
  const page =
    SOCIAL_IMPACT_PAGES.find((item) => item.slug === slug) || SOCIAL_IMPACT_PAGES[0];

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
            <a href="/social-impact" className="matham-breadcrumb-link">
              Social Impact
            </a>
            <span className="matham-breadcrumb-sep">&gt;</span>
            <span className="matham-breadcrumb-current">{page.title}</span>
          </nav>

          <section className="matham-intro-section">
            <div className="matham-heading-wrap">
              <img
                src="/images/motif-1.webp"
                alt=""
                aria-hidden="true"
                className="matham-heading-motif"
              />
              <h1 className="matham-page-title font-serif-heading">{page.heading}</h1>
            </div>

            <div className="row">
              <div className="col-12 col-md-6">
                <div className="matham-intro-image-wrap">
                  <img src={page.image} alt={page.title} className="matham-intro-image" />
                </div>
              </div>
              <div className="col-12 col-md-6">
                <div className="matham-intro-text">
                  {page.paragraphs.slice(0, 2).map((text, idx) => (
                    <p key={idx}>{text}</p>
                  ))}
                </div>
              </div>
            </div>

            {page.paragraphs.length > 2 && (
              <div className="matham-intro-text">
                {page.paragraphs.slice(2).map((text, idx) => (
                  <p key={idx}>{text}</p>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

import React from 'react';
import HeroSection from '../components/HeroSection';
import Footer from '../components/Footer';
import ActionCardsSection from '../components/ActionCardsSection';
import { TEMPLES_LIST } from '../data/templesData';
import './OmSharvanabhavaMathamPage.css';

export default function TemplePage({ slug }) {
  const index = TEMPLES_LIST.findIndex((t) => t.slug === slug);
  const currentIndex = index >= 0 ? index : 0;
  const temple = TEMPLES_LIST[currentIndex];
  const nextTemples = [
    TEMPLES_LIST[(currentIndex + 1) % TEMPLES_LIST.length],
    TEMPLES_LIST[(currentIndex + 2) % TEMPLES_LIST.length],
  ];

  return (
    <div className="app-container">
      <main>
        <HeroSection
          bannerSrc="/images/inner-page-banner-1.webp?v=3"
          bannerAlt={temple.title}
          useCurveMask
        />

        <div className="container matham-page-content">
          <nav className="matham-breadcrumb" aria-label="Breadcrumb">
            <a href="/" className="matham-breadcrumb-link">
              Home
            </a>
            <span className="matham-breadcrumb-sep">&gt;</span>
            <span className="matham-breadcrumb-mid">Temples</span>
            <span className="matham-breadcrumb-sep matham-breadcrumb-mid">&gt;</span>
            <span className="matham-breadcrumb-current">{temple.title}</span>
          </nav>

          <section className="matham-intro-section">
            <div className="matham-heading-wrap">
              <img
                src="/images/motif-1.webp"
                alt=""
                aria-hidden="true"
                className="matham-heading-motif"
              />
              <h1 className="matham-page-title">{temple.title.toUpperCase()}</h1>
              {temple.subtitle ? (
                <p className="matham-intro-text matham-intro-subtitle">{temple.subtitle}</p>
              ) : null}
              <a href="/pooja" className="matham-mantapam-btn">
                <span className="matham-mantapam-btn-fill" aria-hidden="true" />
                <span className="matham-mantapam-btn-label">Book a pooja online</span>
              </a>
            </div>

            <div className="matham-intro-flow">
              <div className="matham-intro-image-wrap">
                <img
                  src={temple.image}
                  alt={temple.title}
                  className="matham-intro-image"
                />
              </div>
              <div className="matham-intro-text">
                {temple.paragraphs.map((text, idx) => (
                  <p key={idx}>{text}</p>
                ))}
                {temple.closingParagraphs?.map((text, idx) => (
                  <p key={`closing-${idx}`}>{text}</p>
                ))}
              </div>
            </div>
          </section>

          <ActionCardsSection />

          <section className="matham-mantapam-section" aria-label="Related Temples">
            <div className="row">
              {nextTemples.map((item) => (
                <div key={item.slug} className="col-12 col-xl-6">
                  <article className="matham-mantapam-card">
                    <h2 className="matham-mantapam-title">{item.title}</h2>
                    <div className="matham-mantapam-img-wrap">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="matham-mantapam-img"
                      />
                    </div>
                    <p className="matham-mantapam-desc">{item.cardExcerpt}</p>
                    <a href={item.slug} className="matham-mantapam-btn">
                      <span className="matham-mantapam-btn-fill" aria-hidden="true" />
                      <span className="matham-mantapam-btn-label">Read More</span>
                    </a>
                  </article>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

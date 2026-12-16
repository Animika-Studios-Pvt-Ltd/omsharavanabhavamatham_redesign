import React from 'react';
import HeroSection from '../components/HeroSection';
import Footer from '../components/Footer';
import { TEMPLES_LIST } from '../data/templesData';
import './OmSharvanabhavaMathamPage.css';

const ACTION_CARDS = [
  {
    title: 'Book a Pooja',
    image: '/images/Book a Pooja.webp',
    href: '#',
  },
  {
    title: 'Donate for a Cause',
    image: '/images/Donate for a Cause.webp',
    href: '#',
  },
  {
    title: 'Become a Volunteer',
    image: '/images/Become a Volunteer.webp',
    href: '#',
  },
  {
    title: 'Youth Wing',
    image: '/images/Youth Wing.webp',
    href: '#',
  },
];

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
        {/* Section 1: Floating Navbar & Inner Page Banner */}
        <HeroSection
          bannerSrc="/images/inner-page-banner.webp?v=2"
          bannerAlt={temple.title}
        />

        <div className="matham-page-content">
          {/* Breadcrumb */}
          <nav className="matham-breadcrumb" aria-label="Breadcrumb">
            <a href="/" className="matham-breadcrumb-link">
              Home
            </a>
            <span className="matham-breadcrumb-sep">&gt;</span>
            <span>Temples</span>
            <span className="matham-breadcrumb-sep">&gt;</span>
            <span className="matham-breadcrumb-current">{temple.title}</span>
          </nav>

          {/* Main Intro Section */}
          <section className="matham-intro-section">
            <div className="matham-heading-wrap">
              <img
                src="/images/motif-1.webp"
                alt=""
                aria-hidden="true"
                className="matham-heading-motif"
              />
              <h1 className="matham-page-title font-serif-heading">
                {temple.title.toUpperCase()}
              </h1>
              <p className="matham-intro-text">{temple.subtitle}</p>
              <a href="#" className="matham-mantapam-btn">
                Book a pooja online
              </a>
            </div>

            <div className="row">
              <div className="col-12 col-md-6">
                <div className="matham-intro-image-wrap">
                  <img
                    src={temple.image}
                    alt={temple.title}
                    className="matham-intro-image"
                  />
                </div>
              </div>
              <div className="col-12 col-md-6">
                <div className="matham-intro-text">
                  {temple.paragraphs.map((text, idx) => (
                    <p key={idx}>{text}</p>
                  ))}
                </div>
              </div>
            </div>

            {temple.closingParagraphs.length > 0 && (
              <div className="matham-intro-text">
                {temple.closingParagraphs.map((text, idx) => (
                  <p key={idx}>{text}</p>
                ))}
              </div>
            )}
          </section>

          {/* 4-Card Teal Action Banner */}
          <section className="matham-actions-section" aria-label="Quick Actions">
            <div className="matham-actions-box">
              <div className="row">
                {ACTION_CARDS.map((card) => (
                  <div key={card.title} className="col-12 col-sm-6 col-md-3">
                    <div className="matham-action-item">
                      <div className="matham-action-teardrop">
                        <img src={card.image} alt={card.title} className="matham-action-img" />
                      </div>
                      <h2 className="matham-action-title">{card.title}</h2>
                      <a href={card.href} className="matham-action-btn">
                        Read More
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Chanting & Download Banner Row */}
          <section className="matham-media-section" aria-label="Chanting and Downloads">
            <div className="row">
              <div className="col-12 col-md-8">
                <a href="#" className="matham-media-card">
                  <img
                    src="/images/Sri Babaji chanting  Sri Subrahmanya  Ashtothara.webp"
                    alt="Sri Babaji Chanting Sri Subrahmanya Ashtothara"
                    className="matham-media-img"
                  />
                </a>
              </div>
              <div className="col-12 col-md-4">
                <a href="#" className="matham-media-card">
                  <img
                    src="/images/download Sri Sharavana Baba Ashtothram.webp"
                    alt="Download Sri Sharavana Baba Ashtothram"
                    className="matham-media-img"
                  />
                </a>
              </div>
            </div>
          </section>

          {/* Next Two Temples 2-Column Section */}
          <section className="matham-mantapam-section" aria-label="Related Temples">
            <div className="row">
              {nextTemples.map((item) => (
                <div key={item.slug} className="col-12 col-md-6">
                  <article className="matham-mantapam-card">
                    <h2 className="matham-mantapam-title font-serif-heading">{item.title}</h2>
                    <div className="matham-mantapam-img-wrap">
                      <img src={item.image} alt={item.title} className="matham-mantapam-img" />
                    </div>
                    <p className="matham-mantapam-desc">{item.cardExcerpt}</p>
                    <a href={item.slug} className="matham-mantapam-btn">
                      Read More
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

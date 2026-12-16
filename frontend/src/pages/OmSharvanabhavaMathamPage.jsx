import React from 'react';
import HeroSection from '../components/HeroSection';
import Footer from '../components/Footer';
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
    image: '/images/Social Impact.webp',
    href: '#',
  },
  {
    title: 'Youth Wing',
    image: '/images/p1.webp',
    href: '#',
  },
];

const MANTAPAM_CARDS = [
  {
    title: 'Sri Saraswathi Mantapam',
    image: '/images/sri-saraswathi-mantapam.webp',
    description:
      'Sri Saraswathi Mantapam is located on the ground floor, exactly opposite to the temple entrance in the ashram at ...',
    href: '#',
  },
  {
    title: 'Sri Lakshmi Mantapam',
    image: '/images/sri-lakshmi-mantapam.webp',
    description:
      'A beautiful temple of Sri Lakshmi Mantapam has been built at Palakkad adopting designs from traditional temple ...',
    href: '#',
  },
];

export default function OmSharvanabhavaMathamPage() {
  return (
    <div className="app-container">
      <main>
        {/* Section 1: Floating Navbar & Temple Hero (same banner length as Home) */}
        <HeroSection
          bannerSrc="/images/inner-page-banner.webp?v=2"
          bannerAlt="Om Sharavanabhava Matham"
        />

        <div className="matham-page-content">
          {/* Breadcrumb */}
          <nav className="matham-breadcrumb" aria-label="Breadcrumb">
            <a href="/" className="matham-breadcrumb-link">
              Home
            </a>
            <span className="matham-breadcrumb-sep">&gt;</span>
            <span>Matham</span>
            <span className="matham-breadcrumb-sep">&gt;</span>
            <span className="matham-breadcrumb-current">Om Sharavanabhava Matham</span>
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
              <h1 className="matham-page-title font-serif-heading">OM SHARAVANABHAVA MATHAM</h1>
            </div>

            <div className="row">
              <div className="col-12 col-md-6">
                <div className="matham-intro-image-wrap">
                  <img
                    src="/images/matham-page1.webp"
                    alt="Om Sharavanabhava Matham Temple"
                    className="matham-intro-image"
                  />
                </div>
              </div>
              <div className="col-12 col-md-6">
                <div className="matham-intro-text">
                  <p>
                    Sadhguru Sri Sharavana Baba established Om Sharavanabhava Matham, a charitable
                    organization to augur peace, harmony and welfare to the under-privileged sections
                    of the society. Through the organization, many individuals and families have
                    improved their living conditions.
                  </p>
                  <p>
                    The institution constantly engages in charitable activities like donation of food
                    and clothing to the needy, distribution of educational materials in the rural
                    schools, healthcare programs for the rural folks, distribution of sewing machines
                    for women, crutches and artificial limbs for the handicapped, spectacles for
                    senior citizens and learning aids for the blind, orphanages and old-age homes.
                  </p>
                </div>
              </div>
            </div>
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

          {/* Mantapam 2-Column Section */}
          <section className="matham-mantapam-section" aria-label="Mantapams">
            <div className="row">
              {MANTAPAM_CARDS.map((item) => (
                <div key={item.title} className="col-12 col-md-6">
                  <article className="matham-mantapam-card">
                    <h2 className="matham-mantapam-title font-serif-heading">{item.title}</h2>
                    <div className="matham-mantapam-img-wrap">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="matham-mantapam-img"
                      />
                    </div>
                    <p className="matham-mantapam-desc">{item.description}</p>
                    <a href={item.href} className="matham-mantapam-btn">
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

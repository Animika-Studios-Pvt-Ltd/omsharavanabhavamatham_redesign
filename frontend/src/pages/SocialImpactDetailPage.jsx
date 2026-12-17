import React from 'react';
import HeroSection from '../components/HeroSection';
import Footer from '../components/Footer';
import { SOCIAL_IMPACT_PAGES } from '../data/socialImpactData';
import './OmSharvanabhavaMathamPage.css';

const ACTION_CARDS = [
  {
    title: 'Book a Pooja',
    image: '/images/Book a Pooja.webp',
    href: '/pooja',
  },
  {
    title: 'Donate for a Cause',
    image: '/images/Donate for a Cause.webp',
    href: '/social-impact',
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

export default function SocialImpactDetailPage({ slug }) {
  const index = SOCIAL_IMPACT_PAGES.findIndex((item) => item.slug === slug);
  const currentIndex = index >= 0 ? index : 0;
  const page = SOCIAL_IMPACT_PAGES[currentIndex];
  const nextPages = [
    SOCIAL_IMPACT_PAGES[(currentIndex + 1) % SOCIAL_IMPACT_PAGES.length],
    SOCIAL_IMPACT_PAGES[(currentIndex + 2) % SOCIAL_IMPACT_PAGES.length],
  ];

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
              <h1 className="matham-page-title">{page.heading}</h1>
              <a href="/social-impact" className="matham-mantapam-btn">
                Donate online
              </a>
            </div>

            <div className="matham-intro-flow">
              <div className="matham-intro-image-wrap">
                <img src={page.image} alt={page.title} className="matham-intro-image" />
              </div>
              <div className="matham-intro-text">
                {page.paragraphs.map((text, idx) => (
                  <p key={idx}>{text}</p>
                ))}
              </div>
            </div>
          </section>

          <section className="matham-actions-section" aria-label="Quick Actions">
            <div className="matham-actions-box">
              <div className="row">
                {ACTION_CARDS.map((card) => (
                  <div key={card.title} className="col-12 col-sm-6 col-lg-3">
                    <div className="matham-action-item">
                      <img
                        src={card.image}
                        alt={card.title}
                        className="matham-action-img"
                      />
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

          <section className="matham-mantapam-section" aria-label="Related initiatives">
            <div className="row">
              {nextPages.map((item) => (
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
                    <p className="matham-mantapam-desc">
                      {item.paragraphs[0]?.slice(0, 140)}
                      {item.paragraphs[0]?.length > 140 ? '...' : ''}
                    </p>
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

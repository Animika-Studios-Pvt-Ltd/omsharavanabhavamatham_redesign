import React from 'react';
import { Play, Download } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import Footer from '../components/Footer';
import { MATHAM_PAGES } from '../data/mathamData';
import '../components/MediaSection.css';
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

export default function OmSharvanabhavaMathamPage({ slug }) {
  const index = MATHAM_PAGES.findIndex((page) => page.slug === slug);
  const currentIndex = index >= 0 ? index : 0;
  const page = MATHAM_PAGES[currentIndex];
  const nextPages = [
    MATHAM_PAGES[(currentIndex + 1) % MATHAM_PAGES.length],
    MATHAM_PAGES[(currentIndex + 2) % MATHAM_PAGES.length],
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
            <span>Matham</span>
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
            </div>

            <div className="matham-intro-flow">
              <div className="matham-intro-image-wrap">
                <img
                  src={page.image}
                  alt={page.title}
                  className="matham-intro-image"
                />
              </div>
              <div className={`matham-intro-text${page.listStyle ? ' matham-intro-list' : ''}`}>
                {page.listStyle ? (
                  <ul>
                    {page.paragraphs.map((text, idx) => (
                      <li key={idx}>{text}</li>
                    ))}
                  </ul>
                ) : (
                  page.paragraphs.map((text, idx) => <p key={idx}>{text}</p>)
                )}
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

          <section className="matham-media-section" aria-label="Chanting and Downloads">
            <div className="row">
              <div className="col-12 col-md-8 media-banner-col">
                <a href="#chanting" className="media-banner-link">
                  <img
                    src="/images/Sri Babaji chanting  Sri Subrahmanya  Ashtothara.webp"
                    alt="Sri Babaji Chanting Sri Subrahmanya Ashtothara"
                    className="media-banner-img"
                  />
                  <div className="media-chanting-overlay">
                    <img
                      src="/images/motif-4.webp"
                      alt=""
                      aria-hidden="true"
                      className="media-chanting-motif"
                    />
                    <h3 className="media-chanting-title">
                      SRI BABAJI CHANTING
                      <br />
                      SRI SUBRAHMANYA
                      <br />
                      ASHTOTHARA
                    </h3>
                  </div>
                  <span className="media-banner-play-btn" aria-hidden="true">
                    <Play size={34} fill="currentColor" strokeWidth={2.5} strokeLinejoin="round" />
                  </span>
                </a>
              </div>
              <div className="col-12 col-md-4 media-banner-col">
                <a href="#download-ashtothram" className="media-banner-link media-banner-download">
                  <img
                    src="/images/download Sri Sharavana Baba Ashtothram.webp"
                    alt="Download Sri Sharavana Baba Ashtothram"
                    className="media-banner-img"
                  />
                  <div className="media-download-overlay">
                    <div className="media-download-label">
                      <Download size={46} />
                      <span>Download</span>
                    </div>
                    <p className="media-download-title">
                      Sri Sharavana Baba
                      <br />
                      Ashtothram
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </section>

          <section className="matham-mantapam-section" aria-label="Related Matham pages">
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

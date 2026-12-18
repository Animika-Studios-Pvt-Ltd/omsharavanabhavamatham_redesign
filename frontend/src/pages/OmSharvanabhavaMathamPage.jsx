import React, { useEffect } from 'react';
import { Play, Download } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import Footer from '../components/Footer';
import ActionCardsSection from '../components/ActionCardsSection';
import { MATHAM_PAGES, MATHAM_OVERVIEW_SLUGS } from '../data/mathamData';
import '../components/MediaSection.css';
import './OmSharvanabhavaMathamPage.css';

const OVERVIEW_CANONICAL = '/om-sharvanababa-matham';

const sectionIdFromSlug = (slug) => slug.replace(/^\//, '');

export default function OmSharvanabhavaMathamPage({ slug }) {
  const isOverviewPage = MATHAM_OVERVIEW_SLUGS.includes(slug);
  const facilityPages = MATHAM_PAGES.filter(
    (page) => !MATHAM_OVERVIEW_SLUGS.includes(page.slug),
  );

  const overviewSections = MATHAM_OVERVIEW_SLUGS.map((overviewSlug) =>
    MATHAM_PAGES.find((page) => page.slug === overviewSlug),
  ).filter(Boolean);

  const index = MATHAM_PAGES.findIndex((page) => page.slug === slug);
  const currentIndex = index >= 0 ? index : 0;
  const page = MATHAM_PAGES[currentIndex];

  const relatedSource = facilityPages;
  const relatedIndex = Math.max(
    0,
    relatedSource.findIndex((item) => item.slug === slug),
  );
  const nextPages = isOverviewPage
    ? relatedSource.slice(0, 2)
    : [
        relatedSource[(relatedIndex + 1) % relatedSource.length],
        relatedSource[(relatedIndex + 2) % relatedSource.length],
      ];

  useEffect(() => {
    if (!isOverviewPage) return undefined;

    const fromPath = {
      '/history': 'history',
      '/founder': 'founder',
      '/vision': 'vision',
    };
    const hash =
      window.location.hash.replace(/^#/, '') ||
      fromPath[window.location.pathname] ||
      '';

    if (
      fromPath[window.location.pathname] &&
      window.location.pathname !== OVERVIEW_CANONICAL
    ) {
      window.history.replaceState(
        {},
        '',
        `${OVERVIEW_CANONICAL}#${fromPath[window.location.pathname]}`,
      );
    }

    if (!hash) return undefined;

    const timer = window.setTimeout(() => {
      const target = document.getElementById(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 80);

    return () => window.clearTimeout(timer);
  }, [isOverviewPage, slug]);

  const renderSection = (section, sectionIndex) => {
    const sectionId = sectionIdFromSlug(section.slug);
    const HeadingTag = sectionIndex === 0 ? 'h1' : 'h2';

    return (
      <section
        key={section.slug}
        id={sectionId}
        className="matham-intro-section babaji-life-section"
        aria-labelledby={`${sectionId}-heading`}
      >
        <div className="matham-heading-wrap">
          <img
            src="/images/motif-1.webp"
            alt=""
            aria-hidden="true"
            className="matham-heading-motif"
          />
          <HeadingTag id={`${sectionId}-heading`} className="matham-page-title">
            {section.heading}
          </HeadingTag>
        </div>

        <div
          className={`matham-intro-flow${sectionIndex % 2 === 1 ? ' is-image-right' : ''}`}
        >
          <div className="matham-intro-image-wrap">
            <img
              src={section.image}
              alt={section.title}
              className="matham-intro-image"
            />
          </div>
          <div
            className={`matham-intro-text${section.listStyle ? ' matham-intro-list' : ''}`}
          >
            {section.listStyle ? (
              <ul>
                {section.paragraphs.map((text, idx) => (
                  <li key={idx}>{text}</li>
                ))}
              </ul>
            ) : (
              section.paragraphs.map((text, idx) => <p key={idx}>{text}</p>)
            )}
          </div>
        </div>
      </section>
    );
  };

  return (
    <div className="app-container">
      <main>
        <HeroSection
          bannerSrc="/images/inner-page-banner-1.webp?v=3"
          bannerAlt={isOverviewPage ? overviewSections[0]?.title : page.title}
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
            <span className="matham-breadcrumb-current">
              {isOverviewPage ? overviewSections[0]?.title : page.title}
            </span>
          </nav>

          {isOverviewPage
            ? overviewSections.map((section, sectionIndex) =>
                renderSection(section, sectionIndex),
              )
            : renderSection(page, 0)}

          <ActionCardsSection />

          {isOverviewPage && (
            <section className="matham-media-section" aria-label="Chanting and Downloads">
              <div className="row">
                <div className="col-12 col-md-8 media-banner-col">
                  <a
                    href="https://www.youtube.com/watch?v=PdvxsNypr_w"
                    className="media-banner-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Sri Babaji Chanting Sri Subrahmanya Ashtothara on YouTube"
                  >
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
                  <a
                    href="/downloads/sri-sharavana-baba-ashtothram.pdf"
                    className="media-banner-link media-banner-download"
                    download="Sri-Sharavana-Baba-Ashtothram.pdf"
                    aria-label="Download Sri Sharavana Baba Ashtothram PDF"
                  >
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
          )}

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

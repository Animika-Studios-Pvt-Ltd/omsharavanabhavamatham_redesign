import React, { useCallback, useState } from 'react';
import HeroSection from '../components/HeroSection';
import Footer from '../components/Footer';
import ActionCardsSection from '../components/ActionCardsSection';
import PaymentModal from '../components/PaymentModal';
import { SOCIAL_IMPACT_PAGES } from '../data/socialImpactData';
import './OmSharvanabhavaMathamPage.css';

export default function SocialImpactDetailPage({ slug }) {
  const index = SOCIAL_IMPACT_PAGES.findIndex((item) => item.slug === slug);
  const currentIndex = index >= 0 ? index : 0;
  const page = SOCIAL_IMPACT_PAGES[currentIndex];
  const nextPages = [
    SOCIAL_IMPACT_PAGES[(currentIndex + 1) % SOCIAL_IMPACT_PAGES.length],
    SOCIAL_IMPACT_PAGES[(currentIndex + 2) % SOCIAL_IMPACT_PAGES.length],
  ];

  const [donateItem, setDonateItem] = useState(null);

  const openDonate = () => {
    setDonateItem({
      title: page.title,
      subtitle: 'Social Impact',
      amount: null,
    });
  };

  const closeDonate = useCallback(() => {
    setDonateItem(null);
  }, []);

  return (
    <div className="app-container">
      <main>
        <HeroSection
          bannerSrc="/images/inner-page-banner-1.webp?v=3"
          bannerAlt={page.title}
          useCurveMask
        />

        <div className="container matham-page-content">
          <nav className="matham-breadcrumb" aria-label="Breadcrumb">
            <a href="/" className="matham-breadcrumb-link">
              Home
            </a>
            <span className="matham-breadcrumb-sep">&gt;</span>
            <a href="/social-impact" className="matham-breadcrumb-link matham-breadcrumb-mid">
              Social Impact
            </a>
            <span className="matham-breadcrumb-sep matham-breadcrumb-mid">&gt;</span>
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
              <button type="button" className="matham-mantapam-btn" onClick={openDonate}>
                <span className="matham-mantapam-btn-fill" aria-hidden="true" />
                <span className="matham-mantapam-btn-label">Donate online</span>
              </button>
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

          <ActionCardsSection />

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

      <PaymentModal item={donateItem} mode="donate" onClose={closeDonate} />
    </div>
  );
}

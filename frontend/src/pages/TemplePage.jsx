import React, { useCallback, useEffect, useRef, useState } from 'react';
import HeroSection from '../components/HeroSection';
import Footer from '../components/Footer';
import ActionCardsSection from '../components/ActionCardsSection';
import ScrollReveal from '../components/ScrollReveal';
import PaymentModal from '../components/PaymentModal';
import { TEMPLES_LIST } from '../data/templesData';
import { POOJA_CARDS } from '../data/poojaData';
import './OmSharvanabhavaMathamPage.css';
import './PoojaPage.css';

function formatPrice(price) {
  return `₹${Number(price).toLocaleString('en-IN')}`;
}

export default function TemplePage({ slug }) {
  const index = TEMPLES_LIST.findIndex((t) => t.slug === slug);
  const currentIndex = index >= 0 ? index : 0;
  const temple = TEMPLES_LIST[currentIndex];
  const nextTemples = [
    TEMPLES_LIST[(currentIndex + 1) % TEMPLES_LIST.length],
    TEMPLES_LIST[(currentIndex + 2) % TEMPLES_LIST.length],
  ];

  const poojaCard =
    POOJA_CARDS.find((card) => card.moreHref === temple.slug) ||
    POOJA_CARDS.find((card) => card.id === 'others');

  const [isPoojaOpen, setIsPoojaOpen] = useState(false);
  const [selectedSeva, setSelectedSeva] = useState(null);
  const poojaWrapRef = useRef(null);

  useEffect(() => {
    setIsPoojaOpen(false);
  }, [slug]);

  useEffect(() => {
    if (!isPoojaOpen) return;

    const handleOutsideClick = (event) => {
      if (poojaWrapRef.current && !poojaWrapRef.current.contains(event.target)) {
        setIsPoojaOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsPoojaOpen(false);
      }
    };

    document.addEventListener('pointerdown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isPoojaOpen]);

  const openPayment = (seva) => {
    setSelectedSeva({
      title: seva.name,
      subtitle: poojaCard ? poojaCard.title : temple.title,
      amount: seva.price,
    });
    setIsPoojaOpen(false);
  };

  const closePayment = useCallback(() => {
    setSelectedSeva(null);
  }, []);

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
              <h1 className="matham-page-title">{temple.title.toUpperCase()}</h1>
              {temple.subtitle ? (
                <p className="matham-intro-text matham-intro-subtitle">{temple.subtitle}</p>
              ) : null}
              {poojaCard && (
                <div className="temple-pooja-dropdown-wrap" ref={poojaWrapRef}>
                  <button
                    type="button"
                    className="matham-mantapam-btn"
                    aria-expanded={isPoojaOpen}
                    aria-controls={`temple-pooja-sevas-${poojaCard.id}`}
                    onClick={() => setIsPoojaOpen((open) => !open)}
                  >
                    <span className="matham-mantapam-btn-fill" aria-hidden="true" />
                    <span className="matham-mantapam-btn-label">Book a pooja online</span>
                  </button>

                  <div
                    id={`temple-pooja-sevas-${poojaCard.id}`}
                    className={`pooja-sevas${isPoojaOpen ? ' is-open' : ''}`}
                    hidden={!isPoojaOpen}
                  >
                    <ul className="pooja-sevas-list">
                      {poojaCard.sevas.map((seva) => (
                        <li key={`${poojaCard.id}-${seva.name}`} className="pooja-sevas-item">
                          <button
                            type="button"
                            className="pooja-sevas-btn"
                            onClick={() => openPayment(seva)}
                          >
                            <span className="pooja-sevas-name">{seva.name}</span>
                            <span className="pooja-sevas-price">
                              {formatPrice(seva.price)}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>

            <div className="matham-intro-flow">
              <div
                className="matham-intro-image-wrap reveal-item is-from-left"
                style={{ '--reveal-delay': '120ms' }}
              >
                <img
                  src={temple.image}
                  alt={temple.title}
                  className="matham-intro-image"
                />
              </div>
              <div
                className="matham-intro-text reveal-item is-from-right"
                style={{ '--reveal-delay': '280ms' }}
              >
                {temple.paragraphs.map((text, idx) => (
                  <p key={idx}>{text}</p>
                ))}
                {temple.closingParagraphs?.map((text, idx) => (
                  <p key={`closing-${idx}`}>{text}</p>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ActionCardsSection />

          <ScrollReveal
            as="section"
            className="matham-mantapam-section"
            aria-label="Related Temples"
            threshold={0.15}
          >
            <div className="row">
              {nextTemples.map((item, cardIndex) => (
                <div
                  key={item.slug}
                  className={`col-12 col-xl-6 reveal-item ${cardIndex % 2 === 0 ? 'is-from-left' : 'is-from-right'}`}
                  style={{ '--reveal-delay': `${120 + cardIndex * 140}ms` }}
                >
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
          </ScrollReveal>
        </div>
      </main>

      <Footer />

      <PaymentModal item={selectedSeva} mode="pay" onClose={closePayment} />
    </div>
  );
}

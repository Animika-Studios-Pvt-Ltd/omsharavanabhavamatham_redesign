import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import Footer from '../components/Footer';
import MediaAudioPlay from '../components/MediaAudioPlay';
import ScrollReveal from '../components/ScrollReveal';
import PaymentModal from '../components/PaymentModal';
import { POOJA_CARDS, POOJA_AUDIO_ITEMS } from '../data/poojaData';
import '../components/MediaSection.css';
import './OmSharvanabhavaMathamPage.css';
import './PoojaPage.css';

function formatPrice(price) {
  return `₹${Number(price).toLocaleString('en-IN')}`;
}

export default function PoojaPage() {
  const [openSevasId, setOpenSevasId] = useState(null);
  const [selectedSeva, setSelectedSeva] = useState(null);
  const openFooterRef = useRef(null);

  useEffect(() => {
    if (!openSevasId) return;

    const handleOutsideClick = (event) => {
      if (openFooterRef.current && !openFooterRef.current.contains(event.target)) {
        setOpenSevasId(null);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenSevasId(null);
      }
    };

    document.addEventListener('pointerdown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [openSevasId]);

  const toggleSevas = (id) => {
    setOpenSevasId((current) => (current === id ? null : id));
  };

  const openPayment = (card, seva) => {
    setSelectedSeva({
      title: seva.name,
      subtitle: card.title,
      amount: seva.price,
    });
    setOpenSevasId(null);
  };

  const closePayment = useCallback(() => {
    setSelectedSeva(null);
  }, []);

  return (
    <div className="app-container">
      <main>
        <HeroSection
          bannerSrc="/images/inner-page-banner-1.webp?v=3"
          bannerAlt="Pooja"
          useCurveMask
        />

        <div className="container matham-page-content pooja-page-content">
          <nav className="matham-breadcrumb" aria-label="Breadcrumb">
            <a href="/" className="matham-breadcrumb-link">
              Home
            </a>
            <span className="matham-breadcrumb-sep">&gt;</span>
            <span className="matham-breadcrumb-current">Pooja</span>
          </nav>

          <section className="pooja-section" aria-label="Pooja listings">
            <ScrollReveal threshold={0.18}>
              <div
                className="matham-heading-wrap reveal-item"
                style={{ '--reveal-delay': '0ms' }}
              >
                <h1 className="matham-page-title">POOJA</h1>
              </div>
            </ScrollReveal>

            <div className="row pooja-grid">
              {POOJA_CARDS.map((card, cardIndex) => {
                const isOpen = openSevasId === card.id;

                return (
                  <ScrollReveal
                    key={card.id}
                    className="col-12 col-sm-6 col-lg-4"
                    threshold={0.12}
                  >
                    <article
                      className="pooja-card reveal-item"
                      style={{ '--reveal-delay': `${(cardIndex % 3) * 90}ms` }}
                    >
                      <div className="pooja-card-img-wrap">
                        <img
                          src={card.image}
                          alt={card.title}
                          className="pooja-card-img"
                        />
                      </div>
                      <h2 className="pooja-card-title">{card.title}</h2>
                      <div
                        className="pooja-card-footer"
                        ref={isOpen ? openFooterRef : null}
                      >
                        <div className="pooja-card-actions">
                          <button
                            type="button"
                            className={`pooja-btn pooja-btn-primary${isOpen ? ' is-open' : ''}`}
                            aria-expanded={isOpen}
                            aria-controls={`pooja-sevas-${card.id}`}
                            onClick={() => toggleSevas(card.id)}
                          >
                            Book a Pooja
                          </button>
                          {card.id !== 'others' && (
                            <a href={card.moreHref} className="pooja-btn pooja-btn-outline">
                              More
                            </a>
                          )}
                        </div>

                        <div
                          id={`pooja-sevas-${card.id}`}
                          className={`pooja-sevas${isOpen ? ' is-open' : ''}`}
                          hidden={!isOpen}
                        >
                          <ul className="pooja-sevas-list">
                            {card.sevas.map((seva) => (
                              <li key={`${card.id}-${seva.name}`} className="pooja-sevas-item">
                                <button
                                  type="button"
                                  className="pooja-sevas-btn"
                                  onClick={() => openPayment(card, seva)}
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
                    </article>
                  </ScrollReveal>
                );
              })}
            </div>
          </section>

          <ScrollReveal
            as="section"
            className="matham-media-section"
            aria-label="Babaji's Divine Voice and Videos"
            threshold={0.15}
          >
            <div className="row">
              <div
                className="col-12 col-md-6 media-col reveal-item is-from-left"
                style={{ '--reveal-delay': '0ms' }}
              >
                <h2 className="media-heading">BABAJI&apos;S DIVINE VOICE</h2>
                <div className="media-voice-card">
                  {POOJA_AUDIO_ITEMS.map((audio) => (
                    <div key={audio.title} className="media-audio-row">
                      <div className="media-audio-left">
                        <img
                          src={audio.image}
                          alt={audio.title}
                          className="media-audio-thumb"
                        />
                        <div className="media-audio-info">
                          <span className="media-audio-title">{audio.title}</span>
                          <span className="media-audio-meta">{audio.subtitle}</span>
                        </div>
                      </div>
                      <MediaAudioPlay src={audio.mp3} label={`Play ${audio.title}`} />
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="col-12 col-md-6 media-col reveal-item is-from-right"
                style={{ '--reveal-delay': '220ms' }}
              >
                <h2 className="media-heading">BABAJI&apos;S VIDEOS</h2>
                <a
                  href="https://www.youtube.com/@sharavanababa/videos"
                  className="media-video-card"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Babaji's Videos on YouTube"
                >
                  <img
                    src="/images/Babaji's Videos.webp"
                    alt="Babaji's Videos"
                    className="media-video-img"
                  />
                  <span className="media-video-play-btn" aria-hidden="true">
                    <Play size={34} fill="currentColor" strokeWidth={2.5} strokeLinejoin="round" />
                  </span>
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </main>

      <Footer />

      <PaymentModal item={selectedSeva} mode="pay" onClose={closePayment} />
    </div>
  );
}

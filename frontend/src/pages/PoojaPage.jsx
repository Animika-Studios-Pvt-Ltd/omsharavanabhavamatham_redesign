import React, { useState } from 'react';
import { Play, Download } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import Footer from '../components/Footer';
import { POOJA_CARDS, POOJA_AUDIO_ITEMS } from '../data/poojaData';
import '../components/MediaSection.css';
import './OmSharvanabhavaMathamPage.css';
import './PoojaPage.css';

function formatPrice(price) {
  return `₹${Number(price).toLocaleString('en-IN')}`;
}

export default function PoojaPage() {
  const [openSevasId, setOpenSevasId] = useState(null);

  const toggleSevas = (id) => {
    setOpenSevasId((current) => (current === id ? null : id));
  };

  return (
    <div className="app-container">
      <main>
        <HeroSection
          bannerSrc="/images/inner-page-banner-1.webp?v=2"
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
            <div className="matham-heading-wrap">
              <img
                src="/images/motif-1.webp"
                alt=""
                aria-hidden="true"
                className="matham-heading-motif"
              />
              <h1 className="matham-page-title">POOJA</h1>
            </div>

            <div className="row pooja-grid">
              {POOJA_CARDS.map((card) => {
                const isOpen = openSevasId === card.id;

                return (
                  <div key={card.id} className="col-12 col-sm-6 col-lg-4">
                    <article className="pooja-card">
                      <div className="pooja-card-img-wrap">
                        <img
                          src={card.image}
                          alt={card.title}
                          className="pooja-card-img"
                        />
                      </div>
                      <h2 className="pooja-card-title">{card.title}</h2>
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
                        <a href={card.moreHref} className="pooja-btn pooja-btn-outline">
                          More
                        </a>
                      </div>

                      <div
                        id={`pooja-sevas-${card.id}`}
                        className={`pooja-sevas${isOpen ? ' is-open' : ''}`}
                        hidden={!isOpen}
                      >
                        <ul className="pooja-sevas-list">
                          {card.sevas.map((seva) => (
                            <li key={`${card.id}-${seva.name}`} className="pooja-sevas-item">
                              <span className="pooja-sevas-name">{seva.name}</span>
                              <span className="pooja-sevas-price">{formatPrice(seva.price)}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  </div>
                );
              })}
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

          <section className="matham-media-section" aria-label="Babaji's Divine Voice and Videos">
            <div className="row">
              <div className="col-12 col-md-6 media-col">
                <img
                  src="/images/motif-1.webp"
                  alt=""
                  aria-hidden="true"
                  className="media-motif"
                />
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
                      <button
                        type="button"
                        className="media-audio-play-btn"
                        aria-label={`Play ${audio.title}`}
                      >
                        <Play size={16} fill="currentColor" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="col-12 col-md-6 media-col">
                <img
                  src="/images/motif-1.webp"
                  alt=""
                  aria-hidden="true"
                  className="media-motif"
                />
                <h2 className="media-heading">BABAJI&apos;S VIDEOS</h2>
                <div className="media-video-card">
                  <img
                    src="/images/Babaji's Videos.webp"
                    alt="Babaji's Videos"
                    className="media-video-img"
                  />
                  <button
                    type="button"
                    className="media-video-play-btn"
                    aria-label="Play Babaji's Video"
                  >
                    <Play size={34} fill="currentColor" strokeWidth={2.5} strokeLinejoin="round" />
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import Footer from '../components/Footer';
import ActionCardsSection from '../components/ActionCardsSection';
import { SIDDARS_LIST } from '../data/siddarsData';
import './OmSharvanabhavaMathamPage.css';
import './SriSiddarsPage.css';

export default function SriSiddarsPage() {
  const [index, setIndex] = useState(0);
  const current = SIDDARS_LIST[index];

  const prev = () => setIndex((i) => (i === 0 ? SIDDARS_LIST.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === SIDDARS_LIST.length - 1 ? 0 : i + 1));

  return (
    <div className="app-container siddars-page">
      <main>
        <HeroSection
          bannerSrc="/images/siddar-banner-1.webp"
          bannerAlt="Sri Siddars"
          useCurveMask
        />

        <div className="container matham-page-content siddars-intro-content">
          <nav className="matham-breadcrumb" aria-label="Breadcrumb">
            <a href="/" className="matham-breadcrumb-link">
              Home
            </a>
            <span className="matham-breadcrumb-sep">&gt;</span>
            <span className="matham-breadcrumb-mid">Temples</span>
            <span className="matham-breadcrumb-sep matham-breadcrumb-mid">&gt;</span>
            <span className="matham-breadcrumb-current">Sri Siddars</span>
          </nav>

          <section className="matham-intro-section siddars-intro-section">
            <div className="matham-heading-wrap">
              <img
                src="/images/motif-1.webp"
                alt=""
                aria-hidden="true"
                className="matham-heading-motif"
              />
              <h1 className="matham-page-title font-serif-heading">SRI SIDDARS</h1>
            </div>

            <div className="siddars-emblem-wrap">
              <div className="siddars-teardrop">
                <img src="/images/siddar.webp" alt="Sri Siddars" className="siddars-teardrop-img" />
              </div>
            </div>

            <div className="siddars-intro-copy">
              <p>
                Inside the Sri Shirdi Sai Baba Temple, idols of 18 Siddars (great saints) have been
                consecrated. Each of these 18 Siddars has lived for hundreds of years conducting
                research on various spheres and documenting in a manner that the future generations
                can decipher and imbibe it.
              </p>
              <p>
                These 18 Siddars are from South India renowned for their contributions to fields of
                science, mathematics, medicine, astronomy, astrology, Yoga, Philosophy, Metaphysics,
                creativity, literature, etc.,
              </p>
              <p>
                Sri Babaji&apos;s Sankalpa was to ensure people remember these great saints and offer
                their respects regularly, as it is with their grace we have been living a good life
                with all comforts. The rich culture, heritage, and wisdom handed down through many
                generations originating from these great saints have to be imbibed and shared with
                the future generations.
              </p>
              <p>The eighteen revered great saints include,</p>
            </div>
          </section>
        </div>

        {/* Full-width Light Teal 18 Siddhas Slider Band */}
        <section className="siddars-slider-band" aria-label="18 Yoga Siddhas">
          <div className="container">
            <div className="row">
              <div className="col-12 col-md-4">
                <div className="siddars-portrait-wrap">
                  <img
                    key={current.image}
                    src={current.image}
                    alt={current.name}
                    className="siddars-portrait-img"
                    width={480}
                    height={640}
                    decoding="async"
                  />
                </div>
              </div>
              <div className="col-12 col-md-8">
                <div className="siddars-detail-panel">
                  <div className="matham-heading-wrap">
                    <img
                      src="/images/motif-1.webp"
                      alt=""
                      aria-hidden="true"
                      className="matham-heading-motif"
                    />
                    <h2 className="siddars-name-heading font-serif-heading">{current.heading}</h2>
                  </div>

                  <div className="siddars-table-wrap">
                    <table className="siddars-table">
                      <thead>
                        <tr>
                          <th>Name of Siddha</th>
                          <th>Place of Samadhi</th>
                          <th>Duration of Life</th>
                          <th>Guru</th>
                          <th>Disciples</th>
                          <th>Contributions</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td data-label="Name of Siddha">{current.name}</td>
                          <td data-label="Place of Samadhi">{current.samadhi}</td>
                          <td data-label="Duration of Life">{current.duration}</td>
                          <td data-label="Guru">{current.guru}</td>
                          <td data-label="Disciples">{current.disciples}</td>
                          <td data-label="Contributions">{current.contributions}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <p className="siddars-desc">{current.description}</p>

                  <div className="siddars-controls">
                    <button
                      type="button"
                      className="siddars-nav-btn"
                      onClick={prev}
                      aria-label="Previous Siddha"
                    >
                      <ArrowLeft size={16} />
                    </button>
                    <button
                      type="button"
                      className="siddars-nav-btn"
                      onClick={next}
                      aria-label="Next Siddha"
                    >
                      <ArrowRight size={16} />
                    </button>
                    <span className="siddars-counter">
                      {String(index + 1).padStart(2, '0')} / {SIDDARS_LIST.length}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="container matham-page-content">
          {/* 4-Card Teal Action Banner */}
          <ActionCardsSection />
        </div>
      </main>

      <Footer />
    </div>
  );
}

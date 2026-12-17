import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import Footer from '../components/Footer';
import { SIDDARS_LIST } from '../data/siddarsData';
import './OmSharvanabhavaMathamPage.css';
import './SriSiddarsPage.css';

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

export default function SriSiddarsPage() {
  const [index, setIndex] = useState(0);
  const current = SIDDARS_LIST[index];

  const prev = () => setIndex((i) => (i === 0 ? SIDDARS_LIST.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === SIDDARS_LIST.length - 1 ? 0 : i + 1));

  return (
    <div className="app-container">
      <main>
        <HeroSection
          bannerSrc="/images/siddar-banner-2.webp"
          bannerAlt="Sri Siddars"
          useCurveMask
        />

        <div className="container matham-page-content">
          <nav className="matham-breadcrumb" aria-label="Breadcrumb">
            <a href="/" className="matham-breadcrumb-link">
              Home
            </a>
            <span className="matham-breadcrumb-sep">&gt;</span>
            <span>Temples</span>
            <span className="matham-breadcrumb-sep">&gt;</span>
            <span className="matham-breadcrumb-current">Sri Siddars</span>
          </nav>

          <section className="matham-intro-section">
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
              <p className="siddars-lead">
                Inside the Sri Shirdi Sai Baba Temple, idols of 18 Siddars (great saints) have been
                consecrated. Each of these 18 Siddars has lived for hundreds of years conducting
                research on various spheres and documenting in a manner that the future generations
                can decipher and imbibe it.
              </p>
            </div>

            <div className="siddars-intro-body">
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
                    src={current.image}
                    alt={current.name}
                    className="siddars-portrait-img"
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
                          <td>{current.name}</td>
                          <td>{current.samadhi}</td>
                          <td>{current.duration}</td>
                          <td>{current.guru}</td>
                          <td>{current.disciples}</td>
                          <td>{current.contributions}</td>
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
        </div>
      </main>

      <Footer />
    </div>
  );
}

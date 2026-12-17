import React from 'react';
import { Play } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import Footer from '../components/Footer';
import { BABAJI_PAGES } from '../data/babajiData';
import '../components/MediaSection.css';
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
    image: '/images/Become a Volunteer.webp',
    href: '#',
  },
  {
    title: 'Youth Wing',
    image: '/images/Youth Wing.webp',
    href: '#',
  },
];

const AUDIO_ITEMS = [
  {
    title: 'Audio-01',
    subtitle: '03/07/2019 | Bengaluru',
    image: '/images/Audio-01.webp',
  },
  {
    title: 'Audio-02',
    subtitle: '14/06/2019 | Bengaluru',
    image: '/images/Audio-02.webp',
  },
  {
    title: 'Audio-03',
    subtitle: '30/11/2019 | Bengaluru',
    image: '/images/Audio-03.webp',
  },
];

export default function BabajiBirthPage({ slug = '/babajis-birth' }) {
  const index = BABAJI_PAGES.findIndex((p) => p.slug === slug);
  const currentIndex = index >= 0 ? index : 0;
  const page = BABAJI_PAGES[currentIndex];
  const lifeOfBabaji = BABAJI_PAGES.find((p) => p.slug === '/life-of-babaji');
  const nextPages = [
    BABAJI_PAGES[(currentIndex + 1) % BABAJI_PAGES.length],
    BABAJI_PAGES[(currentIndex + 2) % BABAJI_PAGES.length],
  ].map((item) =>
    item.slug === '/growing-years' && lifeOfBabaji ? lifeOfBabaji : item
  );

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
            <span>Sri Sharavana Baba</span>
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

          {/* Divine Voice left, Videos right — responsive like Matham media section */}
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
                  {AUDIO_ITEMS.map((audio) => (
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

          <section className="matham-mantapam-section" aria-label="Related Pages">
            <div className="row">
              {nextPages.map((item) => (
                <div key={item.slug} className="col-12 col-lg-6">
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

import React, { useEffect } from 'react';
import { Play } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import Footer from '../components/Footer';
import ActionCardsSection from '../components/ActionCardsSection';
import { BABAJI_PAGES } from '../data/babajiData';
import '../components/MediaSection.css';
import './OmSharvanabhavaMathamPage.css';

const LIFE_SLUGS = [
  '/babajis-birth',
  '/education',
  '/growing-years',
  '/babaji-mission',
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

const sectionIdFromSlug = (slug) => slug.replace(/^\//, '');

export default function BabajiBirthPage() {
  const lifeSections = LIFE_SLUGS.map((slug) =>
    BABAJI_PAGES.find((page) => page.slug === slug),
  ).filter(Boolean);

  useEffect(() => {
    const fromPath = {
      '/education': 'education',
      '/growing-years': 'growing-years',
      '/babaji-mission': 'babaji-mission',
    };
    const hash =
      window.location.hash.replace(/^#/, '') ||
      fromPath[window.location.pathname] ||
      '';

    if (
      fromPath[window.location.pathname] &&
      window.location.pathname !== '/babajis-birth'
    ) {
      window.history.replaceState(
        {},
        '',
        `/babajis-birth#${fromPath[window.location.pathname]}`,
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
  }, []);

  return (
    <div className="app-container">
      <main>
        <HeroSection
          bannerSrc="/images/inner-page-banner-1.webp?v=3"
          bannerAlt="Babaji's Birth"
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
            <span className="matham-breadcrumb-current">Babaji&apos;s Birth</span>
          </nav>

          {lifeSections.map((section, sectionIndex) => {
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
                  <HeadingTag
                    id={`${sectionId}-heading`}
                    className="matham-page-title"
                  >
                    {section.heading}
                  </HeadingTag>
                </div>

                <div className="matham-intro-flow">
                  <div className="matham-intro-image-wrap">
                    <img
                      src={section.image}
                      alt={section.title}
                      className="matham-intro-image"
                    />
                  </div>
                  <div className="matham-intro-text">
                    {section.paragraphs.map((text, idx) => (
                      <p key={idx}>{text}</p>
                    ))}
                  </div>
                </div>
              </section>
            );
          })}

          <ActionCardsSection />

          <section
            className="matham-media-section"
            aria-label="Babaji's Divine Voice and Videos"
          >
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
                    <Play
                      size={34}
                      fill="currentColor"
                      strokeWidth={2.5}
                      strokeLinejoin="round"
                    />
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

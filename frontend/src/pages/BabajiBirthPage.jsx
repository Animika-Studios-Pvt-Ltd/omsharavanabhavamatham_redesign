import React, { useEffect } from 'react';
import { Play } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import Footer from '../components/Footer';
import ActionCardsSection from '../components/ActionCardsSection';
import MediaAudioPlay from '../components/MediaAudioPlay';
import ScrollReveal from '../components/ScrollReveal';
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
    mp3: '/audio/audio-01.mp3',
  },
  {
    title: 'Audio-02',
    subtitle: '14/06/2019 | Bengaluru',
    image: '/images/Audio-02.webp',
    mp3: '/audio/audio-02.mp3',
  },
  {
    title: 'Audio-03',
    subtitle: '30/11/2019 | Kerala',
    image: '/images/Audio-03.webp',
    mp3: '/audio/audio-03.mp3',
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
            <span className="matham-breadcrumb-mid">Sri Sharavana Baba</span>
            <span className="matham-breadcrumb-sep matham-breadcrumb-mid">&gt;</span>
            <span className="matham-breadcrumb-current">Babaji&apos;s Birth</span>
          </nav>

          {lifeSections.map((section, sectionIndex) => {
            const sectionId = sectionIdFromSlug(section.slug);
            const HeadingTag = sectionIndex === 0 ? 'h1' : 'h2';
            const imageOnRight = sectionIndex % 2 === 1;
            const imageFrom = imageOnRight ? 'is-from-right' : 'is-from-left';
            const textFrom = imageOnRight ? 'is-from-left' : 'is-from-right';

            return (
              <ScrollReveal
                key={section.slug}
                as="section"
                id={sectionId}
                className="matham-intro-section babaji-life-section"
                aria-labelledby={`${sectionId}-heading`}
                threshold={0.18}
              >
                <div
                  className="matham-heading-wrap reveal-item"
                  style={{ '--reveal-delay': '0ms' }}
                >
                  {sectionIndex === 0 ? (
                    <img
                      src="/images/motif-1.webp"
                      alt=""
                      aria-hidden="true"
                      className="matham-heading-motif"
                    />
                  ) : null}
                  <HeadingTag
                    id={`${sectionId}-heading`}
                    className="matham-page-title"
                  >
                    {section.heading}
                  </HeadingTag>
                </div>

                <div
                  className={`matham-intro-flow${imageOnRight ? ' is-image-right' : ''}`}
                >
                  <div
                    className={`matham-intro-image-wrap reveal-item ${imageFrom}`}
                    style={{ '--reveal-delay': '120ms' }}
                  >
                    <img
                      src={section.image}
                      alt={section.title}
                      className="matham-intro-image"
                    />
                  </div>
                  <div
                    className={`matham-intro-text reveal-item ${textFrom}`}
                    style={{ '--reveal-delay': '280ms' }}
                  >
                    {section.paragraphs.map((text, idx) => (
                      <p key={idx}>{text}</p>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            );
          })}

          <ActionCardsSection />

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
                    <Play
                      size={34}
                      fill="currentColor"
                      strokeWidth={2.5}
                      strokeLinejoin="round"
                    />
                  </span>
                </a>
              </div>
            </div>
          </ScrollReveal>

        </div>
      </main>

      <Footer />
    </div>
  );
}

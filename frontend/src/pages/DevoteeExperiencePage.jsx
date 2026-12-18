import React, { useState } from 'react';
import { Play, Plus, Minus } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import Footer from '../components/Footer';
import ActionCardsSection from '../components/ActionCardsSection';
import MediaAudioPlay from '../components/MediaAudioPlay';
import { DEVOTEE_EXPERIENCES } from '../data/devoteeExperiencesData';
import '../components/MediaSection.css';
import './OmSharvanabhavaMathamPage.css';
import './DevoteeExperiencePage.css';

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

export default function DevoteeExperiencePage() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex((cur) => (cur === idx ? -1 : idx));
  };

  return (
    <div className="app-container">
      <main>
        <HeroSection
          bannerSrc="/images/inner-page-banner-1.webp?v=3"
          bannerAlt="Devotee Experience"
          useCurveMask
        />

        <div className="container matham-page-content devotee-page-content">
          <nav className="matham-breadcrumb" aria-label="Breadcrumb">
            <a href="/" className="matham-breadcrumb-link">
              Home
            </a>
            <span className="matham-breadcrumb-sep">&gt;</span>
            <span className="matham-breadcrumb-mid">Sri Sharavana Baba</span>
            <span className="matham-breadcrumb-sep matham-breadcrumb-mid">&gt;</span>
            <span className="matham-breadcrumb-current">Devotee Experience</span>
          </nav>

          <section className="matham-intro-section">
            <div className="matham-heading-wrap">
              <img
                src="/images/motif-1.webp"
                alt=""
                aria-hidden="true"
                className="matham-heading-motif"
              />
              <h1 className="matham-page-title font-serif-heading">DEVOTEE EXPERIENCE</h1>
            </div>

            <div className="devotee-accordion">
              {DEVOTEE_EXPERIENCES.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={item.title}
                    className={`devotee-accordion-item${isOpen ? ' is-open' : ''}`}
                  >
                    <button
                      type="button"
                      className="devotee-accordion-header"
                      aria-expanded={isOpen}
                      onClick={() => toggle(idx)}
                    >
                      <span className="devotee-accordion-title">{item.title}</span>
                      <span className="devotee-accordion-icon" aria-hidden="true">
                        {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                      </span>
                    </button>
                    <div className="devotee-accordion-panel">
                      <div className="devotee-accordion-panel-inner">
                        <div className="devotee-accordion-body">
                          {item.paragraphs.map((paragraph, pIdx) => (
                            <p key={pIdx}>{paragraph}</p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <ActionCardsSection />

          <section className="matham-media-section" aria-label="Babaji's Divine Voice and Videos">
            <div className="row">
              <div className="col-12 col-md-6 media-col">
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

              <div className="col-12 col-md-6 media-col">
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
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

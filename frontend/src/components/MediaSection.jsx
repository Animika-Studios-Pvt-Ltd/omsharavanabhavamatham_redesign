import React from 'react';
import { Play, Download } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import './MediaSection.css';

const AUDIO_TRACKS = [
  {
    title: 'Audio-01',
    meta: '03/07/2019 | Bengaluru',
    thumb: '/images/Audio-01.webp',
  },
  {
    title: 'Audio-02',
    meta: '14/06/2019 | Bengaluru',
    thumb: '/images/Audio-02.webp',
  },
  {
    title: 'Audio-03',
    meta: '30/11/2019 | Bengaluru',
    thumb: '/images/Audio-03.webp',
  },
];

export default function MediaSection() {
  return (
    <section className="container media-section" aria-label="Babaji's Videos and Divine Voice">
      <ScrollReveal>
        {/* Top Row: Videos & Divine Voice */}
        <div className="row">
          {/* Left: Babaji's Videos */}
          <div
            className="col-md-6 media-col reveal-item is-from-left"
            style={{ '--reveal-delay': '0ms' }}
          >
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

          {/* Right: Babaji's Divine Voice */}
          <div
            className="col-md-6 media-col reveal-item is-from-right"
            style={{ '--reveal-delay': '280ms' }}
          >
            <img
              src="/images/motif-1.webp"
              alt=""
              aria-hidden="true"
              className="media-motif"
            />
            <h2 className="media-heading">BABAJI&apos;S DIVINE VOICE</h2>
            <div className="media-voice-card">
              {AUDIO_TRACKS.map((track) => (
                <div key={track.title} className="media-audio-row">
                  <div className="media-audio-left">
                    <img
                      src={track.thumb}
                      alt={track.title}
                      className="media-audio-thumb"
                    />
                    <div className="media-audio-info">
                      <span className="media-audio-title">{track.title}</span>
                      <span className="media-audio-meta">{track.meta}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="media-audio-play-btn"
                    aria-label={`Play ${track.title}`}
                  >
                    <Play size={16} fill="currentColor" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row: Chanting & Download Banners */}
        <div className="row">
          <div
            className="col-md-8 media-banner-col reveal-item"
            style={{ '--reveal-delay': '480ms' }}
          >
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
          <div
            className="col-md-4 media-banner-col reveal-item"
            style={{ '--reveal-delay': '640ms' }}
          >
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
      </ScrollReveal>
    </section>
  );
}

import React from 'react';
import { Play, Download } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import MediaAudioPlay from './MediaAudioPlay';
import './MediaSection.css';

const AUDIO_TRACKS = [
  {
    title: 'Audio-01',
    meta: '03/07/2019 | Bengaluru',
    thumb: '/images/Audio-01.webp',
    mp3: '/audio/audio-01.mp3',
  },
  {
    title: 'Audio-02',
    meta: '14/06/2019 | Bengaluru',
    thumb: '/images/Audio-02.webp',
    mp3: '/audio/audio-02.mp3',
  },
  {
    title: 'Audio-03',
    meta: '30/11/2019 | Kerala',
    thumb: '/images/Audio-03.webp',
    mp3: '/audio/audio-03.mp3',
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

          {/* Right: Babaji's Divine Voice */}
          <div
            className="col-md-6 media-col reveal-item is-from-right"
            style={{ '--reveal-delay': '280ms' }}
          >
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
                  <MediaAudioPlay src={track.mp3} label={`Play ${track.title}`} />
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
            <a
              href="https://www.youtube.com/watch?v=PdvxsNypr_w"
              className="media-banner-link"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Sri Babaji Chanting Sri Subrahmanya Ashtothara on YouTube"
            >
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
            <a
              href="/downloads/sri-sharavana-baba-ashtothram.pdf"
              className="media-banner-link media-banner-download"
              download="Sri-Sharavana-Baba-Ashtothram.pdf"
              aria-label="Download Sri Sharavana Baba Ashtothram PDF"
            >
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

import React from 'react';
import { Play } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import Footer from '../components/Footer';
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

const RELATED_CARDS = [
  {
    title: "Babaji's Education",
    image: '/images/education.webp',
    description:
      'Babaji studied in a local village school. Babaji attended only basic schooling and was a favourite student of the ...',
    href: '#',
  },
  {
    title: 'Life of Babaji',
    image: '/images/life-of-babaji.webp',
    description:
      'Babaji studied in a local village school. Babaji attended only basic schooling and was a favourite student of the ...',
    href: '#',
  },
];

export default function BabajiBirthPage() {
  return (
    <div className="app-container">
      <main>
        {/* Section 1: Floating Navbar & Inner Page Banner */}
        <HeroSection
          bannerSrc="/images/inner-page-banner.webp?v=2"
          bannerAlt="Babaji's Birth"
        />

        <div className="matham-page-content">
          {/* Breadcrumb */}
          <nav className="matham-breadcrumb" aria-label="Breadcrumb">
            <a href="/" className="matham-breadcrumb-link">
              Home
            </a>
            <span className="matham-breadcrumb-sep">&gt;</span>
            <span>Sri Sharavana Baba</span>
            <span className="matham-breadcrumb-sep">&gt;</span>
            <span className="matham-breadcrumb-current">Babaji&apos;s Birth</span>
          </nav>

          {/* Main Intro Section */}
          <section className="matham-intro-section">
            <div className="matham-heading-wrap">
              <img
                src="/images/motif-1.webp"
                alt=""
                aria-hidden="true"
                className="matham-heading-motif"
              />
              <h1 className="matham-page-title font-serif-heading">BABAJI&apos;S BIRTH</h1>
            </div>

            <div className="row">
              <div className="col-12 col-md-6">
                <div className="matham-intro-image-wrap">
                  <img
                    src="/images/birth.webp"
                    alt="Sadhguru Sri Sharavana Baba"
                    className="matham-intro-image"
                  />
                </div>
              </div>
              <div className="col-12 col-md-6">
                <div className="matham-intro-text">
                  <p>
                    Babaji was born to a humble family in the village of Sreekrishnapuram, Kerala.
                    Swami Murali Krishna is the eighth child of Smt Lakshmi Ammal and the late Sri
                    Krishnankutty Gupthan.
                  </p>
                  <p>
                    Despite the definite signs of divinity (always absorbed in prayers and helping
                    others, snakes would frequent His cradle), He displayed after His birth, He was
                    often the cruel victim of ignorance of people who failed to understand,
                    appreciate or acknowledge His real identity. He was born self-realized; fully
                    aware of His divinity.
                  </p>
                </div>
              </div>
            </div>
          </section>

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

          {/* Babaji's Divine Voice & Babaji's Videos */}
          <section className="matham-media-section" aria-label="Babaji's Divine Voice and Videos">
            <div className="row">
              <div className="col-12 col-md-6">
                <h2 className="matham-mantapam-title font-serif-heading">
                  Babaji&apos;s Divine Voice
                </h2>
                <div className="matham-actions-box">
                  {AUDIO_ITEMS.map((audio) => (
                    <div key={audio.title} className="matham-audio-row">
                      <img src={audio.image} alt={audio.title} className="matham-audio-thumb" />
                      <div className="matham-audio-meta">
                        <div className="matham-audio-title">{audio.title}</div>
                        <div className="matham-audio-sub">{audio.subtitle}</div>
                      </div>
                      <a href="#" className="matham-audio-play" aria-label={`Play ${audio.title}`}>
                        <Play size={14} />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
              <div className="col-12 col-md-6">
                <h2 className="matham-mantapam-title font-serif-heading">Babaji&apos;s Videos</h2>
                <a href="#" className="matham-media-card">
                  <img
                    src="/images/Babaji's Videos.webp"
                    alt="Babaji's Videos"
                    className="matham-media-img"
                  />
                </a>
              </div>
            </div>
          </section>

          {/* Babaji's Education & Life of Babaji */}
          <section className="matham-mantapam-section" aria-label="Related Pages">
            <div className="row">
              {RELATED_CARDS.map((item) => (
                <div key={item.title} className="col-12 col-md-6">
                  <article className="matham-mantapam-card">
                    <h2 className="matham-mantapam-title font-serif-heading">{item.title}</h2>
                    <div className="matham-mantapam-img-wrap">
                      <img src={item.image} alt={item.title} className="matham-mantapam-img" />
                    </div>
                    <p className="matham-mantapam-desc">{item.description}</p>
                    <a href={item.href} className="matham-mantapam-btn">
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

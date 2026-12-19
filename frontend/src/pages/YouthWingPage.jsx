import React from 'react';
import HeroSection from '../components/HeroSection';
import Footer from '../components/Footer';
import ActionCardsSection from '../components/ActionCardsSection';
import ScrollReveal from '../components/ScrollReveal';
import './OmSharvanabhavaMathamPage.css';
import './YouthWingPage.css';

const PARAGRAPHS = [
  'Gone are the days when spirituality was commonly associated with mature populace. With the constant modernization, today’s youth are more inclined towards spirituality rather than indulging in materialistic pleasures.',
  'The youth of today are intelligent enough and do not succumb to selfish desires and greed. While materialistic pleasures are only provisional, spiritual bliss is eternal. Babaji believes that it is youth who drive the nation and it is imperative that youth be educated about the importance of spirituality.',
  'Today’s youth are educated about the ethics of humanity and these are challenging times we live in. We are facing a number of challenges from terrorism, havoc caused by abusing the elements, intolerance, sectarian violence and unrestricted greed. According to Sri Sharavana Baba, the only way to restore harmony in the universe lies in the performance of selfless service (loka seva), sacred rituals and sacrifices (yagnams) and mass prayers, which need the assistance of youth who are the driving force of the future.',
  'Babaji teachings are targeted at inculcating youth about the significance of spirituality and guiding them in the right direction towards humanity and unselfishness. Babaji’s youth volunteers are engaged in creating awareness among the youth.',
  'Today, a sizeable sum of Babaji’s devotees consists of youth and more and more young people are liberated spiritually every day. It is Babaji’s request to youth to join Babaji in his constant endeavor at making this world a beautiful place.',
];

export default function YouthWingPage() {
  return (
    <div className="app-container">
      <main>
        <HeroSection
          bannerSrc="/images/inner-page-banner-1.webp?v=3"
          bannerAlt="Youth Wing"
          useCurveMask
        />

        <div className="container matham-page-content">
          <nav className="matham-breadcrumb" aria-label="Breadcrumb">
            <a href="/" className="matham-breadcrumb-link">
              Home
            </a>
            <span className="matham-breadcrumb-sep">&gt;</span>
            <span className="matham-breadcrumb-current">Youth Wing</span>
          </nav>

          <ScrollReveal
            as="section"
            className="matham-intro-section youth-wing-intro"
            aria-labelledby="youth-wing-heading"
            threshold={0.18}
          >
            <div
              className="matham-heading-wrap reveal-item"
              style={{ '--reveal-delay': '0ms' }}
            >
              <img
                src="/images/motif-1.webp"
                alt=""
                aria-hidden="true"
                className="matham-heading-motif"
              />
              <h1 id="youth-wing-heading" className="matham-page-title">
                Youth Wing
              </h1>
            </div>

            <div className="matham-intro-flow">
              <div
                className="matham-intro-image-wrap reveal-item is-from-left"
                style={{ '--reveal-delay': '120ms' }}
              >
                <img
                  src="/images/youth-wing-inner.webp"
                  alt="Youth Wing"
                  className="matham-intro-image youth-wing-image"
                />
              </div>
              <div
                className="matham-intro-text reveal-item is-from-right"
                style={{ '--reveal-delay': '280ms' }}
              >
                {PARAGRAPHS.map((text) => (
                  <p key={text.slice(0, 32)}>{text}</p>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ActionCardsSection />
        </div>
      </main>

      <Footer />
    </div>
  );
}

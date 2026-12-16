import React from 'react';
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

const RELATED_TEMPLES = [
  {
    title: 'Sri Shirdi Sai Baba Temple',
    image: '/images/sri-shirdi-sai-baba-temple.webp',
    description:
      'Sri Shirdi Sai Baba idol of 4.5" in height placed on a pedestal of about 1.5" in height majestically graces the devotees ...',
    href: '#',
  },
  {
    title: 'Sri Siddars',
    image: '/images/palani-siddars.webp',
    description:
      'Sacred shrine dedicated to the Siddars at Om Sharavanabhava Matham, Sreekrishnapuram, Palakkad ...',
    href: '#',
  },
];

export default function SriKalyanaSubramanyaTemplePage() {
  return (
    <div className="app-container">
      <main>
        {/* Section 1: Floating Navbar & Inner Page Banner */}
        <HeroSection
          bannerSrc="/images/inner-page-banner-1.webp"
          bannerAlt="Sri Kalyana Subramanya Temple"
        />

        <div className="matham-page-content">
          {/* Breadcrumb */}
          <nav className="matham-breadcrumb" aria-label="Breadcrumb">
            <a href="/" className="matham-breadcrumb-link">
              Home
            </a>
            <span className="matham-breadcrumb-sep">&gt;</span>
            <span>Temples</span>
            <span className="matham-breadcrumb-sep">&gt;</span>
            <span className="matham-breadcrumb-current">Sri Kalyana Subramanya Temple</span>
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
              <h1 className="matham-page-title font-serif-heading">
                SRI KALYANA SUBRAMANYA TEMPLE
              </h1>
              <p className="matham-intro-text">
                As Per Sri Babaji&apos;s Sankalpa, the first temple for Sri Subrahmanya (Lord
                Murugan) was constructed at the ashram premises in Sreekrishnapuram, Palakkad
                district on 29th January 2011.
              </p>
              <a href="#" className="matham-mantapam-btn">
                Book a pooja online
              </a>
            </div>

            <div className="row">
              <div className="col-12 col-md-6">
                <div className="matham-intro-image-wrap">
                  <img
                    src="/images/sri-kalyana-subramanya-temple.webp"
                    alt="Sri Kalyana Subramanya Temple"
                    className="matham-intro-image"
                  />
                </div>
              </div>
              <div className="col-12 col-md-6">
                <div className="matham-intro-text">
                  <p>
                    From the rear end of Saraswathi Mantapam, the staircase leads to the Sri
                    Kalyana Subrahmanya Temple. There are 18 special steps adorned with brass
                    plates, akin to Sri Shabarimalai Ayyappan Temple.
                  </p>
                  <p>
                    Despite the definite signs of divinity (always absorbed in prayers and helping
                    others, snakes would frequent His cradle), he displayed after his birth, he was
                    often the cruel victim of ignorance of people who failed to understand,
                    appreciate or acknowledge his real identity. He was born self-realized: fully
                    aware of his divinity.
                  </p>
                </div>
              </div>
            </div>

            <div className="matham-intro-text">
              <p>
                The presiding deity Sri Kalyana Subrahmanya is the replica of Sri Tiruparakundram
                Subramanya, which is Lord Subrahmanya being married to Sri Devasena by Sri Narada
                Maharishi, witnessed by Sri Aditya (Sun) and Sri Soma (Moon). A 3 Dimensional mural
                depicts the scene of the marriage behind the idols in the sanctum sanctorum.
              </p>
              <p>
                The sanctum sanctorum houses Sri Shanmugha Subrahmanya (six-faced) mounted on a
                peacock, flanked on either side His consorts Sri Valli and Sri Devasena. An idol of
                Lord Ganapathi and Sri Bhuvaneshwari is consecrated in the same sanctum sanctorum to
                the right and left of Sri Subramanya idol, respectively.
              </p>
              <p>
                This temple is very unique in architecture, as it is a cylindrical shape with a
                pyramid-shaped dome supported on a circular base. The 3-dimensional relief work on
                the dome emulates a thousand-petaled lotus. On the cylindrical wall, each temple of
                Lord Murugan is depicted starting with Tiruchendur, Palani, Swami Malai,
                Thiruthani, and Pazhamudhircholai.
              </p>
              <p>
                It is very special to place your horoscope at the feet of Lord Subrahmanya in this
                temple on a full moon day and come back after 40 days to collect your horoscope. A
                lot of auspicious incidents will occur in your life after this Pooja.
              </p>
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

          {/* Chanting & Download Banner Row */}
          <section className="matham-media-section" aria-label="Chanting and Downloads">
            <div className="row">
              <div className="col-12 col-md-8">
                <a href="#" className="matham-media-card">
                  <img
                    src="/images/Sri Babaji chanting  Sri Subrahmanya  Ashtothara.webp"
                    alt="Sri Babaji Chanting Sri Subrahmanya Ashtothara"
                    className="matham-media-img"
                  />
                </a>
              </div>
              <div className="col-12 col-md-4">
                <a href="#" className="matham-media-card">
                  <img
                    src="/images/download Sri Sharavana Baba Ashtothram.webp"
                    alt="Download Sri Sharavana Baba Ashtothram"
                    className="matham-media-img"
                  />
                </a>
              </div>
            </div>
          </section>

          {/* Related Temples 2-Column Section */}
          <section className="matham-mantapam-section" aria-label="Related Temples">
            <div className="row">
              {RELATED_TEMPLES.map((item) => (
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

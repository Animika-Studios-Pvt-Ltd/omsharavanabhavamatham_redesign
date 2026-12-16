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
    title: 'Sri Kalyana Subrahmanya Temple',
    image: '/images/sri-kalyana-subramanya-temple.webp',
    description:
      'From the rear end of Saraswathi Mantapam, the staircase leads to the Sri Kalyana Subrahmanya Temple. There are ...',
    href: '#',
  },
  {
    title: 'Sri Shirdi Sai Baba Temple',
    image: '/images/sri-shirdi-sai-baba-temple.webp',
    description:
      'Sri Shirdi Sai Baba idol of 4.5" in height placed on a pedestal of about 1.5" in height majestically graces the devotees ...',
    href: '#',
  },
];

export default function SriMahaGanapathiTemplePage() {
  return (
    <div className="app-container">
      <main>
        {/* Section 1: Floating Navbar & Inner Page Banner */}
        <HeroSection
          bannerSrc="/images/inner-page-banner-1.webp?v=2"
          useCurveMask
          bannerAlt="Sri Maha Ganapathi Temple"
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
            <span className="matham-breadcrumb-current">Sri Maha Ganapathi Temple</span>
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
              <h1 className="matham-page-title font-serif-heading">SRI MAHA GANAPATHI TEMPLE</h1>
              <p className="matham-intro-text">
                The entrance of Sri Ganapathi Mantapam (Hall) at the ashram in Sreekrishnapuram,
                Palakkad district, houses the beautiful temple of Sri Maha Ganapathi, facing
                eastward looking towards the lush green paddy fields and plantain plantations.
              </p>
              <a href="#" className="matham-mantapam-btn">
                Book a pooja online
              </a>
            </div>

            <div className="row">
              <div className="col-12 col-md-6">
                <div className="matham-intro-image-wrap">
                  <img
                    src="/images/sri-maha-ganapathi-temple.webp"
                    alt="Sri Maha Ganapathi Temple"
                    className="matham-intro-image"
                  />
                </div>
              </div>
              <div className="col-12 col-md-6">
                <div className="matham-intro-text">
                  <p>
                    This temple is at the entrance of the Saraswathi Mantapam and Lakshmi Mantapam,
                    enabling devotees to offer their respects to Sri Maha Ganapathi first before
                    visiting other temples or attending to any service.
                  </p>
                  <p>
                    Devotees who enter the Mantapam first offer their obeisance to Sri Maha
                    Ganapathi, and break coconuts in front of the altar with a prayer to fulfill
                    their desires or to thank God for having fulfilled their desires.
                  </p>
                  <p>
                    A large Uruli (traditional Kerala vessel) is placed in front of the temple,
                    enabling devotees to put their offerings into the vessel. People offer grains,
                    fruits, vegetables, agro-products, which is used to make Prasadam for God and
                    then distributed to the devotees.
                  </p>
                </div>
              </div>
            </div>

            <div className="matham-intro-text">
              <p>
                Sri Maha Ganapathi is the Kshethra Paalaka - the one who is the caretaker of the
                temple, devotees, and its premises. It is important to offer prayers to Sri Maha
                Ganapathi first, as Lord Ganapathi would clear all the obstacles and enables one to
                offer prayers without any hindrances.
              </p>
              <p>
                If you wish to perform a Pooja at the Sri Maha Ganapathi Temple on your birthday,
                wedding anniversary, your parent&apos;s birthday, children&apos;s birthday, on
                auspicious days, kindly click on this link to book the Pooja online.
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

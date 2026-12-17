import React from 'react';
import Navbar from './Navbar';
import './HeroSection.css';

export default function HeroSection({
  bannerSrc = '/images/hero-temple.webp?v=4',
  bannerAlt = 'Palakkad Ashram Temple',
  /** Apply the shared stepped curve mask (inner pages / design 2) */
  useCurveMask = false,
}) {
  return (
    <section className={`hero-section${useCurveMask ? ' is-inner' : ''}`}>
      <div className="hero-banner">
        <Navbar />
        <div className={`hero-banner-frame${useCurveMask ? ' is-curved' : ''}`}>
          <div className="hero-banner-media">
            <img
              src={bannerSrc}
              alt={bannerAlt}
              className={`hero-banner-img${useCurveMask ? ' is-curved' : ''}`}
            />

            {/* Nuevio-style stepped corner entrance (home banner only) */}
            {!useCurveMask && (
              <div className="hero-banner-steps" aria-hidden="true">
                <div className="hero-banner-steps-side is-left">
                  <span className="hero-banner-step is-short is-from-left" />
                  <span className="hero-banner-step is-long is-from-left" />
                </div>
                <div className="hero-banner-steps-side is-right">
                  <span className="hero-banner-step is-short is-from-right" />
                  <span className="hero-banner-step is-long is-from-right" />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="hero-motif-wrapper">
        <img
          src="/images/motif.webp"
          alt="Sacred Vel and Naga Motif"
          className="hero-motif-img"
        />
      </div>
    </section>
  );
}

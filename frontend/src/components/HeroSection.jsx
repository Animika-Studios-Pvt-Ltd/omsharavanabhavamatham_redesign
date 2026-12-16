import React from 'react';
import Navbar from './Navbar';
import './HeroSection.css';

export default function HeroSection({
  bannerSrc = '/images/banner.webp',
  bannerAlt = 'Palakkad Ashram Temple',
  /** Apply the shared stepped curve mask (inner pages / design 2) */
  useCurveMask = false,
}) {
  return (
    <section className={`hero-section${useCurveMask ? ' is-inner' : ''}`}>
      <div className="hero-banner">
        <Navbar />
        <div className={`hero-banner-frame${useCurveMask ? ' is-curved' : ''}`}>
          <img
            src={bannerSrc}
            alt={bannerAlt}
            className={`hero-banner-img${useCurveMask ? ' is-curved' : ''}`}
          />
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

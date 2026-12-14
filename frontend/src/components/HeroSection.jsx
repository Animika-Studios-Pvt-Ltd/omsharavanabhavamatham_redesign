import React from 'react';
import Navbar from './Navbar';
import './HeroSection.css';

export default function HeroSection() {
  return (
    <section className="hero-section">
      {/* Hero Banner with floating Navbar inside */}
      <div className="hero-banner">
        <Navbar />
        <img
          src="/images/banner.webp"
          alt="Palakkad Ashram Temple"
          className="hero-banner-img"
        />
      </div>

      {/* Centered Golden Motif overlapping the bottom edge */}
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

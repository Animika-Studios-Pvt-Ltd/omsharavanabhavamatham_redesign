import React from 'react';
import './BabajiSection.css';

export default function BabajiSection() {
  return (
    <section id="babaji" className="container babaji-section">
      {/* Babaji Portrait */}
      <div className="babaji-portrait-wrapper">
        <img
          src="/images/babaji.webp"
          alt="Sri Sharavana Baba"
          className="babaji-portrait-img"
        />
      </div>

      {/* Small Golden Motif Divider */}
      <div className="babaji-motif-wrapper">
        <img
          src="/images/motif-1.webp"
          alt=""
          aria-hidden="true"
          className="babaji-motif-img"
        />
      </div>

      {/* Section Heading */}
      <h2 className="babaji-heading font-serif-heading">
        SRI SHARAVANA BABA
      </h2>

      {/* Bio Paragraph */}
      <p className="babaji-bio">
        Babaji was born to a humble family in the village of Sreekrishnapuram, Kerala.
        Swami Murali Krishna is the eighth child of Smt. Lakshmi Ammal and the late
        Sri Krishnankutty Gupthan. Despite the definite signs of divinity
      </p>

      {/* Read More Button */}
      <div className="babaji-btn-wrapper">
        <a
          href="#babaji-details"
          className="btn babaji-btn"
        >
          Read More
        </a>
      </div>
    </section>
  );
}

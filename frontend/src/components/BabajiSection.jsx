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
        Sri Sharavana Baba is a spiritual master and humanitarian whose life and teachings
        inspire countless devotees across the world. Through the Shree Sharavana Baba Foundation
        and its Ashrams, Babaji guides seekers on the path of devotion, selfless service, and
        inner awakening.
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

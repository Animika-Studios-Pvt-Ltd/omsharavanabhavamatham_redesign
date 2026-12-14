import React from 'react';
import './ServicesSection.css';

const SERVICES = [
  {
    title: 'Book a Pooja',
    image: '/images/Book a Pooja.webp',
    href: '#book-pooja',
  },
  {
    title: 'Donate for a Cause',
    image: '/images/Donate for a Cause.webp',
    href: '#donate',
  },
  {
    title: 'Devotee Experiences',
    image: '/images/Devotee Experiences.webp',
    href: '#devotee-experiences',
  },
];

export default function ServicesSection() {
  return (
    <section className="services-section container" aria-label="Services and Offerings">
      {/* Top Centered Golden Motif */}
      <div className="services-motif-wrapper">
        <img
          src="/images/motif-3.webp"
          alt=""
          aria-hidden="true"
          className="services-motif-img"
        />
      </div>

      {/* 3-Column Cards */}
      <div className="row services-grid">
        {SERVICES.map((item) => (
          <div key={item.title} className="col-md-4 services-card">
            <img
              src={item.image}
              alt={item.title}
              className="services-card-img"
            />
            <h3 className="services-card-title">{item.title}</h3>
            <a href={item.href} className="btn services-card-btn">
              Read More
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

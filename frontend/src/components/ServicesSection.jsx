import React, { useEffect, useRef, useState } from 'react';
import './ServicesSection.css';

const SERVICES = [
  {
    title: 'Book a Pooja',
    image: '/images/Book a Pooja.webp',
    href: '/pooja',
  },
  {
    title: 'Donate for a Cause',
    image: '/images/Donate for a Cause.webp',
    href: '/social-impact',
  },
  {
    title: 'Devotee Experiences',
    image: '/images/Devotee Experiences.webp',
    href: '/devotees-experience',
  },
];

export default function ServicesSection() {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25, rootMargin: '0px 0px -10% 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`services-section container${inView ? ' is-in-view' : ''}`}
      aria-label="Services and Offerings"
    >
      {/* Top Centered Golden Motif (outside clipped panel) */}
      <div className="services-motif-wrapper">
        <img
          src="/images/motif-3.webp"
          alt=""
          aria-hidden="true"
          className="services-motif-img"
        />
      </div>

      <div className="services-panel">
        {/* Nuevio-style stepped top — animates when section is in view */}
        <div className="services-steps is-top" aria-hidden="true">
          <div className="services-steps-side is-left">
            <span className="services-step is-long is-from-left" />
            <span className="services-step is-short is-from-left" />
          </div>
          <div className="services-steps-side is-right">
            <span className="services-step is-long is-from-right" />
            <span className="services-step is-short is-from-right" />
          </div>
        </div>

        {/* 3-Column Cards — stagger in when section loads into view */}
        <div className="row services-grid">
          {SERVICES.map((item, index) => (
            <div
              key={item.title}
              className="col-md-4 services-card"
              style={{ '--card-index': index }}
            >
              <img
                src={item.image}
                alt={item.title}
                className="services-card-img"
              />
              <h3 className="services-card-title">{item.title}</h3>
              <a href={item.href} className="services-card-btn">
                <span className="services-card-btn-fill" aria-hidden="true" />
                <span className="services-card-btn-label">Read More</span>
              </a>
            </div>
          ))}
        </div>

        {/* Nuevio-style stepped bottom — animates when section is in view */}
        <div className="services-steps is-bottom" aria-hidden="true">
          <div className="services-steps-side is-left">
            <span className="services-step is-short is-from-left" />
            <span className="services-step is-long is-from-left" />
          </div>
          <div className="services-steps-side is-right">
            <span className="services-step is-short is-from-right" />
            <span className="services-step is-long is-from-right" />
          </div>
        </div>
      </div>
    </section>
  );
}

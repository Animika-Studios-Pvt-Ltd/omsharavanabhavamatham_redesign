import React, { useEffect, useRef, useState } from 'react';
import './ActionCardsSection.css';

export const DEFAULT_ACTION_CARDS = [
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
    title: 'Become a Volunteer',
    image: '/images/Become a Volunteer.webp',
    href: '/become-a-volunteer',
  },
  {
    title: 'Youth Wing',
    image: '/images/Youth Wing.webp',
    href: '/youth-wing',
  },
];

function Steps({ position }) {
  const isTop = position === 'top';
  return (
    <div className={`action-cards-steps is-${position}`} aria-hidden="true">
      <div className="action-cards-steps-side is-left">
        {isTop ? (
          <>
            <span className="action-cards-step is-long is-from-left" />
            <span className="action-cards-step is-short is-from-left" />
          </>
        ) : (
          <>
            <span className="action-cards-step is-short is-from-left" />
            <span className="action-cards-step is-long is-from-left" />
          </>
        )}
      </div>
      <div className="action-cards-steps-side is-right">
        {isTop ? (
          <>
            <span className="action-cards-step is-long is-from-right" />
            <span className="action-cards-step is-short is-from-right" />
          </>
        ) : (
          <>
            <span className="action-cards-step is-short is-from-right" />
            <span className="action-cards-step is-long is-from-right" />
          </>
        )}
      </div>
    </div>
  );
}

export default function ActionCardsSection({ cards = DEFAULT_ACTION_CARDS }) {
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
      className={`action-cards-section${inView ? ' is-in-view' : ''}`}
      aria-label="Quick Actions"
    >
      <div className="action-cards-panel">
        <Steps position="top" />

        <div className="row action-cards-grid">
          {cards.map((card, index) => (
            <div
              key={card.title}
              className="col-12 col-sm-6 col-lg-3"
              style={{ '--card-index': index }}
            >
              <div className="action-cards-item">
                <img src={card.image} alt={card.title} className="action-cards-img" />
                <h2 className="action-cards-title">{card.title}</h2>
                <a href={card.href} className="action-cards-btn">
                  <span className="action-cards-btn-fill" aria-hidden="true" />
                  <span className="action-cards-btn-label">Read More</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        <Steps position="bottom" />
      </div>
    </section>
  );
}

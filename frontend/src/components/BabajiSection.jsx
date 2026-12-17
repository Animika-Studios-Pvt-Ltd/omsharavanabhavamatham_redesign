import React, { useEffect, useRef } from 'react';
import ScrollReveal from './ScrollReveal';
import './BabajiSection.css';

// Lotus opens while the wrapper travels from 20% to 50% of its pass through the viewport.
const OPEN_START = 0.2;
const OPEN_END = 0.5;

export default function BabajiSection() {
  const lotusRef = useRef(null);

  useEffect(() => {
    const el = lotusRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = (vh - rect.top) / (vh + rect.height);
      const open = Math.min(Math.max((progress - OPEN_START) / (OPEN_END - OPEN_START), 0), 1);
      el.style.setProperty('--lotus-open', open.toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section id="babaji" className="container babaji-section" aria-labelledby="babaji-heading">
      {/* Babaji portrait framed by layered lotus petals */}
      <div className="babaji-portrait-wrapper" ref={lotusRef}>
        <img
          src="/images/p3.webp"
          alt=""
          aria-hidden="true"
          className="babaji-petal babaji-petal-outer-left"
        />
        <img
          src="/images/p3.webp"
          alt=""
          aria-hidden="true"
          className="babaji-petal babaji-petal-outer-right"
        />
        <img
          src="/images/p2.webp"
          alt=""
          aria-hidden="true"
          className="babaji-petal babaji-petal-inner-left"
        />
        <img
          src="/images/p2.webp"
          alt=""
          aria-hidden="true"
          className="babaji-petal babaji-petal-inner-right"
        />
        <img
          src="/images/p1.webp"
          alt=""
          aria-hidden="true"
          className="babaji-petal babaji-petal-center"
        />
        <img
          src="/images/babaji.webp"
          alt="Sri Sharavana Baba"
          className="babaji-portrait-img"
        />
      </div>

      <ScrollReveal className="babaji-copy-reveal">
        <div className="babaji-motif-wrapper reveal-item" style={{ '--reveal-delay': '0ms' }}>
          <img
            src="/images/motif-1.webp"
            alt=""
            aria-hidden="true"
            className="babaji-motif-img"
          />
        </div>

        <h2 id="babaji-heading" className="babaji-heading reveal-item" style={{ '--reveal-delay': '220ms' }}>
          SRI SHARAVANA BABA
        </h2>

        <p className="babaji-bio reveal-item" style={{ '--reveal-delay': '450ms' }}>
          Babaji was born to a humble family in the village of Sreekrishnapuram, Kerala.
          Swami Murali Krishna is the eighth child of Smt. Lakshmi Ammal and the late
          Sri Krishnankutty Gupthan. Despite the definite signs of divinity
        </p>

        <div className="babaji-btn-wrapper reveal-item" style={{ '--reveal-delay': '700ms' }}>
          <a href="#babaji-details" className="babaji-btn">
            Read More
          </a>
        </div>
      </ScrollReveal>
    </section>
  );
}

import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrollReveal from './ScrollReveal';
import './HowToGetHereSection.css';

gsap.registerPlugin(ScrollTrigger);

const TRANSPORT_OPTIONS = [
  {
    title: 'Air',
    image: '/images/Air.webp',
    lines: ['Nearest Airports', 'Kozhikode', 'Coimbatore', 'Kochi'],
  },
  {
    title: 'Rail',
    image: '/images/Rail.webp',
    lines: ['Nearest', 'Railway Station', 'Palakkad'],
  },
  {
    title: 'Bus',
    image: '/images/Bus.webp',
    lines: [
      'From Bengaluru - 413 km',
      'From Chennai - 575 km',
      'From Coimbatore - 54 km',
    ],
  },
];

export default function HowToGetHereSection() {
  const mapSceneRef = useRef(null);
  const mapImgRef = useRef(null);

  useLayoutEffect(() => {
    const scene = mapSceneRef.current;
    const mapImg = mapImgRef.current;
    if (!scene || !mapImg) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(mapImg, { filter: 'grayscale(0)' });
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.set(mapImg, { filter: 'grayscale(1)' });

      gsap.to(mapImg, {
        filter: 'grayscale(0)',
        ease: 'none',
        scrollTrigger: {
          trigger: scene,
          start: 'top 78%',
          end: 'center 38%',
          scrub: 0.7,
        },
      });
    }, scene);

    return () => ctx.revert();
  }, []);

  return (
    <section className="container how-to-get-section" aria-label="How To Get Here">
      <ScrollReveal>
        <img
          src="/images/motif-2.webp"
          alt=""
          aria-hidden="true"
          className="how-to-get-motif reveal-item"
          style={{ '--reveal-delay': '0ms' }}
        />
        <h2
          className="how-to-get-heading reveal-item"
          style={{ '--reveal-delay': '220ms' }}
        >
          HOW TO GET HERE
        </h2>

        <div
          className="how-to-get-card reveal-item"
          style={{ '--reveal-delay': '450ms' }}
        >
          <div className="row">
            {TRANSPORT_OPTIONS.map((item) => (
              <div key={item.title} className="col-md-4 how-to-get-item">
                <div className="how-to-get-left">
                  <h3 className="how-to-get-title">{item.title}</h3>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="how-to-get-icon"
                  />
                </div>
                <div className="how-to-get-lines">
                  {item.lines.map((line) => (
                    <p key={line} className="how-to-get-desc">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="how-to-get-btn-wrapper">
            <a href="#directions" className="btn how-to-get-btn">
              Read More
            </a>
          </div>
        </div>

        <div
          className="how-to-get-map-wrapper reveal-item"
          style={{ '--reveal-delay': '700ms' }}
        >
          <div className="how-to-get-map-scene" ref={mapSceneRef}>
            <img
              ref={mapImgRef}
              src="/images/map copy.webp"
              alt="Palakkad Ashram Location Map"
              className="how-to-get-map-img"
            />
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}

import React, { useEffect, useRef, useState } from 'react';
import HeroSection from '../components/HeroSection';
import Footer from '../components/Footer';
import './OmSharvanabhavaMathamPage.css';
import './AshramsCentresPage.css';

const FALLBACK_IMAGE = '/images/Palakkad.webp';

const LOCATIONS = [
  {
    name: 'UK',
    image: '/images/London.webp',
    box: { left: 44.5, top: 29.85, width: 2.0, height: 3.3 },
    dot: { x: 45.38, y: 32.43, tone: 'brown' },
  },
  {
    name: 'Germany',
    image: '/images/germany.webp',
    box: { left: 48.0, top: 32.55, width: 6.1, height: 2.3 },
    dot: { x: 48.53, y: 33.75, tone: 'brown' },
  },
  {
    name: 'France',
    image: '/images/france.webp',
    box: { left: 41.7, top: 36.25, width: 4.8, height: 1.9 },
    dot: { x: 45.94, y: 37.35, tone: 'brown' },
  },
  {
    name: 'Switzerland',
    image: FALLBACK_IMAGE,
    box: { left: 47.4, top: 35.45, width: 7.4, height: 2.0 },
    dot: { x: 47.89, y: 36.4, tone: 'brown' },
  },
  {
    name: 'UAE',
    image: FALLBACK_IMAGE,
    box: { left: 58.05, top: 47.55, width: 3.5, height: 1.95 },
    dot: { x: 61.01, y: 48.77, tone: 'brown' },
  },
  {
    name: 'Mauritius',
    image: FALLBACK_IMAGE,
    box: { left: 61.5, top: 71.6, width: 6.25, height: 2.0 },
    dot: { x: 62.07, y: 72.74, tone: 'brown' },
  },
  {
    name: 'Malaysia',
    image: FALLBACK_IMAGE,
    box: { left: 75.35, top: 58.45, width: 5.8, height: 2.55 },
    dot: { x: 75.9, y: 60.28, tone: 'brown' },
  },
  {
    name: 'Singapore',
    image: FALLBACK_IMAGE,
    box: { left: 73.7, top: 61.5, width: 5.7, height: 3.35 },
    dot: { x: 76.84, y: 62.23, tone: 'brown' },
  },
  {
    name: 'Sri Lanka',
    image: FALLBACK_IMAGE,
    box: { left: 67.35, top: 59.1, width: 5.5, height: 2.85 },
    dot: { x: 69.78, y: 59.59, tone: 'brown' },
  },
  {
    name: 'Mumbai',
    image: FALLBACK_IMAGE,
    box: { left: 62.1, top: 51.55, width: 4.7, height: 1.85 },
    dot: { x: 66.86, y: 52.93, tone: 'teal' },
  },
  {
    name: 'Bengaluru',
    image: '/images/Bengaluru.webp',
    box: { left: 68.05, top: 50.85, width: 5.55, height: 1.95 },
    dot: { x: 68.48, y: 53.65, tone: 'teal' },
  },
  {
    name: 'Chennai',
    image: FALLBACK_IMAGE,
    box: { left: 69.3, top: 52.9, width: 4.6, height: 1.85 },
    dot: { x: 69.2, y: 54.87, tone: 'teal' },
  },
  {
    name: 'Palakkad',
    image: '/images/Palakkad.webp',
    box: { left: 62.1, top: 53.95, width: 4.95, height: 1.75 },
    dot: { x: 67.6, y: 55.44, tone: 'orange' },
  },
  {
    name: 'Palani',
    image: FALLBACK_IMAGE,
    box: { left: 69.25, top: 55.25, width: 3.55, height: 1.85 },
    dot: { x: 68.78, y: 56.52, tone: 'teal' },
  },
  {
    name: 'Kozhikode',
    image: '/images/Kozhikode.webp',
    box: { left: 61.65, top: 56.1, width: 5.7, height: 1.75 },
    dot: { x: 67.89, y: 56.51, tone: 'teal' },
  },
  {
    name: 'Mayiladum Kunnu',
    image: '/images/Mayiladum Kunnu.webp',
    box: { left: 58.8, top: 58.4, width: 9.35, height: 2.45 },
    dot: { x: 68.18, y: 57.73, tone: 'teal' },
  },
];

function getPopoverStyle(box) {
  const cx = box.left + box.width / 2;
  const cy = box.top + box.height / 2;
  const showAbove = cy > 50;

  // Keep popover anchored neatly without overflowing the map edges
  let left = `${cx}%`;
  let right;
  let translateX = '-50%';

  if (cx > 68) {
    left = undefined;
    right = `${Math.max(1, 100 - (box.left + box.width))}%`;
    translateX = '0%';
  } else if (cx < 20) {
    left = `${Math.max(1, box.left)}%`;
    translateX = '0%';
  }

  return {
    left,
    right,
    top: showAbove ? undefined : `${box.top + box.height + 1.4}%`,
    bottom: showAbove ? `${100 - box.top + 1.4}%` : undefined,
    '--popover-tx': translateX,
  };
}

export default function AshramsCentresPage() {
  const [activeLocation, setActiveLocation] = useState(null);
  const stageRef = useRef(null);

  useEffect(() => {
    if (!activeLocation) return undefined;

    const handleOutside = (event) => {
      if (stageRef.current && !stageRef.current.contains(event.target)) {
        setActiveLocation(null);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveLocation(null);
      }
    };

    document.addEventListener('pointerdown', handleOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handleOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeLocation]);

  return (
    <div className="app-container">
      <main>
        <HeroSection
          bannerSrc="/images/inner-page-banner-1.webp?v=3"
          bannerAlt="Ashrams and Centres"
          useCurveMask
        />

        <div className="container matham-page-content ashrams-page-content">
          <nav className="matham-breadcrumb" aria-label="Breadcrumb">
            <a href="/" className="matham-breadcrumb-link">
              Home
            </a>
            <span className="matham-breadcrumb-sep">&gt;</span>
            <span className="matham-breadcrumb-current">Ashrams &amp; Centres</span>
          </nav>

          <section className="ashrams-section" aria-label="Ashrams and Centres">
            <div className="matham-heading-wrap">
              <img
                src="/images/motif-1.webp"
                alt=""
                aria-hidden="true"
                className="matham-heading-motif"
              />
              <h1 className="matham-page-title">ASHRAMS &amp; CENTRES</h1>
            </div>

            <div className="ashrams-map-wrap">
              <div
                className="ashrams-map-stage"
                ref={stageRef}
                onMouseLeave={() => setActiveLocation(null)}
              >
                <img
                  src="/images/Map.webp"
                  alt="World map showing Shree Sharavana Baba Ashrams and Centres"
                  className="ashrams-world-map"
                />
                {LOCATIONS.map((location, index) => {
                  const isActive = activeLocation?.name === location.name;
                  const delay = `${(index % 4) * 0.28}s`;
                  return (
                    <React.Fragment key={location.name}>
                      <span
                        className={`ashrams-map-dot is-${location.dot.tone}${isActive ? ' is-active' : ''}`}
                        style={{
                          left: `${location.dot.x}%`,
                          top: `${location.dot.y}%`,
                          '--blink-delay': delay,
                        }}
                        aria-hidden="true"
                      />
                      <button
                        type="button"
                        className={`ashrams-map-hotspot${isActive ? ' is-active' : ''}`}
                        style={{
                          left: `${location.box.left}%`,
                          top: `${location.box.top}%`,
                          width: `${location.box.width}%`,
                          height: `${location.box.height}%`,
                        }}
                        onMouseEnter={() => setActiveLocation(location)}
                        onFocus={() => setActiveLocation(location)}
                        onBlur={() => setActiveLocation(null)}
                        onClick={() =>
                          setActiveLocation((curr) =>
                            curr?.name === location.name ? null : location
                          )
                        }
                        aria-label={location.name}
                      />
                    </React.Fragment>
                  );
                })}

                {activeLocation && (
                  <div
                    className="ashrams-hover-card"
                    style={getPopoverStyle(activeLocation.box)}
                    role="tooltip"
                    aria-live="polite"
                  >
                    <div className="ashrams-hover-img-wrap">
                      <img
                        src={activeLocation.image}
                        alt={activeLocation.name}
                        className="ashrams-hover-img"
                      />
                    </div>
                    <div className="ashrams-hover-title">{activeLocation.name}</div>
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

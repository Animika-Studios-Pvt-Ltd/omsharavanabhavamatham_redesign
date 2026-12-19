import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import Footer from '../components/Footer';
import ActionCardsSection from '../components/ActionCardsSection';
import ScrollReveal from '../components/ScrollReveal';
import MorphSlider from '../components/MorphSlider';
import { SIDDARS_LIST } from '../data/siddarsData';
import './OmSharvanabhavaMathamPage.css';
import './SriSiddarsPage.css';

const AUTO_SCROLL_MS = 6000;

export default function SriSiddarsPage() {
  const bandRef = useRef(null);
  const sliderApiRef = useRef(null);
  const sliderStartIndexRef = useRef(0);
  const indexRef = useRef(0);
  const [index, setIndex] = useState(0);
  indexRef.current = index;
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [focusInside, setFocusInside] = useState(false);
  const [inView, setInView] = useState(false);
  const [sliderReady, setSliderReady] = useState(false);
  const current = SIDDARS_LIST[index];

  const morphItems = useMemo(
    () =>
      SIDDARS_LIST.map((siddha) => ({
        image: siddha.image,
        caption: siddha.name,
      })),
    [],
  );

  const prev = () => {
    if (sliderApiRef.current) sliderApiRef.current.prev();
    else setIndex((i) => (i === 0 ? SIDDARS_LIST.length - 1 : i - 1));
  };
  const next = () => {
    if (sliderApiRef.current) sliderApiRef.current.next();
    else setIndex((i) => (i === SIDDARS_LIST.length - 1 ? 0 : i + 1));
  };

  useEffect(() => {
    const el = bandRef.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) {
          setSliderReady((ready) => {
            if (!ready) sliderStartIndexRef.current = indexRef.current;
            return true;
          });
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || paused || hovering || focusInside) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const id = window.setTimeout(() => {
      if (sliderApiRef.current) sliderApiRef.current.next();
      else setIndex((i) => (i === SIDDARS_LIST.length - 1 ? 0 : i + 1));
    }, AUTO_SCROLL_MS);

    return () => window.clearTimeout(id);
  }, [inView, paused, hovering, focusInside, index, sliderReady]);

  return (
    <div className="app-container siddars-page">
      <main>
        <HeroSection
          bannerSrc="/images/siddar-banner-1.webp"
          bannerAlt="Sri Siddars"
          useCurveMask
        />

        <div className="container matham-page-content siddars-intro-content">
          <nav className="matham-breadcrumb" aria-label="Breadcrumb">
            <a href="/" className="matham-breadcrumb-link">
              Home
            </a>
            <span className="matham-breadcrumb-sep">&gt;</span>
            <span className="matham-breadcrumb-mid">Temples</span>
            <span className="matham-breadcrumb-sep matham-breadcrumb-mid">&gt;</span>
            <span className="matham-breadcrumb-current">Sri Siddars</span>
          </nav>

          <ScrollReveal
            as="section"
            className="matham-intro-section siddars-intro-section"
            threshold={0.18}
          >
            <div
              className="matham-heading-wrap reveal-item"
              style={{ '--reveal-delay': '0ms' }}
            >
              <img
                src="/images/motif-1.webp"
                alt=""
                aria-hidden="true"
                className="matham-heading-motif"
              />
              <h1 className="matham-page-title font-serif-heading">SRI SIDDARS</h1>
            </div>

            <div
              className="siddars-emblem-wrap reveal-item"
              style={{ '--reveal-delay': '120ms' }}
            >
              <div className="siddars-teardrop">
                <img src="/images/siddar.webp" alt="Sri Siddars" className="siddars-teardrop-img" />
              </div>
            </div>

            <div
              className="siddars-intro-copy reveal-item"
              style={{ '--reveal-delay': '280ms' }}
            >
              <p>
                Inside the Sri Shirdi Sai Baba Temple, idols of 18 Siddars (great saints) have been
                consecrated. Each of these 18 Siddars has lived for hundreds of years conducting
                research on various spheres and documenting in a manner that the future generations
                can decipher and imbibe it.
              </p>
              <p>
                These 18 Siddars are from South India renowned for their contributions to fields of
                science, mathematics, medicine, astronomy, astrology, Yoga, Philosophy, Metaphysics,
                creativity, literature, etc.,
              </p>
              <p>
                Sri Babaji&apos;s Sankalpa was to ensure people remember these great saints and offer
                their respects regularly, as it is with their grace we have been living a good life
                with all comforts. The rich culture, heritage, and wisdom handed down through many
                generations originating from these great saints have to be imbibed and shared with
                the future generations.
              </p>
              <p>The eighteen revered great saints include,</p>
            </div>
          </ScrollReveal>
        </div>

        {/* Full-width Light Teal 18 Siddhas Slider Band */}
        <section
          ref={bandRef}
          className="siddars-slider-band"
          aria-label="18 Yoga Siddhas"
          onFocusCapture={(event) => {
            if (event.target.matches(':focus-visible')) setFocusInside(true);
          }}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setFocusInside(false);
            }
          }}
        >
          <div className="container">
            <ScrollReveal className="row" threshold={0.18}>
              <div
                className="col-12 col-md-4 reveal-item is-fade"
                style={{ '--reveal-delay': '120ms' }}
              >
                <div className="siddars-portrait-wrap">
                  {sliderReady ? (
                    <MorphSlider
                      items={morphItems}
                      startIndex={sliderStartIndexRef.current}
                      transition="melt"
                      intensity={0.55}
                      aberration={0.35}
                      drift={0.25}
                      coverFocus={0}
                      loop
                      radius={14}
                      showCaptions={false}
                      showControls={false}
                      showIndicators={false}
                      onIndexChange={setIndex}
                      sliderApiRef={sliderApiRef}
                    />
                  ) : (
                    <img
                      src={current.image}
                      alt={current.name}
                      className="siddars-portrait-img"
                      width={480}
                      height={640}
                      decoding="async"
                    />
                  )}
                </div>
              </div>
              <div
                className="col-12 col-md-8 reveal-item is-from-right"
                style={{ '--reveal-delay': '280ms' }}
              >
                <div className="siddars-detail-panel">
                  <div className="matham-heading-wrap">
                    <img
                      src="/images/motif-1.webp"
                      alt=""
                      aria-hidden="true"
                      className="matham-heading-motif"
                    />
                    <h2 key={current.heading} className="siddars-name-heading font-serif-heading">
                      {current.heading}
                    </h2>
                  </div>

                  <div key={`${current.name}-table`} className="siddars-table-wrap">
                    <table className="siddars-table">
                      <thead>
                        <tr>
                          <th>Name of Siddha</th>
                          <th>Place of Samadhi</th>
                          <th>Duration of Life</th>
                          <th>Guru</th>
                          <th>Disciples</th>
                          <th>Contributions</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td data-label="Name of Siddha">{current.name}</td>
                          <td data-label="Place of Samadhi">{current.samadhi}</td>
                          <td data-label="Duration of Life">{current.duration}</td>
                          <td data-label="Guru">{current.guru}</td>
                          <td data-label="Disciples">{current.disciples}</td>
                          <td data-label="Contributions">{current.contributions}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <p key={`${current.name}-desc`} className="siddars-desc">
                    {current.description}
                  </p>

                  <div
                    className="siddars-controls"
                    onMouseEnter={() => setHovering(true)}
                    onMouseLeave={() => setHovering(false)}
                  >
                    <button
                      type="button"
                      className="siddars-nav-btn"
                      onClick={prev}
                      aria-label="Previous Siddha"
                    >
                      <ArrowLeft size={16} />
                    </button>
                    <button
                      type="button"
                      className="siddars-nav-btn"
                      onClick={next}
                      aria-label="Next Siddha"
                    >
                      <ArrowRight size={16} />
                    </button>
                    <button
                      type="button"
                      className="siddars-nav-btn"
                      onClick={() => setPaused((value) => !value)}
                      aria-label={paused ? 'Play Siddha auto scroll' : 'Pause Siddha auto scroll'}
                      aria-pressed={paused}
                    >
                      {paused ? <Play size={16} /> : <Pause size={16} />}
                    </button>
                    <span className="siddars-counter">
                      {String(index + 1).padStart(2, '0')} / {SIDDARS_LIST.length}
                    </span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        <div className="container matham-page-content">
          {/* 4-Card Teal Action Banner */}
          <ActionCardsSection />
        </div>
      </main>

      <Footer />
    </div>
  );
}

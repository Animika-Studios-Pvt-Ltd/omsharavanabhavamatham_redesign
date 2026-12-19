import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SOCIAL_IMPACT_PAGES } from '../data/socialImpactData';
import MorphSlider from './MorphSlider';
import './SocialImpactSection.css';

const TOTAL = SOCIAL_IMPACT_PAGES.length;

export default function SocialImpactSection() {
  const sectionRef = useRef(null);
  const sliderApiRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [index, setIndex] = useState(0);
  const [fadeKey, setFadeKey] = useState(0);

  const item = SOCIAL_IMPACT_PAGES[index];

  const morphItems = useMemo(
    () =>
      SOCIAL_IMPACT_PAGES.map((page) => ({
        image: page.image,
        caption: page.title,
      })),
    [],
  );

  const handleIndexChange = (nextIndex) => {
    setIndex(nextIndex);
    setFadeKey((k) => k + 1);
  };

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
      id="social-impact"
      className={`social-impact-section${inView ? ' is-in-view' : ''}`}
      aria-label="Social Impact"
    >
      <div className="social-impact-panel">
        <div className="social-impact-steps is-top" aria-hidden="true">
          <div className="social-impact-steps-side is-left">
            <span className="social-impact-step is-long is-from-left" />
            <span className="social-impact-step is-short is-from-left" />
          </div>
          <div className="social-impact-steps-side is-right">
            <span className="social-impact-step is-long is-from-right" />
            <span className="social-impact-step is-short is-from-right" />
          </div>
        </div>

        <div className="container social-impact-inner">
          <div className="row social-impact-row">
            <div className="col-md-6">
              <div className="social-impact-media">
                {inView ? (
                  <MorphSlider
                    items={morphItems}
                    transition="melt"
                    intensity={0.55}
                    aberration={0.35}
                    drift={0.25}
                    coverFocus={1}
                    autoplay
                    autoplayDelay={4.5}
                    loop
                    radius={16}
                    showCaptions={false}
                    showControls={false}
                    showIndicators
                    onIndexChange={handleIndexChange}
                    sliderApiRef={sliderApiRef}
                  />
                ) : (
                  <img
                    src={item.image}
                    alt={`${item.title} - Social Impact`}
                    className="social-impact-img"
                    width={870}
                    height={547}
                  />
                )}
              </div>
            </div>

            <div className="col-md-6 social-impact-content">
              <h2 className="social-impact-heading font-serif-heading">SOCIAL IMPACT</h2>
              <img
                src="/images/motif-2.webp"
                alt=""
                aria-hidden="true"
                className="social-impact-motif"
              />

              <div className="social-impact-body">
                {SOCIAL_IMPACT_PAGES.map((page, pageIndex) => {
                  const active = pageIndex === index;
                  return (
                    <div
                      key={active ? `copy-${fadeKey}` : page.slug}
                      className={`social-impact-slide${active ? ' is-active' : ''}`}
                      aria-hidden={!active}
                    >
                      <h3
                        className={`social-impact-subheading${
                          active ? ' social-impact-reveal is-title' : ''
                        }`}
                      >
                        {page.title}
                      </h3>
                      <p
                        className={`social-impact-text${
                          active ? ' social-impact-reveal is-text' : ''
                        }`}
                      >
                        {page.paragraphs[0]}
                      </p>
                      <a
                        href={page.slug}
                        className={`btn social-impact-btn${
                          active ? ' social-impact-reveal is-btn' : ''
                        }`}
                        tabIndex={active ? undefined : -1}
                      >
                        Read More
                      </a>
                    </div>
                  );
                })}
              </div>

              <div className="social-impact-controls">
                <button
                  type="button"
                  className="social-impact-nav-btn"
                  onClick={() => sliderApiRef.current?.prev()}
                  aria-label="Previous social impact"
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  type="button"
                  className="social-impact-nav-btn"
                  onClick={() => sliderApiRef.current?.next()}
                  aria-label="Next social impact"
                >
                  <ArrowRight size={16} />
                </button>
                <span className="social-impact-counter" aria-live="polite">
                  {String(index + 1).padStart(2, '0')} / {String(TOTAL).padStart(2, '0')}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="social-impact-steps is-bottom" aria-hidden="true">
          <div className="social-impact-steps-side is-left">
            <span className="social-impact-step is-short is-from-left" />
            <span className="social-impact-step is-long is-from-left" />
          </div>
          <div className="social-impact-steps-side is-right">
            <span className="social-impact-step is-short is-from-right" />
            <span className="social-impact-step is-long is-from-right" />
          </div>
        </div>
      </div>
    </section>
  );
}

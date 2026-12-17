import React, { useEffect, useRef, useState } from 'react';
import './SocialImpactSection.css';

export default function SocialImpactSection() {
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
      id="social-impact"
      className={`social-impact-section${inView ? ' is-in-view' : ''}`}
      aria-label="Social Impact"
    >
      <div className="social-impact-panel">
        {/* Nuevio-style stepped top */}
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
            {/* Left Column: Image */}
            <div className="col-md-6">
              <img
                src="/images/Social Impact.webp"
                alt="Vidya Dhaanam - Social Impact"
                className="social-impact-img"
              />
            </div>

            {/* Right Column: Content */}
            <div className="col-md-6 social-impact-content">
              <h2 className="social-impact-heading font-serif-heading">SOCIAL IMPACT</h2>
              <img
                src="/images/motif-2.webp"
                alt=""
                aria-hidden="true"
                className="social-impact-motif"
              />
              <h3 className="social-impact-subheading">Vidya Dhaanam</h3>
              <p className="social-impact-text">
                Through the Shree Sharavana Baba Foundation, Vidya Dhaanam provides free
                education, books, uniforms, and nutritious meals to underprivileged children,
                empowering young minds with knowledge, values, and hope for a brighter future.
              </p>
              <a href="#social-impact-details" className="btn social-impact-btn">
                Read More
              </a>
            </div>
          </div>
        </div>

        {/* Nuevio-style stepped bottom */}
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

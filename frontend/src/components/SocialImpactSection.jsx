import React from 'react';
import './SocialImpactSection.css';

export default function SocialImpactSection() {
  return (
    <section id="social-impact" className="social-impact-section" aria-label="Social Impact">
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
    </section>
  );
}

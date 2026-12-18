import React from 'react';
import { Facebook } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import './Footer.css';

function YoutubeClassicIcon() {
  return (
    <span className="footer-yt-icon" aria-hidden="true">
      <span>You</span>
      <span className="footer-yt-tube">Tube</span>
    </span>
  );
}

export default function Footer() {
  return (
    <footer className="footer-section">
      {/* Silhouette stays visible — hiding it made a long empty scroll gap */}
      <div className="footer-silhouette-wrapper">
        <img
          src="/images/footer.webp"
          alt="Shree Sharavana Baba Foundation Temple Silhouette"
          className="footer-silhouette-img"
        />
      </div>

      <ScrollReveal
        className="footer-reveal"
        threshold={0.05}
        rootMargin="120px 0px 0px 0px"
      >
        {/* Main Teal Footer Bar */}
        <div className="footer-bar">
          <div className="container">
            <div className="row">
              {/* Column 1 */}
              <div
                className="col-12 col-md-6 col-lg-2 footer-col reveal-item is-from-left"
                style={{ '--reveal-delay': '0ms' }}
              >
                <ul className="footer-links">
                  <li><a href="/sitemap" className="footer-link">Sitemap</a></li>
                  <li><a href="/#media" className="footer-link">Divine Voice</a></li>
                  <li><a href="/babajis-birth" className="footer-link">Sri Sharavana Baba</a></li>
                  <li><a href="/om-sharvanababa-matham" className="footer-link">Matham</a></li>
                  <li><a href="/#how-to-get-here" className="footer-link">Ashrams &amp; Centres</a></li>
                  <li><a href="/sri-maha-ganapathi-temple" className="footer-link">Temples</a></li>
                </ul>
              </div>

              {/* Column 2 */}
              <div
                className="col-12 col-md-6 col-lg-5 footer-col reveal-item is-from-left"
                style={{ '--reveal-delay': '220ms' }}
              >
                <div className="footer-inline-links">
                  <a href="/contact-us" className="footer-link">Contact Us</a>
                  <span className="footer-sep">|</span>
                  <a href="/pooja" className="footer-link">Book a Pooja online</a>
                  <span className="footer-sep">|</span>
                  <a href="/social-impact" className="footer-link">Donate online</a>
                  <span className="footer-sep">|</span>
                  <a href="/become-a-volunteer" className="footer-link">Register</a>
                </div>
                <ul className="footer-links">
                  <li><a href="/social-impact" className="footer-link">Social Impact</a></li>
                  <li><a href="/#news-calendar" className="footer-link">Activities</a></li>
                  <li><a href="/youth-wing" className="footer-link">Youth Wing</a></li>
                </ul>
              </div>

              {/* Column 3 */}
              <div
                className="col-12 col-md-6 col-lg-3 footer-col reveal-item is-from-right"
                style={{ '--reveal-delay': '220ms' }}
              >
                <ul className="footer-links">
                  <li><a href="#disclaimer" className="footer-link">Disclaimer</a></li>
                  <li><a href="#privacy" className="footer-link">Privacy Policy</a></li>
                </ul>
              </div>

              {/* Column 4: Social Icons */}
              <div
                className="col-12 col-md-6 col-lg-2 footer-col reveal-item is-from-right"
                style={{ '--reveal-delay': '320ms' }}
              >
                <div className="footer-social-list">
                  <a
                    href="https://www.facebook.com/sharavanababafoundation"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-link"
                    aria-label="Facebook"
                  >
                    <Facebook size={20} />
                  </a>
                  <a
                    href="https://www.youtube.com/@sharavanababa"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-link"
                    aria-label="YouTube"
                  >
                    <YoutubeClassicIcon />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          className="footer-bottom-bar reveal-item"
          style={{ '--reveal-delay': '280ms' }}
        >
          <div className="container footer-bottom-inner">
            <p className="footer-copyright">
              &copy; 2026 Shree Sharavana Baba Foundation. All Rights Reserved.
            </p>
            <p className="footer-copyright">Design : LUMOS.in</p>
          </div>
        </div>
      </ScrollReveal>
    </footer>
  );
}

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
    <ScrollReveal as="footer" className="footer-section" threshold={0.12}>
      {/* Wrapper keeps reserved height so reveal does not collapse layout / CLS */}
      <div
        className="footer-silhouette-wrapper reveal-item is-fade"
        style={{ '--reveal-delay': '0ms' }}
      >
        <img
          src="/images/footer.webp"
          alt="Shree Sharavana Baba Foundation Temple Silhouette"
          className="footer-silhouette-img"
          width={1920}
          height={303}
          decoding="async"
        />
      </div>

      <div className="footer-bar">
        <div className="container">
          <div className="row">
            <div
              className="col-12 col-md-6 col-lg-2 footer-col reveal-item is-fade"
              style={{ '--reveal-delay': '220ms' }}
            >
              <ul className="footer-links">
                <li><a href="/sitemap" className="footer-link">Sitemap</a></li>
                <li><a href="/babajis-birth" className="footer-link">Sri Sharavana Baba</a></li>
                <li><a href="/om-sharvanababa-matham" className="footer-link">Matham</a></li>
                <li><a href="/ashrams-and-centres" className="footer-link">Ashrams &amp; Centres</a></li>
                <li><a href="/sri-maha-ganapathi-temple" className="footer-link">Temples</a></li>
              </ul>
            </div>

            <div
              className="col-12 col-md-6 col-lg-5 footer-col reveal-item is-fade"
              style={{ '--reveal-delay': '420ms' }}
            >
              <div className="footer-inline-links">
                <a href="/contact-us" className="footer-link">Contact Us</a>
                <span className="footer-sep">|</span>
                <a href="/pooja" className="footer-link">Book a Pooja online</a>
                <span className="footer-sep">|</span>
                <a href="/social-impact" className="footer-link">Donate online</a>
              </div>
              <ul className="footer-links">
                <li><a href="/social-impact" className="footer-link">Social Impact</a></li>
                <li><a href="/youth-wing" className="footer-link">Youth Wing</a></li>
              </ul>
            </div>

            <div
              className="col-12 col-md-6 col-lg-3 footer-col reveal-item is-fade"
              style={{ '--reveal-delay': '620ms' }}
            >
              <ul className="footer-links">
                <li><a href="/disclaimer" className="footer-link">Disclaimer</a></li>
                <li><a href="/privacy-policy" className="footer-link">Privacy Policy</a></li>
                <li><a href="/special-instructions" className="footer-link">Special Instructions</a></li>
                <li><a href="/terms-and-conditions" className="footer-link">Terms &amp; Conditions</a></li>
              </ul>
            </div>

            <div
              className="col-12 col-md-6 col-lg-2 footer-col reveal-item is-fade"
              style={{ '--reveal-delay': '820ms' }}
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

      <div className="footer-bottom-bar">
        <div className="container footer-bottom-inner">
          <p className="footer-copyright">
            &copy; 2026 Shree Sharavana Baba Foundation. All Rights Reserved.
          </p>
          <p className="footer-copyright">Design : LUMOS.in</p>
        </div>
      </div>
    </ScrollReveal>
  );
}

import React, { useCallback, useState } from 'react';
import HeroSection from '../components/HeroSection';
import Footer from '../components/Footer';
import ScrollReveal from '../components/ScrollReveal';
import PaymentModal from '../components/PaymentModal';
import { SOCIAL_IMPACT_PAGES } from '../data/socialImpactData';
import './OmSharvanabhavaMathamPage.css';
import './PoojaPage.css';

export default function SocialImpactPage() {
  const [donateItem, setDonateItem] = useState(null);

  const openDonate = (card) => {
    setDonateItem({
      title: card.title,
      subtitle: 'Social Impact',
      amount: null,
    });
  };

  const closeDonate = useCallback(() => {
    setDonateItem(null);
  }, []);

  return (
    <div className="app-container">
      <main>
        <HeroSection
          bannerSrc="/images/inner-page-banner-1.webp?v=3"
          bannerAlt="Social Impact"
          useCurveMask
        />

        <div className="container matham-page-content pooja-page-content">
          <nav className="matham-breadcrumb" aria-label="Breadcrumb">
            <a href="/" className="matham-breadcrumb-link">
              Home
            </a>
            <span className="matham-breadcrumb-sep">&gt;</span>
            <span className="matham-breadcrumb-current">Social Impact</span>
          </nav>

          <section className="pooja-section" aria-label="Social Impact initiatives">
            <ScrollReveal threshold={0.18}>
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
                <h1 className="matham-page-title">SOCIAL IMPACT</h1>
              </div>

              <div
                className="matham-intro-text social-impact-copy reveal-item"
                style={{ '--reveal-delay': '160ms' }}
              >
                <p>
                  Sri Babaji&apos;s global mission is founded on four pillars of charity, which
                  include providing Food, Clothes, Medicines, Education to the underprivileged,
                  especially in rural and tribal areas. Also, many more social service initiatives
                  have been initiated and carried out regularly in India and Srilanka. Further, each
                  ashram/centre overseas also performs similar charitable activities in the respective
                  countries/regions.
                </p>
                <p>
                  Devotees can send in their contributions through, Account payee cheque in favour of
                  &apos;Om Sharavana Baba Seva Foundation&apos; You can also directly credit into the
                  bank account or do an online transfer in favour of
                </p>
              </div>
            </ScrollReveal>

            <div className="row pooja-grid">
              {SOCIAL_IMPACT_PAGES.map((card, cardIndex) => (
                <ScrollReveal
                  key={card.slug}
                  className="col-12 col-sm-6 col-lg-4"
                  threshold={0.12}
                >
                  <article
                    className="pooja-card reveal-item"
                    style={{ '--reveal-delay': `${(cardIndex % 3) * 90}ms` }}
                  >
                    <div className="pooja-card-img-wrap">
                      <img src={card.image} alt={card.title} className="pooja-card-img" />
                    </div>
                    <h2 className="pooja-card-title">{card.title}</h2>
                    <div className="pooja-card-actions">
                      <button
                        type="button"
                        className="pooja-btn pooja-btn-primary"
                        onClick={() => openDonate(card)}
                      >
                        Donate
                      </button>
                      <a href={card.slug} className="pooja-btn pooja-btn-outline">
                        Read More
                      </a>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />

      <PaymentModal item={donateItem} mode="donate" onClose={closeDonate} />
    </div>
  );
}

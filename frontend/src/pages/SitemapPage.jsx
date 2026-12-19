import React from 'react';
import HeroSection from '../components/HeroSection';
import Footer from '../components/Footer';
import ScrollReveal from '../components/ScrollReveal';
import { TEMPLES_LIST } from '../data/templesData';
import { SOCIAL_IMPACT_PAGES } from '../data/socialImpactData';
import './OmSharvanabhavaMathamPage.css';

const SITEMAP_GROUPS = [
  {
    title: 'Main Pages',
    links: [
      { label: 'Home', href: '/' },
      { label: 'Pooja', href: '/pooja' },
      { label: 'Social Impact', href: '/social-impact' },
      { label: 'Ashrams & Centres', href: '/ashrams-and-centres' },
      { label: 'Youth Wing', href: '/youth-wing' },
      { label: 'Become a Volunteer', href: '/become-a-volunteer' },
      { label: 'Contact Us', href: '/contact-us' },
      { label: 'Special Instructions', href: '/special-instructions' },
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Terms & Conditions', href: '/terms-and-conditions' },
      { label: 'Disclaimer', href: '/disclaimer' },
    ],
  },
  {
    title: 'Sri Sharavana Baba',
    links: [
      { label: "Babaji's Birth", href: '/babajis-birth' },
      { label: 'Education', href: '/education' },
      { label: 'Growing Years', href: '/growing-years' },
      { label: "Babaji's Mission", href: '/babaji-mission' },
      { label: 'Life of Babaji', href: '/life-of-babaji' },
      { label: 'Devotee Experiences', href: '/devotees-experience' },
    ],
  },
  {
    title: 'Matham',
    links: [
      { label: 'Om Sharvanababa Matham', href: '/om-sharvanababa-matham' },
      { label: 'Sri Saraswathi Mantapam', href: '/sri-saraswathi-mantapam' },
      { label: 'Sri Lakshmi Mantapam', href: '/sri-lakshmi-mantapam' },
      { label: 'Satchitanandam Hall', href: '/satchitanandam-hall' },
      { label: 'Ashram Facilities', href: '/facilities' },
    ],
  },
  {
    title: 'Temples',
    links: [
      ...TEMPLES_LIST.map((t) => ({ label: t.title, href: t.slug })),
      { label: 'Sri Siddars', href: '/sri-siddars' },
    ],
  },
  {
    title: 'Social Impact Initiatives',
    links: SOCIAL_IMPACT_PAGES.map((s) => ({ label: s.title, href: s.slug })),
  },
];

export default function SitemapPage() {
  return (
    <div className="app-container">
      <main>
        <HeroSection
          bannerSrc="/images/inner-page-banner-1.webp?v=2"
          bannerAlt="Sitemap"
          useCurveMask
        />

        <div className="container matham-page-content">
          <nav className="matham-breadcrumb" aria-label="Breadcrumb">
            <a href="/" className="matham-breadcrumb-link">
              Home
            </a>
            <span className="matham-breadcrumb-sep">&gt;</span>
            <span className="matham-breadcrumb-current">Sitemap</span>
          </nav>

          <section className="matham-intro-section">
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
                <h1 className="matham-page-title font-serif-heading">SITEMAP</h1>
              </div>
            </ScrollReveal>

            <div className="row">
              {SITEMAP_GROUPS.map((group, groupIndex) => (
                <ScrollReveal
                  key={group.title}
                  className="col-12 col-md-4 mb-4"
                  threshold={0.12}
                >
                  <div
                    className="reveal-item"
                    style={{ '--reveal-delay': `${(groupIndex % 3) * 90}ms` }}
                  >
                    <h2 className="matham-mantapam-title font-serif-heading">{group.title}</h2>
                    <ul className="list-unstyled">
                      {group.links.map((item) => (
                        <li key={item.href + item.label} className="mb-2">
                          <a href={item.href} className="matham-breadcrumb-link">
                            {item.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

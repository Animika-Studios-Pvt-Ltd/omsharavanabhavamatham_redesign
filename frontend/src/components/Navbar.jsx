import React, { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { TEMPLES_LIST } from '../data/templesData';
import { SOCIAL_IMPACT_PAGES } from '../data/socialImpactData';
import { MATHAM_PAGES } from '../data/mathamData';
import './Navbar.css';

/* Same menu on home + temples: logo is the home control (no HOME link). */
const NAV_LINKS = [
  {
    label: 'SRI SHARAVANA BABA',
    href: '#',
    children: [
      { label: "Babaji's Birth", href: '/babajis-birth' },
      { label: 'Education', href: '/education' },
      { label: 'Growing Years', href: '/growing-years' },
      { label: "Babaji's Mission", href: '/babaji-mission' },
      { label: 'Life Of Babaji', href: '/life-of-babaji' },
      { label: 'Devotee Experiences', href: '/devotees-experience' },
    ],
  },
  {
    label: 'MATHAM',
    href: '#',
    children: [
      { label: 'Om Sharvanababa Matham', href: '/om-sharvanababa-matham' },
      { label: 'History', href: '/history' },
      { label: 'Founder', href: '/founder' },
      { label: 'Vision', href: '/vision' },
      { label: 'Sri Saraswathi Mantapam', href: '/sri-saraswathi-mantapam' },
      { label: 'Sri Lakshmi Mantapam', href: '/sri-lakshmi-mantapam' },
      { label: 'Satchitanandam Hall', href: '/satchitanandam-hall' },
      { label: 'Guest Houses', href: '/guest-houses' },
      { label: 'Kitchen & Dining Hall', href: '/kitchen-dining-hall' },
      { label: 'Admin Block', href: '/admin-block' },
      { label: 'Cloak Room', href: '/cloak-room' },
      { label: 'Parking', href: '/parking' },
    ],
  },
  {
    label: 'TEMPLES',
    href: '#',
    children: [
      { label: 'Sri Maha Ganapathi Temple', href: '/sri-maha-ganapathi-temple' },
      { label: 'Sri Kalyana Subramanya Temple', href: '/sri-kalyana-subramanya-temple' },
      { label: 'Sri Shirdi Sai Baba Temple', href: '/sri-shirdi-sai-baba' },
      { label: 'Sri Siddars', href: '/sri-siddars' },
      { label: 'Copper Sri Shiva Linga', href: '/copper-sri-shiva-linga' },
      { label: 'Sri Dakshinamoorthy Temple', href: '/sri-dakshinamoorthy-temple' },
      { label: 'Sri Kaala Bhairava Temple', href: '/sri-kala-bhairava-temple' },
      { label: 'Sri Naaga Kshethra', href: '/sri-naga-kshethra' },
      { label: 'Sri Shanishwara Temple', href: '/sri-shanishwara-temple' },
    ],
  },
  { label: 'POOJA', href: '/pooja' },
  { label: 'SOCIAL IMPACT', href: '/social-impact' },
  { label: 'ASHRAMS & CENTRES', href: '#' },
  { label: 'CONTACT US', href: '/contact-us' },
];

const HOME_LINK = { label: 'HOME', href: '/' };

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState(null);
  const pathname = window.location.pathname;
  const onHome = pathname === '/';
  const onTemplePage = TEMPLES_LIST.some((temple) => temple.slug === pathname);
  const onMathamPage = MATHAM_PAGES.some((page) => page.slug === pathname);
  const onSocialImpactPage =
    pathname === '/social-impact' ||
    SOCIAL_IMPACT_PAGES.some((page) => page.slug === pathname);
  const onContactPage = pathname === '/contact-us';
  /* Home / matham / temples / social impact / contact match homepage navbar; other pages keep HOME */
  const links =
    onHome || onMathamPage || onTemplePage || onSocialImpactPage || onContactPage
      ? NAV_LINKS
      : [HOME_LINK, ...NAV_LINKS];

  const closeMobile = () => {
    setMobileOpen(false);
    setOpenSubmenu(null);
  };

  return (
    <header className="navbar-header">
      <div className="navbar-bar">
        {/* Circular Foundation Logo overlapping into hero */}
        <a
          href="/"
          className="navbar-logo-link"
          aria-label="Shree Sharavana Baba Foundation Home"
        >
          <img
            src="/images/sbf-logo.webp"
            alt="Shree Sharavana Baba Foundation"
            className="navbar-logo-img"
          />
        </a>

        {/* Desktop Navigation */}
        <nav className="navbar-desktop-nav" aria-label="Main navigation">
          <ul className="navbar-menu">
            {links.map((link) => (
              <li
                key={link.label}
                className={`navbar-item${link.children ? ' navbar-item-has-children' : ''}`}
              >
                <a href={link.href} className="navbar-link" aria-haspopup={link.children ? 'true' : undefined}>
                  {link.label}
                  {link.children && <ChevronDown className="navbar-caret" aria-hidden="true" />}
                </a>
                {link.children && (
                  <ul className="navbar-dropdown">
                    {link.children.map((child) => (
                      <li key={child.label}>
                        <a href={child.href} className="navbar-dropdown-link">
                          {child.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="navbar-mobile-btn"
          aria-label="Open navigation menu"
          aria-expanded={mobileOpen}
        >
          <Menu className="navbar-mobile-icon" />
        </button>
      </div>

      <div
        className={`navbar-mobile-backdrop${mobileOpen ? ' is-open' : ''}`}
        onClick={closeMobile}
        aria-hidden="true"
      />
      <nav
        className={`navbar-mobile-drawer${mobileOpen ? ' is-open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
      >
        <button
          type="button"
          className="navbar-mobile-close"
          onClick={closeMobile}
          aria-label="Close navigation menu"
          tabIndex={mobileOpen ? 0 : -1}
        >
          <X />
        </button>
        <ul className="navbar-mobile-list">
          {links.map((link) => (
            <li key={link.label}>
              {link.children ? (
                <>
                  <button
                    type="button"
                    className="navbar-mobile-link navbar-mobile-toggle"
                    aria-expanded={openSubmenu === link.label}
                    onClick={() =>
                      setOpenSubmenu((cur) => (cur === link.label ? null : link.label))
                    }
                  >
                    {link.label}
                    <ChevronDown
                      className={`navbar-caret${openSubmenu === link.label ? ' is-open' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                  {openSubmenu === link.label && (
                    <ul className="navbar-mobile-sublist">
                      {link.children.map((child) => (
                        <li key={child.label}>
                          <a href={child.href} onClick={closeMobile} className="navbar-mobile-sublink">
                            {child.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              ) : (
                <a href={link.href} onClick={closeMobile} className="navbar-mobile-link">
                  {link.label}
                </a>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

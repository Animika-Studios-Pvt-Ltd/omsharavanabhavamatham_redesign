import React, { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import './Navbar.css';

const SITE = 'https://omsharavanabhavamatham.org';

const NAV_LINKS = [
  { label: 'HOME', href: '/' },
  {
    label: 'SRI SHARAVANA BABA',
    href: `${SITE}/birth`,
    children: [
      { label: "Babaji's Birth", href: `${SITE}/birth` },
      { label: 'Education', href: `${SITE}/education` },
      { label: 'Growing Years', href: `${SITE}/growing-years` },
      { label: "Babaji's Mission", href: `${SITE}/babaji-mission` },
      { label: 'Life Of Babaji', href: `${SITE}/life-of-babaji` },
      { label: 'Devotee Experiences', href: `${SITE}/devotees-experience` },
    ],
  },
  {
    label: 'MATHAM',
    href: `${SITE}/om-sharvanababa-matham`,
    children: [
      { label: 'Om Sharvanababa Matham', href: `${SITE}/om-sharvanababa-matham` },
      { label: 'History', href: `${SITE}/history` },
      { label: 'Founder', href: `${SITE}/founder` },
      { label: 'Vision', href: `${SITE}/vision` },
      { label: 'Sri Saraswathi Mantapam', href: `${SITE}/sri-saraswathi-matapam` },
      { label: 'Sri Lakshmi Mantapam', href: `${SITE}/sri-lakshami-mantapam` },
      { label: 'Satchitanandam Hall', href: `${SITE}/satchitanandam-hall` },
      { label: 'Guest Houses', href: `${SITE}/guest-houses` },
      { label: 'Kitchen & Dining Hall', href: `${SITE}/kitchen-dining-hall` },
      { label: 'Admin Block', href: `${SITE}/admin-block` },
      { label: 'Cloak Room', href: `${SITE}/cloak-room` },
      { label: 'Parking', href: `${SITE}/parking` },
    ],
  },
  {
    label: 'TEMPLES',
    href: `${SITE}/sri-maha-ganapathi-temple`,
    children: [
      { label: 'Sri Maha Ganapathi Temple', href: `${SITE}/sri-maha-ganapathi-temple` },
      { label: 'Sri Kalyana Subramanya Temple', href: `${SITE}/sri-kalyana-subramanya-temple` },
      { label: 'Sri Shirdi Sai Baba Temple', href: `${SITE}/sri-shirdi-sai-baba` },
      { label: 'Sri Siddars', href: `${SITE}/sri-siddars` },
      { label: 'Copper Sri Shiva Linga', href: `${SITE}/copper-sri-shiva-linga` },
      { label: 'Sri Dakshinamoorthy Temple', href: `${SITE}/sri-dakshinamoorthy-temple` },
      { label: 'Sri Kala Bhairava Temple', href: `${SITE}/sri-kala-bhairava-temple` },
      { label: 'Sri Naga Kshethra', href: `${SITE}/sri-naga-kshethra` },
      { label: 'Sri Shanishwara Kshethra', href: `${SITE}/sri-shanishwara-temple` },
    ],
  },
  { label: 'POOJA', href: `${SITE}/pooja-sevas` },
  { label: 'SOCIAL IMPACT', href: `${SITE}/social-impact` },
  { label: 'ASHRAMS & CENTRES', href: `${SITE}/ashramas-and-centres` },
  { label: 'CONTACT US', href: `${SITE}/contact-us` },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState(null);
  const onHome = window.location.pathname === '/';
  const links = onHome ? NAV_LINKS.filter((link) => link.label !== 'HOME') : NAV_LINKS;

  const closeMobile = () => {
    setMobileOpen(false);
    setOpenSubmenu(null);
  };

  return (
    <header className="navbar-header">
      <div className="navbar-bar">
        {/* Circular Foundation Logo overlapping into hero */}
        <a
          href="#"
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
          onClick={() => (mobileOpen ? closeMobile() : setMobileOpen(true))}
          className="navbar-mobile-btn"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="navbar-mobile-icon" /> : <Menu className="navbar-mobile-icon" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav className="navbar-mobile-drawer" aria-label="Mobile navigation">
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
      )}
    </header>
  );
}

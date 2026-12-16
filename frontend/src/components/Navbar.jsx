import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'ABOUT US', href: '#about' },
  { label: 'SRI SHARAVANA BABA', href: '#babaji' },
  { label: 'MATHAM', href: '#matham' },
  { label: 'ASHRAMS & CENTRES TEMPLES', href: '#ashrams' },
  { label: 'SOCIAL IMPACT', href: '#social-impact' },
  { label: 'ACTIVITIES', href: '#activities' },
  { label: 'YOUTH WING', href: '#youth-wing' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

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
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="navbar-link"
              

            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="navbar-mobile-btn"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="navbar-mobile-icon" /> : <Menu className="navbar-mobile-icon" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          className="navbar-mobile-drawer"
          aria-label="Mobile navigation"
        >
          <ul className="navbar-mobile-list">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="navbar-mobile-link"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

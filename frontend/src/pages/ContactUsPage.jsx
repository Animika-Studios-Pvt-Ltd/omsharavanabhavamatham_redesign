import React, { useState } from 'react';
import { User, Mail, Phone, Briefcase, MessageSquare, ChevronDown } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import Footer from '../components/Footer';
import './OmSharvanabhavaMathamPage.css';
import './ContactUsPage.css';

const MAP_EMBED_SRC =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d204774.65665500652!2d76.39018605285271!3d11.002071093890724!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba7d65157ae64eb%3A0x9f4d0a214b0cebfc!2sShree%20Sharavana%20Baba%20Foundation!5e0!3m2!1sen!2sin!4v1723461858858!5m2!1sen!2sin';

const ADDRESS_LINES = [
  'Near Sreekrishnapuram, 1 Village Office, Ottappalam,',
  'Mannarkkad Road, Sreekrishnapuram P.O, 3, Ottappalam,',
  'Mannarkkad Rd, Sreekrishnapuram, Kerala 679513.',
];

const PHONES = [
  { label: '+91-9447766048', href: 'tel:+919447766048' },
  { label: '+91-8078488405', href: 'tel:+918078488405' },
];

const SERVICE_OPTIONS = [
  'General Enquiry',
  'Pooja / Seva',
  'Visit / Darshan',
  'Guest House',
  'Donation',
  'Volunteer',
  'Other',
];

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  service: '',
  message: '',
};

export default function ContactUsPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [verified, setVerified] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const updateField = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const canSubmit =
    verified &&
    form.name.trim() &&
    form.email.trim() &&
    form.phone.trim() &&
    form.service;

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!canSubmit) return;
    setSubmitted(true);
    setForm(INITIAL_FORM);
    setVerified(false);
  };

  return (
    <div className="app-container">
      <main>
        <HeroSection
          bannerSrc="/images/inner-page-banner-1.webp?v=3"
          bannerAlt="Contact Us"
          useCurveMask
        />

        <div className="container matham-page-content contact-page-content">
          <nav className="matham-breadcrumb" aria-label="Breadcrumb">
            <a href="/" className="matham-breadcrumb-link">
              Home
            </a>
            <span className="matham-breadcrumb-sep">&gt;</span>
            <span className="matham-breadcrumb-current">Contact Us</span>
          </nav>

          <section className="contact-section" aria-label="Contact Us">
            <div className="matham-heading-wrap">
              <img
                src="/images/motif-1.webp"
                alt=""
                aria-hidden="true"
                className="matham-heading-motif"
              />
              <h1 className="matham-page-title">CONTACT US</h1>
            </div>

            <div className="row contact-layout">
              <div className="col-12 col-md-6">
                <div className="contact-map-wrap">
                  <iframe
                    title="Shree Sharavana Baba Foundation location"
                    src={MAP_EMBED_SRC}
                    className="contact-map"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
                <address className="contact-address">
                  {ADDRESS_LINES.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                  <p className="contact-phone">
                    Ph. No:{' '}
                    {PHONES.map((phone, index) => (
                      <React.Fragment key={phone.href}>
                        {index > 0 ? ' / ' : null}
                        <a href={phone.href}>{phone.label}</a>
                      </React.Fragment>
                    ))}
                  </p>
                </address>
              </div>

              <div className="col-12 col-md-6">
                <div className="enquire-form-wrap">
                  <h2 className="enquire-title">ENQUIRE NOW</h2>
                  <p className="enquire-intro">
                    We appreciate your interest to avail our services. Please provide the
                    information about your business needs to help us serve you better. You
                    should receive a response within 24 hours.
                  </p>

                  {submitted ? (
                    <p className="enquire-success" role="status">
                      Thank you. Your enquiry has been received. We will respond within 24 hours.
                    </p>
                  ) : null}

                  <form className="enquire-form" onSubmit={handleSubmit} noValidate>
                    <label className="enquire-field">
                      <User className="enquire-icon" aria-hidden="true" />
                      <input
                        type="text"
                        name="name"
                        placeholder="Name*"
                        value={form.name}
                        onChange={updateField('name')}
                        required
                        autoComplete="name"
                      />
                    </label>

                    <label className="enquire-field">
                      <Mail className="enquire-icon" aria-hidden="true" />
                      <input
                        type="email"
                        name="email"
                        placeholder="Email*"
                        value={form.email}
                        onChange={updateField('email')}
                        required
                        autoComplete="email"
                      />
                    </label>

                    <label className="enquire-field">
                      <Phone className="enquire-icon" aria-hidden="true" />
                      <input
                        type="tel"
                        name="phone"
                        placeholder="Phone Number*"
                        value={form.phone}
                        onChange={updateField('phone')}
                        required
                        autoComplete="tel"
                      />
                    </label>

                    <label className="enquire-field enquire-field-select">
                      <Briefcase className="enquire-icon" aria-hidden="true" />
                      <select
                        name="service"
                        value={form.service}
                        onChange={updateField('service')}
                        required
                        aria-label="Select Services"
                        className={form.service ? 'is-selected' : ''}
                      >
                        <option value="" disabled>
                          Select Services*
                        </option>
                        {SERVICE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="enquire-select-caret" aria-hidden="true" />
                    </label>

                    <label className="enquire-field enquire-field-message">
                      <MessageSquare className="enquire-icon" aria-hidden="true" />
                      <textarea
                        name="message"
                        placeholder="Your Message..."
                        value={form.message}
                        onChange={updateField('message')}
                        rows={4}
                      />
                    </label>

                    <label className="enquire-captcha">
                      <input
                        type="checkbox"
                        checked={verified}
                        onChange={(event) => setVerified(event.target.checked)}
                      />
                      <span className="enquire-captcha-box" aria-hidden="true" />
                      <span className="enquire-captcha-label">I&apos;m not a robot</span>
                    </label>

                    <button
                      type="submit"
                      className="enquire-submit"
                      disabled={!canSubmit}
                    >
                      Send Message
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

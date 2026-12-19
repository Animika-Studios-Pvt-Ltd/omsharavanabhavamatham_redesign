import React, { useEffect, useState } from 'react';
import { User, Mail, Phone, MessageSquare, X } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import Footer from '../components/Footer';
import ScrollReveal from '../components/ScrollReveal';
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

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  message: '',
};

const CONTACT_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbzcqWmFjnYDslESPH8c24LRGZzr4Hq_V78dAXlXbB-_Nz8ms5_mOeYpNCmoRnXjZgY6/exec';

export default function ContactUsPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const closeSuccessPopup = () => setSubmitted(false);

  useEffect(() => {
    if (!submitted) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeSuccessPopup();
    };
    document.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [submitted]);

  const updateField = (field) => (event) => {
    const raw = event.target.value;
    const value = field === 'phone' ? raw.replace(/\D/g, '').slice(0, 10) : raw;
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const canSubmit = form.name.trim() && form.email.trim() && form.phone.trim();

  const validateForm = () => {
    const nextErrors = {};
    const nameParts = form.name.trim().split(/\s+/).filter(Boolean);
    if (nameParts.length < 2) {
      nextErrors.name = 'Please enter both first name and last name (last name is required).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!/^\d{10}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Phone number must be exactly 10 digits.';
    }
    return nextErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!canSubmit || submitting) return;
    const nextErrors = validateForm();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitted(false);
      return;
    }
    setErrors({});
    setSubmitError('');
    setSubmitting(true);
    try {
      await fetch(CONTACT_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          message: form.message.trim(),
        }),
      });
      setSubmitted(true);
      setForm(INITIAL_FORM);
    } catch {
      setSubmitError('Unable to send your enquiry right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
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

          <ScrollReveal
            as="section"
            className="contact-section"
            aria-label="Contact Us"
            threshold={0.15}
          >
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
              <h1 className="matham-page-title">CONTACT US</h1>
            </div>

            <div className="row contact-layout">
              <div
                className="col-12 col-md-6 reveal-item is-from-left"
                style={{ '--reveal-delay': '120ms' }}
              >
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

              <div
                className="col-12 col-md-6 reveal-item is-from-right"
                style={{ '--reveal-delay': '280ms' }}
              >
                <div className="enquire-form-wrap">
                  <h2 className="enquire-title">ENQUIRE NOW</h2>

                  <form className="enquire-form" onSubmit={handleSubmit} noValidate>
                    <label className="enquire-field">
                      <User className="enquire-icon" aria-hidden="true" />
                      <input
                        type="text"
                        name="name"
                        placeholder="Name* (First & Last Name)"
                        value={form.name}
                        onChange={updateField('name')}
                        required
                        autoComplete="name"
                      />
                    </label>
                    {errors.name && (
                      <p className="enquire-error" role="alert" style={{ color: '#b91c1c', fontSize: '12.5px', margin: '-6px 0 8px' }}>
                        {errors.name}
                      </p>
                    )}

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
                    {errors.email && (
                      <p className="enquire-error" role="alert" style={{ color: '#b91c1c', fontSize: '12.5px', margin: '-6px 0 8px' }}>
                        {errors.email}
                      </p>
                    )}

                    <label className="enquire-field">
                      <Phone className="enquire-icon" aria-hidden="true" />
                      <input
                        type="tel"
                        name="phone"
                        placeholder="Phone Number* (10 digits)"
                        value={form.phone}
                        onChange={updateField('phone')}
                        inputMode="numeric"
                        maxLength={10}
                        required
                        autoComplete="tel"
                      />
                    </label>
                    {errors.phone && (
                      <p className="enquire-error" role="alert" style={{ color: '#b91c1c', fontSize: '12.5px', margin: '-6px 0 8px' }}>
                        {errors.phone}
                      </p>
                    )}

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

                    {submitError && (
                      <p className="enquire-error" role="alert" style={{ color: '#b91c1c', fontSize: '13px', margin: '0 0 10px' }}>
                        {submitError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="enquire-submit"
                      disabled={!canSubmit || submitting}
                    >
                      {submitting ? 'Sending...' : 'Send Message'}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </main>

      <Footer />

      {submitted ? (
        <div
          className="enquire-popup-backdrop"
          role="presentation"
          onClick={closeSuccessPopup}
        >
          <div
            className="enquire-popup"
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquire-success-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="enquire-popup-close"
              aria-label="Close"
              onClick={closeSuccessPopup}
            >
              <X size={20} />
            </button>
            <h2 id="enquire-success-title" className="enquire-popup-title">
              Enquiry Received
            </h2>
            <p className="enquire-popup-message">
              Thank you. Your enquiry has been received. We will respond within 24 hours.
            </p>
            <div className="enquire-popup-actions">
              <button
                type="button"
                className="enquire-popup-ok"
                onClick={closeSuccessPopup}
              >
                OK
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

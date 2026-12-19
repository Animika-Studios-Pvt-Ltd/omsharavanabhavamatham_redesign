import React, { useState } from 'react';
import { User, Mail, Phone, MessageSquare, CalendarDays } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import Footer from '../components/Footer';
import ScrollReveal from '../components/ScrollReveal';
import './OmSharvanabhavaMathamPage.css';
import './ContactUsPage.css';
import './BecomeVolunteerPage.css';

const VOLUNTEER_SERVICES = [
  'Annadhanam',
  'Helping devotees in queuing lines',
  'Prasadam distribution',
  'Attending to pilgrim guest house needs',
  'Lending your support by volunteering your service at information centres',
  'Volunteering in medical outreach camp',
  'Participating in Prakruthi Seva in distributing free saplings',
  'Volunteering in Blood Donation camps, etc',
];

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  services: [],
  startDate: '',
  endDate: '',
  message: '',
};

const VOLUNTEER_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbyVJaWaSMt8YVYuLeKZqvBo7PMKX6SrXYbLv098pQDQL3ttVR9k8GWe56zzV3ow7pCTJQ/exec';

export default function BecomeVolunteerPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const updateField = (field) => (event) => {
    const raw = event.target.value;
    const value = field === 'phone' ? raw.replace(/\D/g, '').slice(0, 10) : raw;
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
    if (submitted) setSubmitted(false);
  };

  const toggleService = (service) => {
    setForm((prev) => {
      const has = prev.services.includes(service);
      return {
        ...prev,
        services: has
          ? prev.services.filter((item) => item !== service)
          : [...prev.services, service],
      };
    });
    setErrors((prev) => ({ ...prev, services: '' }));
    if (submitted) setSubmitted(false);
  };

  const canSubmit =
    form.name.trim() &&
    form.email.trim() &&
    form.phone.trim() &&
    form.services.length > 0 &&
    form.startDate &&
    form.endDate;

  const validateForm = () => {
    const nextErrors = {};
    const nameParts = form.name.trim().split(/\s+/).filter(Boolean);
    if (nameParts.length < 2) {
      nextErrors.name = 'Please enter both first name and last name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!/^\d{10}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Phone number must be exactly 10 digits.';
    }
    if (form.services.length === 0) {
      nextErrors.services = 'Please select at least one service.';
    }
    if (!form.startDate) {
      nextErrors.startDate = 'Start date is required.';
    }
    if (!form.endDate) {
      nextErrors.endDate = 'End date is required.';
    }
    if (form.startDate && form.endDate && form.endDate < form.startDate) {
      nextErrors.endDate = 'End date must be on or after the start date.';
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
      await fetch(VOLUNTEER_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          services: form.services,
          startDate: form.startDate,
          endDate: form.endDate,
          message: form.message.trim(),
        }),
      });
      setSubmitted(true);
      setForm(INITIAL_FORM);
    } catch {
      setSubmitError('Unable to submit your registration right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="app-container">
      <main>
        <HeroSection
          bannerSrc="/images/inner-page-banner-1.webp?v=3"
          bannerAlt="Become a Volunteer"
          useCurveMask
        />

        <div className="container matham-page-content contact-page-content">
          <nav className="matham-breadcrumb" aria-label="Breadcrumb">
            <a href="/" className="matham-breadcrumb-link">
              Home
            </a>
            <span className="matham-breadcrumb-sep">&gt;</span>
            <span className="matham-breadcrumb-current">Become a Volunteer</span>
          </nav>

          <ScrollReveal
            as="section"
            className="contact-section volunteer-section"
            aria-label="Become a Volunteer"
            threshold={0.12}
          >
            <div
              className="matham-heading-wrap reveal-item"
              style={{ '--reveal-delay': '0ms' }}
            >
              <h1 className="matham-page-title">BECOME A VOLUNTEER</h1>
            </div>

            <div
              className="enquire-form-wrap volunteer-form-wrap reveal-item"
              style={{ '--reveal-delay': '160ms' }}
            >
              <h2 className="enquire-title">Volunteer Registration</h2>

              {submitted ? (
                <p className="enquire-success" role="status">
                  Thank you for offering to volunteer. We have received your details and will
                  connect with you soon.
                </p>
              ) : null}

              <form className="enquire-form" onSubmit={handleSubmit} noValidate>
                <label className="enquire-field">
                  <User className="enquire-icon" aria-hidden="true" />
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name* (First & Last Name)"
                    value={form.name}
                    onChange={updateField('name')}
                    required
                    autoComplete="name"
                  />
                </label>
                {errors.name ? (
                  <p className="enquire-error" role="alert">
                    {errors.name}
                  </p>
                ) : null}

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
                {errors.email ? (
                  <p className="enquire-error" role="alert">
                    {errors.email}
                  </p>
                ) : null}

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
                {errors.phone ? (
                  <p className="enquire-error" role="alert">
                    {errors.phone}
                  </p>
                ) : null}

                <fieldset className="volunteer-services">
                  <legend className="volunteer-services-legend">Select Services*</legend>
                  <div className="volunteer-services-list">
                    {VOLUNTEER_SERVICES.map((service) => {
                      const checked = form.services.includes(service);
                      return (
                        <label key={service} className="volunteer-service-item">
                          <input
                            type="checkbox"
                            name="services"
                            value={service}
                            checked={checked}
                            onChange={() => toggleService(service)}
                          />
                          <span>{service}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
                {errors.services ? (
                  <p className="enquire-error" role="alert">
                    {errors.services}
                  </p>
                ) : null}

                <div className="volunteer-dates">
                  <div className="volunteer-date-field">
                    <span className="volunteer-date-label">Start Date*</span>
                    <label className="enquire-field">
                      <CalendarDays className="enquire-icon" aria-hidden="true" />
                      <input
                        type="date"
                        name="startDate"
                        value={form.startDate}
                        onChange={updateField('startDate')}
                        required
                        aria-label="Start Date"
                      />
                    </label>
                  </div>
                  <div className="volunteer-date-field">
                    <span className="volunteer-date-label">End Date*</span>
                    <label className="enquire-field">
                      <CalendarDays className="enquire-icon" aria-hidden="true" />
                      <input
                        type="date"
                        name="endDate"
                        value={form.endDate}
                        onChange={updateField('endDate')}
                        required
                        aria-label="End Date"
                      />
                    </label>
                  </div>
                </div>
                {(errors.startDate || errors.endDate) && (
                  <p className="enquire-error" role="alert">
                    {errors.startDate || errors.endDate}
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
                  <p className="enquire-error" role="alert">
                    {submitError}
                  </p>
                )}

                <button type="submit" className="enquire-submit" disabled={!canSubmit || submitting}>
                  {submitting ? 'Submitting...' : 'Submit'}
                </button>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </main>

      <Footer />
    </div>
  );
}

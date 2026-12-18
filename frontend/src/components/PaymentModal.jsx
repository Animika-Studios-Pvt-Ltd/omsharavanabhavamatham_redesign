import React, { useEffect, useId, useRef, useState } from 'react';
import { X } from 'lucide-react';
import './PaymentModal.css';

const EMPTY_FORM = {
  fullName: '',
  email: '',
  mobile: '',
  address: '',
  amount: '',
};

function formatPrice(price) {
  return `₹${Number(price).toLocaleString('en-IN')}`;
}

/**
 * Shared booking / donation payment popup.
 * @param {{ title: string, subtitle?: string, amount?: number|null } | null} item
 * @param {'pay' | 'donate'} mode
 */
export default function PaymentModal({ item, mode = 'pay', onClose }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const dialogRef = useRef(null);
  const firstFieldRef = useRef(null);
  const ids = {
    fullName: useId(),
    email: useId(),
    mobile: useId(),
    address: useId(),
    amount: useId(),
  };

  const isDonate = mode === 'donate';
  const fixedAmount = item?.amount != null && item.amount !== '' ? Number(item.amount) : null;
  const needsAmountInput = isDonate && fixedAmount == null;

  useEffect(() => {
    if (!item) return undefined;

    setForm(EMPTY_FORM);
    setErrors({});
    setSubmitting(false);
    setSubmitted(false);

    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      firstFieldRef.current?.focus();
    }, 40);

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !dialog) return;

      const focusable = dialog.querySelectorAll(
        'button:not([disabled]), [href], input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  const updateField = (field) => (event) => {
    const { value } = event.target;
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  };

  const resolvedAmount = () => {
    if (fixedAmount != null && !Number.isNaN(fixedAmount)) return fixedAmount;
    const parsed = Number(String(form.amount).replace(/,/g, '').trim());
    return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Full name is required.';
    if (!form.email.trim()) {
      next.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Enter a valid email.';
    }
    if (!form.mobile.trim()) {
      next.mobile = 'Mobile number is required.';
    } else if (!/^[0-9+\-\s()]{8,15}$/.test(form.mobile.trim())) {
      next.mobile = 'Enter a valid mobile number.';
    }
    if (!form.address.trim()) next.address = 'Address is required.';
    if (needsAmountInput) {
      const amount = resolvedAmount();
      if (amount == null) next.amount = 'Enter a valid donation amount.';
    }
    return next;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      const firstKey = ['fullName', 'email', 'mobile', 'address', 'amount'].find(
        (key) => nextErrors[key]
      );
      if (firstKey) document.getElementById(ids[firstKey])?.focus();
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 450);
  };

  const amount = resolvedAmount();
  const actionLabel = submitting
    ? 'Processing…'
    : isDonate
      ? amount != null
        ? `Donate ${formatPrice(amount)}`
        : 'Donate'
      : `Pay ${formatPrice(fixedAmount ?? 0)}`;

  const successTitle = isDonate ? 'Donation received' : 'Booking received';
  const successCopy = isDonate ? (
    <>
      Thank you. Your donation for <strong>{item.title}</strong>
      {amount != null ? <> ({formatPrice(amount)})</> : null} has been received.
    </>
  ) : (
    <>
      Thank you. Your booking for <strong>{item.title}</strong>
      {fixedAmount != null ? <> ({formatPrice(fixedAmount)})</> : null}
      {item.subtitle ? <> at {item.subtitle}</> : null} has been received.
    </>
  );

  return (
    <div className="pooja-pay-backdrop" role="presentation" onClick={onClose}>
      <div
        ref={dialogRef}
        className="pooja-pay-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pooja-pay-title"
        aria-describedby={item.subtitle ? 'pooja-pay-meta' : undefined}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="pooja-pay-header">
          <div className="pooja-pay-brand">
            <img src="/images/sbf-logo.webp" alt="" className="pooja-pay-logo" />
            <p className="pooja-pay-org">Shree Sharavana Baba Foundation</p>
          </div>
          <button
            type="button"
            className="pooja-pay-close"
            aria-label={isDonate ? 'Close donation form' : 'Close payment form'}
            onClick={onClose}
          >
            <X size={20} strokeWidth={2.25} aria-hidden="true" />
          </button>
        </div>

        <div className="pooja-pay-body">
          {submitted ? (
            <div className="pooja-pay-success" role="status" aria-live="polite">
              <h2 id="pooja-pay-title" className="pooja-pay-title">
                {successTitle}
              </h2>
              <p id="pooja-pay-meta" className="pooja-pay-success-text">
                {successCopy}
              </p>
              <button type="button" className="pooja-pay-submit" onClick={onClose}>
                Done
              </button>
            </div>
          ) : (
            <>
              <header className="pooja-pay-intro">
                <h2 id="pooja-pay-title" className="pooja-pay-title">
                  {item.title}
                </h2>
                {item.subtitle ? (
                  <p id="pooja-pay-meta" className="pooja-pay-meta">
                    {item.subtitle}
                  </p>
                ) : null}
              </header>

              <form className="pooja-pay-form" onSubmit={handleSubmit} noValidate>
                <div className="pooja-pay-field">
                  <label className="pooja-pay-label" htmlFor={ids.fullName}>
                    Full name
                  </label>
                  <input
                    ref={firstFieldRef}
                    id={ids.fullName}
                    type="text"
                    name="fullName"
                    autoComplete="name"
                    placeholder="Enter your full name"
                    value={form.fullName}
                    onChange={updateField('fullName')}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? `${ids.fullName}-error` : undefined}
                  />
                  {errors.fullName ? (
                    <span id={`${ids.fullName}-error`} className="pooja-pay-error" role="alert">
                      {errors.fullName}
                    </span>
                  ) : null}
                </div>

                <div className="pooja-pay-field">
                  <label className="pooja-pay-label" htmlFor={ids.email}>
                    Email
                  </label>
                  <input
                    id={ids.email}
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="name@example.com"
                    value={form.email}
                    onChange={updateField('email')}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? `${ids.email}-error` : undefined}
                  />
                  {errors.email ? (
                    <span id={`${ids.email}-error`} className="pooja-pay-error" role="alert">
                      {errors.email}
                    </span>
                  ) : null}
                </div>

                <div className="pooja-pay-field">
                  <label className="pooja-pay-label" htmlFor={ids.mobile}>
                    Mobile number
                  </label>
                  <input
                    id={ids.mobile}
                    type="tel"
                    name="mobile"
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder="10-digit mobile number"
                    value={form.mobile}
                    onChange={updateField('mobile')}
                    aria-invalid={Boolean(errors.mobile)}
                    aria-describedby={errors.mobile ? `${ids.mobile}-error` : undefined}
                  />
                  {errors.mobile ? (
                    <span id={`${ids.mobile}-error`} className="pooja-pay-error" role="alert">
                      {errors.mobile}
                    </span>
                  ) : null}
                </div>

                <div className="pooja-pay-field">
                  <label className="pooja-pay-label" htmlFor={ids.address}>
                    Address
                  </label>
                  <textarea
                    id={ids.address}
                    name="address"
                    rows={3}
                    placeholder="House / street, city, pin code"
                    value={form.address}
                    onChange={updateField('address')}
                    aria-invalid={Boolean(errors.address)}
                    aria-describedby={errors.address ? `${ids.address}-error` : undefined}
                  />
                  {errors.address ? (
                    <span id={`${ids.address}-error`} className="pooja-pay-error" role="alert">
                      {errors.address}
                    </span>
                  ) : null}
                </div>

                {needsAmountInput ? (
                  <div className="pooja-pay-field">
                    <label className="pooja-pay-label" htmlFor={ids.amount}>
                      Amount (₹)
                    </label>
                    <input
                      id={ids.amount}
                      type="number"
                      name="amount"
                      inputMode="numeric"
                      min="1"
                      step="1"
                      placeholder="Enter donation amount"
                      value={form.amount}
                      onChange={updateField('amount')}
                      aria-invalid={Boolean(errors.amount)}
                      aria-describedby={errors.amount ? `${ids.amount}-error` : undefined}
                    />
                    {errors.amount ? (
                      <span id={`${ids.amount}-error`} className="pooja-pay-error" role="alert">
                        {errors.amount}
                      </span>
                    ) : null}
                  </div>
                ) : null}

                <button type="submit" className="pooja-pay-submit" disabled={submitting}>
                  {actionLabel}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

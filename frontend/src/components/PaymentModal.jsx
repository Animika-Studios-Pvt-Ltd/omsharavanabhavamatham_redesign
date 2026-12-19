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
 * Payment and donation submit are disabled: Pay / Donate does nothing.
 * @param {{ title: string, subtitle?: string, amount?: number|null } | null} item
 * @param {'pay' | 'donate'} mode
 */
export default function PaymentModal({ item, mode = 'pay', onClose }) {
  const [form, setForm] = useState(EMPTY_FORM);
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
  };

  const resolvedAmount = () => {
    if (fixedAmount != null && !Number.isNaN(fixedAmount)) return fixedAmount;
    const parsed = Number(String(form.amount).replace(/,/g, '').trim());
    return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
  };

  const amount = resolvedAmount();
  const actionLabel = isDonate
    ? amount != null
      ? `Donate ${formatPrice(amount)}`
      : 'Donate'
    : `Pay ${formatPrice(fixedAmount ?? 0)}`;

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
            <X size={12} strokeWidth={2.5} aria-hidden="true" />
          </button>
        </div>

        <div className="pooja-pay-body">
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
              />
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
              />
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
              />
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
              />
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
                />
              </div>
            ) : null}

            <button type="submit" className="pooja-pay-submit">
              {actionLabel}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

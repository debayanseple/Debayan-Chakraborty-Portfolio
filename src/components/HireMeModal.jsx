import React, { useEffect, useState } from 'react';
import { HIRE_STEPS } from '../data/siteData';

const RECIPIENT_EMAIL =
  import.meta.env.VITE_CONTACT_EMAIL || 'deepchakraborty431@gmail.com';

export default function HireMeModal({ isOpen, initialService, onClose }) {
  const [stepIdx, setStepIdx] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    service: initialService || 'UI/UX design for a product',
    timeline: 'Within 2–4 weeks',
    budget: 'Multi-screen web or mobile app',
    brief: '',
    name: '',
    email: '',
    phone: '',
  });

  useEffect(() => {
    if (initialService) {
      setForm((prev) => ({ ...prev, service: initialService }));
    }
  }, [initialService]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const step = HIRE_STEPS[stepIdx];

  const handleClose = () => {
    setSubmitted(false);
    setSending(false);
    setError('');
    setStepIdx(0);
    onClose();
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Portfolio Inquiry: ${form.service} — ${form.name || 'New Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nService: ${form.service}\nTimeline: ${form.timeline}\nScope: ${form.budget}\n\nProject Brief:\n${form.brief || 'N/A'}`
    );
    return `mailto:${RECIPIENT_EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async () => {
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      setError('Please enter your name, email address, and phone number.');
      return;
    }

    setError('');
    setSending(true);

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          service: form.service,
          timeline: form.timeline,
          scope: form.budget,
          brief: form.brief || 'No extra notes provided',
          _subject: `New Portfolio Inquiry: ${form.service} (${form.name})`,
          _template: 'table',
        }),
      });

      if (!res.ok) {
        throw new Error('Failed to send');
      }

      setSubmitted(true);
    } catch {
      setError(
        'Could not send automatically right now. You can send it directly via your email app below.'
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <div
      className="modal-scrim"
      role="dialog"
      aria-modal="true"
      aria-label="Contact me"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="hire-card">
        <div className="hire-top">
          <div>
            <div className="hero-eyebrow" style={{ marginBottom: 0 }}>
              <span className="hero-eyebrow-dot" aria-hidden="true" />
              <span>Contact me</span>
            </div>
            <h2 className="hire-h2">Tell me what you need built.</h2>
            <p className="hire-sub">
              Five quick questions · {RECIPIENT_EMAIL}
            </p>
          </div>
          <button
            type="button"
            className="ability-close-btn"
            style={{ borderColor: 'var(--line)' }}
            onClick={handleClose}
            aria-label="Close modal"
          >
            ×
          </button>
        </div>

        {submitted ? (
          <div style={{ paddingBlock: '2rem', textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>✓</div>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 600 }}>
              Thanks, {form.name || 'friend'}!
            </h3>
            <p style={{ color: 'var(--muted)', marginTop: '0.5rem', fontSize: '0.92rem' }}>
              Your inquiry for <strong>{form.service}</strong> has been emailed to{' '}
              <strong>{RECIPIENT_EMAIL}</strong>. I&apos;ll get back to you within one
              business day.
            </p>
            <button
              type="button"
              className="btn-primary"
              style={{ marginTop: '1.5rem' }}
              onClick={handleClose}
            >
              <span>Done</span>
              <span className="btn-primary-badge">→</span>
            </button>
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 600, fontSize: '1.05rem' }}>{step.question}</span>
              <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>
                {step.step} of {HIRE_STEPS.length}
              </span>
            </div>

            {step.type === 'radio' && (
              <div className="hire-options">
                {step.options.map((opt) => {
                  const selected = form[step.key] === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      className={`hire-option ${selected ? 'is-selected' : ''}`}
                      onClick={() => setForm((prev) => ({ ...prev, [step.key]: opt }))}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: '0.9rem',
                          height: '0.9rem',
                          borderRadius: '50%',
                          border: '2px solid currentColor',
                          display: 'grid',
                          placeItems: 'center',
                          flexShrink: 0,
                        }}
                      >
                        {selected && (
                          <span
                            style={{
                              width: '0.45rem',
                              height: '0.45rem',
                              borderRadius: '50%',
                              background: 'currentColor',
                            }}
                          />
                        )}
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {step.type === 'textarea' && (
              <div style={{ marginBlock: '1.5rem' }}>
                <textarea
                  rows={4}
                  className="hire-textarea"
                  placeholder={step.placeholder}
                  value={form.brief}
                  onChange={(e) => setForm((prev) => ({ ...prev, brief: e.target.value }))}
                />
              </div>
            )}

            {step.type === 'contact' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBlock: '1.5rem' }}>
                <input
                  type="text"
                  className="hire-input"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => {
                    setError('');
                    setForm((prev) => ({ ...prev, name: e.target.value }));
                  }}
                />
                <input
                  type="email"
                  className="hire-input"
                  placeholder="Your email *"
                  required
                  value={form.email}
                  onChange={(e) => {
                    setError('');
                    setForm((prev) => ({ ...prev, email: e.target.value }));
                  }}
                />
                <input
                  type="tel"
                  className="hire-input"
                  placeholder="Your phone number *"
                  required
                  value={form.phone}
                  onChange={(e) => {
                    setError('');
                    setForm((prev) => ({ ...prev, phone: e.target.value }));
                  }}
                />
                {error && (
                  <div style={{ fontSize: '0.84rem', color: '#E8524A' }}>
                    <p>{error}</p>
                    <a
                      href={buildMailtoHref()}
                      style={{
                        display: 'inline-block',
                        marginTop: '0.35rem',
                        textDecoration: 'underline',
                        color: 'var(--foreground)',
                      }}
                    >
                      Open pre-filled email in your mail app ↗
                    </a>
                  </div>
                )}
              </div>
            )}

            <div className="hire-footer">
              <span>I reply within one business day.</span>
              <div style={{ display: 'flex', gap: '0.6rem' }}>
                {stepIdx > 0 && (
                  <button
                    type="button"
                    className="btn-secondary"
                    style={{ padding: '0.55rem 1rem', fontSize: '0.84rem' }}
                    onClick={() => {
                      setError('');
                      setStepIdx((i) => i - 1);
                    }}
                    disabled={sending}
                  >
                    Back
                  </button>
                )}
                {stepIdx < HIRE_STEPS.length - 1 ? (
                  <button
                    type="button"
                    className="btn-primary"
                    style={{ padding: '0.5rem 1.15rem', fontSize: '0.84rem' }}
                    onClick={() => setStepIdx((i) => i + 1)}
                  >
                    <span>Next ↗</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn-primary"
                    style={{ padding: '0.5rem 1.15rem', fontSize: '0.84rem' }}
                    onClick={handleSubmit}
                    disabled={sending}
                  >
                    <span>{sending ? 'Sending...' : 'Send ↗'}</span>
                  </button>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

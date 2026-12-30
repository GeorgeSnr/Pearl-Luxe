'use client';

import { FormEvent, useState } from 'react';

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

export default function TeamInquiryForm() {
  const [status, setStatus] = useState<FormStatus>('idle');
  const [error, setError] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setStatus('submitting');

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get('name') ?? '').trim(),
      email: String(formData.get('email') ?? '').trim(),
      phone: String(formData.get('phone') ?? '').trim(),
      company: String(formData.get('company') ?? '').trim(),
      service: String(formData.get('service') ?? '').trim(),
      message: String(formData.get('message') ?? '').trim(),
    };

    try {
      const response = await fetch('/api/team-inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await response.json() as { ok?: boolean; message?: string };

      if (!response.ok || !result.ok) {
        throw new Error(result.message || 'Unable to prepare your inquiry. Please try again.');
      }

      const subject = encodeURIComponent(`Pearl Luxe inquiry — ${payload.service}`);
      const body = encodeURIComponent(
        `Name: ${payload.name}\nEmail: ${payload.email}\nPhone / WhatsApp: ${payload.phone}\nCompany: ${payload.company || 'Not provided'}\nService: ${payload.service}\n\nTravel details:\n${payload.message}`,
      );
      setStatus('success');
      form.reset();
      window.location.href = `mailto:hello@pearlluxe.ug?subject=${subject}&body=${body}`;
    } catch (submissionError) {
      setStatus('error');
      setError(submissionError instanceof Error ? submissionError.message : 'Unable to prepare your inquiry. Please try again.');
    }
  }

  return (
    <section className="team-inquiry" id="team-inquiry">
      <div className="team-inquiry-copy">
        <p className="section-kicker">CONTACT OUR TEAM</p>
        <h2>Tell us what your journey needs.</h2>
        <p>Share a few details and we’ll prepare a response around your schedule, guests and preferred vehicle.</p>
      </div>
      <form className="team-inquiry-form" onSubmit={handleSubmit}>
        <div className="team-field-row">
          <label>
            Full name
            <input name="name" type="text" autoComplete="name" required maxLength={120} />
          </label>
          <label>
            Email
            <input name="email" type="email" autoComplete="email" required maxLength={254} />
          </label>
        </div>
        <div className="team-field-row">
          <label>
            Phone / WhatsApp
            <input name="phone" type="tel" autoComplete="tel" required maxLength={40} />
          </label>
          <label>
            Company
            <input name="company" type="text" autoComplete="organization" maxLength={160} />
          </label>
        </div>
        <label>
          How can we help?
          <select name="service" defaultValue="Business travel">
            <option>Business travel</option>
            <option>Airport transfer</option>
            <option>Multi-day itinerary</option>
            <option>Delegation or group transport</option>
            <option>Boat hire</option>
            <option>Other</option>
          </select>
        </label>
        <label>
          Travel details
          <textarea name="message" required maxLength={2000} rows={5} placeholder="Dates, locations, number of guests and any special requirements" />
        </label>
        {error && <p className="team-form-error" role="alert">{error}</p>}
        {status === 'success' && <p className="team-form-success" role="status">Thank you. Your email app should now be open to send your inquiry.</p>}
        <button className="team-submit" type="submit" disabled={status === 'submitting'}>
          {status === 'submitting' ? 'Preparing inquiry...' : 'Send to our team'}
        </button>
      </form>
    </section>
  );
}

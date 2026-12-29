import { useState } from 'react';
import { Send, CheckCircle2, RotateCcw } from 'lucide-react';
import './ContactForm.css';

const INITIAL_FORM = {
  fullName: '',
  phone: '',
  email: '',
  subject: 'General Information',
  message: '',
};

const SUBJECT_OPTIONS = [
  'General Information',
  'Clinic Timings',
  'Location & Directions',
  'Other',
];

export default function ContactForm() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (values) => {
    const next = {};

    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }

    const cleanedPhone = values.phone.replace(/[^\d]/g, '');
    if (!cleanedPhone || cleanedPhone.length < 10) {
      next.phone = 'Please enter a valid 10-digit phone number.';
    }

    if (values.email.trim()) {
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim());
      if (!emailOk) {
        next.email = 'Please enter a valid email address.';
      }
    }

    if (!values.message.trim() || values.message.trim().length < 8) {
      next.message = 'Please enter a brief message (at least 8 characters).';
    }

    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setErrors({});
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div className="contact-form-card contact-form-card--success" role="status" aria-live="polite">
        <div className="contact-form__success-icon" aria-hidden="true">
          <CheckCircle2 size={38} />
        </div>
        <h3 className="contact-form__success-title">Message Received</h3>
        <p className="contact-form__success-text">
          Thank you, <strong>{formData.fullName}</strong>. Your general enquiry regarding{' '}
          <strong>{formData.subject}</strong> has been noted. For immediate clinic
          information during working hours, please call <strong>09156332466</strong>.
        </p>
        <p className="contact-form__demo-note">
          Note: Please avoid sharing sensitive personal medical records via website forms.
        </p>
        <button type="button" onClick={handleReset} className="contact-form__reset">
          <RotateCcw size={16} aria-hidden="true" />
          <span>Send Another Message</span>
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form-card" onSubmit={handleSubmit} noValidate>
      <div className="contact-form__head">
        <span className="section-eyebrow">General Enquiry</span>
        <h3 className="contact-form__title">Send a Message</h3>
        <p className="contact-form__subtitle">
          Reach out for clinic directions, timings, or general information. Please do not share
          confidential medical details here.
        </p>
      </div>

      <div className="contact-form__row">
        <div className="contact-form__field">
          <label htmlFor="cf-fullName">
            Full Name <span className="contact-form__req">*</span>
          </label>
          <input
            id="cf-fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            value={formData.fullName}
            onChange={handleChange}
            className={errors.fullName ? 'has-error' : ''}
            aria-invalid={Boolean(errors.fullName)}
          />
          {errors.fullName && <span className="contact-form__error">{errors.fullName}</span>}
        </div>

        <div className="contact-form__field">
          <label htmlFor="cf-phone">
            Phone Number <span className="contact-form__req">*</span>
          </label>
          <input
            id="cf-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="e.g. 9876543210"
            value={formData.phone}
            onChange={handleChange}
            className={errors.phone ? 'has-error' : ''}
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone && <span className="contact-form__error">{errors.phone}</span>}
        </div>
      </div>

      <div className="contact-form__row">
        <div className="contact-form__field">
          <label htmlFor="cf-email">Email Address (Optional)</label>
          <input
            id="cf-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={handleChange}
            className={errors.email ? 'has-error' : ''}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && <span className="contact-form__error">{errors.email}</span>}
        </div>

        <div className="contact-form__field">
          <label htmlFor="cf-subject">Topic</label>
          <select
            id="cf-subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
          >
            {SUBJECT_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="contact-form__field">
        <label htmlFor="cf-message">
          Message <span className="contact-form__req">*</span>
        </label>
        <textarea
          id="cf-message"
          name="message"
          rows="4"
          placeholder="How can we assist you with general clinic information?"
          value={formData.message}
          onChange={handleChange}
          className={errors.message ? 'has-error' : ''}
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message && <span className="contact-form__error">{errors.message}</span>}
      </div>

      <button type="submit" className="contact-form__submit">
        <Send size={17} aria-hidden="true" />
        <span>Submit Enquiry</span>
      </button>
    </form>
  );
}

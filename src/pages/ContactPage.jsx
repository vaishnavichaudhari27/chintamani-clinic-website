import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock, ExternalLink } from 'lucide-react';
import Reveal from '../components/Reveal';
import ContactForm from '../components/ContactForm';
import clinicInterior from '../assets/clinic-interior.jpg';
import wellnessServices from '../assets/wellness-services.jpg';
import { CLINIC_INFO } from '../config/clinicData';
import './ContactPage.css';

export default function ContactPage() {
  return (
    <div className="contact-page">
      <section className="page-banner">
        <div
          className="page-banner__bg"
          style={{ backgroundImage: `url(${clinicInterior})` }}
          aria-hidden="true"
        />
        <div className="page-banner__scrim" aria-hidden="true" />
        <div className="container">
          <p className="page-banner__breadcrumb">
            <Link to="/">Home</Link> <span aria-hidden="true">/</span>{' '}
            <span>Contact &amp; Timings</span>
          </p>
          <h1 className="page-banner__title">Contact &amp; Timings</h1>
          <p className="page-banner__subtitle">
            Clinic address, phone details, working hours and general enquiry form for{' '}
            {CLINIC_INFO.name}, Magarpatta, Pune.
          </p>
        </div>
      </section>

      {/* Info Cards — Warm cream backdrop with dark green cards */}
      <section className="section bg-blur-section">
        <div
          className="bg-blur-layer bg-blur-layer--soft"
          style={{ backgroundImage: `url(${wellnessServices})` }}
          aria-hidden="true"
        />
        <div className="bg-blur-scrim bg-blur-scrim--cream" aria-hidden="true" />

        <div className="container">
          <div className="contact-grid">
            {/* Address Card */}
            <Reveal delay={40}>
              <article className="contact-card">
                <div className="contact-card__icon" aria-hidden="true">
                  <MapPin size={26} />
                </div>
                <h2 className="contact-card__title">Clinic Address</h2>
                <div className="contact-card__rule" aria-hidden="true" />
                <p className="contact-card__text">
                  {CLINIC_INFO.address.line1}
                  <br />
                  {CLINIC_INFO.address.line2}
                </p>
                <a
                  href={CLINIC_INFO.map.queryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-gold contact-card__action"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink size={16} aria-hidden="true" />
                </a>
              </article>
            </Reveal>

            {/* Phone Card */}
            <Reveal delay={120}>
              <article className="contact-card">
                <div className="contact-card__icon" aria-hidden="true">
                  <Phone size={26} />
                </div>
                <h2 className="contact-card__title">Phone Number</h2>
                <div className="contact-card__rule" aria-hidden="true" />
                <p className="contact-card__phone">
                  <a href={CLINIC_INFO.phoneHref}>{CLINIC_INFO.phone}</a>
                </p>
                <p className="contact-card__subtext">
                  Available during regular clinic working hours.
                </p>
                <div className="contact-card__socials">
                  <a
                    href={CLINIC_INFO.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-pill"
                  >
                    Instagram
                  </a>
                  <a
                    href={CLINIC_INFO.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-pill"
                  >
                    Facebook
                  </a>
                </div>
              </article>
            </Reveal>

            {/* Timings Card */}
            <Reveal delay={200}>
              <article className="contact-card">
                <div className="contact-card__icon" aria-hidden="true">
                  <Clock size={26} />
                </div>
                <h2 className="contact-card__title">Working Hours</h2>
                <div className="contact-card__rule" aria-hidden="true" />
                <ul className="contact-timings">
                  {CLINIC_INFO.timings.map((slot) => (
                    <li key={slot.day}>
                      <span className="contact-timings__day">{slot.day}</span>
                      <span
                        className={`contact-timings__hours ${
                          slot.hours === 'Closed' ? 'contact-timings__hours--closed' : ''
                        }`}
                      >
                        {slot.hours}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Contact Form + Interactive Map Section */}
      <section className="section bg-blur-section">
        <div
          className="bg-blur-layer bg-blur-layer--soft"
          style={{ backgroundImage: `url(${clinicInterior})` }}
          aria-hidden="true"
        />
        <div className="bg-blur-scrim bg-blur-scrim--cream" aria-hidden="true" />

        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="section-eyebrow">Get in Touch</span>
              <h2 className="section-title">Enquiry Form &amp; Location Map</h2>
              <div className="gold-divider" aria-hidden="true" />
              <p className="section-subtitle">{CLINIC_INFO.address.full}</p>
            </div>
          </Reveal>

          <div className="contact-main-grid">
            <Reveal direction="left">
              <ContactForm />
            </Reveal>

            <Reveal direction="right" delay={100}>
              <div className="contact-map-frame">
                <iframe
                  title="Google Maps location for Chintamani Clinic, Destination Center, Magarpatta, Pune"
                  src={CLINIC_INFO.map.embedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}

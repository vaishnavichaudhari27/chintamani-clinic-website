import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock } from 'lucide-react';
import logo from '../assets/chintamani-logo.png';
import { CLINIC_INFO, NAV_LINKS } from '../config/clinicData';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        {/* Brand Column */}
        <div className="site-footer__brand">
          <Link to="/" className="site-footer__logo-link" aria-label={CLINIC_INFO.name}>
            <img
              src={logo}
              alt="Chintamani Clinic official logo"
              className="site-footer__logo"
            />
          </Link>
          <h3 className="site-footer__title">{CLINIC_INFO.name}</h3>
          <p className="site-footer__tagline">{CLINIC_INFO.tagline}</p>
          <p className="site-footer__desc">
            Personalized homoeopathic consultation and holistic wellness guidance
            for individuals and families in Magarpatta, Pune.
          </p>
        </div>

        {/* Navigation Links */}
        <div className="site-footer__col">
          <h4 className="site-footer__heading">Navigation</h4>
          <ul className="site-footer__links">
            {NAV_LINKS.map((item) => (
              <li key={item.path}>
                <Link to={item.path} className="site-footer__link">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Address & Phone */}
        <div className="site-footer__col">
          <h4 className="site-footer__heading">Clinic Information</h4>
          <ul className="site-footer__info">
            <li>
              <MapPin size={17} className="site-footer__icon" aria-hidden="true" />
              <span>
                {CLINIC_INFO.address.line1} {CLINIC_INFO.address.line2}
              </span>
            </li>
            <li>
              <Phone size={17} className="site-footer__icon" aria-hidden="true" />
              <a href={CLINIC_INFO.phoneHref} className="site-footer__link">
                {CLINIC_INFO.phone}
              </a>
            </li>
            <li>
              <Clock size={17} className="site-footer__icon" aria-hidden="true" />
              <span>Mon–Fri: 9 AM–8 PM &bull; Sat: 10 AM–7 PM &bull; Sun: Closed</span>
            </li>
          </ul>
        </div>

        {/* Social Links */}
        <div className="site-footer__col">
          <h4 className="site-footer__heading">Connect</h4>
          <p className="site-footer__social-note">
            Follow Chintamani Clinic on social media for general health awareness updates.
          </p>
          <div className="site-footer__socials">
            <a
              href={CLINIC_INFO.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="site-footer__social-link"
              aria-label="Visit Chintamani Clinic on Instagram"
            >
              Instagram
            </a>
            <a
              href={CLINIC_INFO.social.facebook}
              target="_blank" 
              rel="noopener noreferrer"
              className="site-footer__social-link"
              aria-label="Visit Chintamani Clinic on Facebook"
            >
              Facebook
            </a>
          </div>
        </div>
      </div>

      <div className="site-footer__bottom">
        <div className="container site-footer__bottom-inner">
          <p>
            &copy; {currentYear} {CLINIC_INFO.name}, Magarpatta, Pune. All rights reserved.
          </p>
          <p className="site-footer__compliance-note">
            Informational website for general healthcare awareness.
          </p>
        </div>
      </div>
    </footer>
  );
}

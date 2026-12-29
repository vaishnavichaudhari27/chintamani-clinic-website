import './ServiceCard.css';

/* Bespoke, domain-authentic healthcare SVG icons for each service */
const SERVICE_ICONS = {
  'homoeopathic-consultation': (
    <svg viewBox="0 0 48 48" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {/* Homoeopathic vial */}
      <rect x="14" y="16" width="14" height="24" rx="4" />
      <path d="M17 16v-4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v4" />
      <line x1="16" y1="7" x2="26" y2="7" />
      <line x1="14" y1="24" x2="28" y2="24" />
      {/* Globules inside */}
      <circle cx="18.5" cy="34" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="23.5" cy="34" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="21" cy="30.5" r="1.4" fill="currentColor" stroke="none" />
      {/* Healing leaf */}
      <path d="M31 28c6.5-1.5 10-7.5 10-15-6.5 1-11.5 5-12 11.5 0 1.4.4 2.7 2 3.5Z" fill="currentColor" fillOpacity="0.16" />
      <path d="M30 29c3-4 6-8 9.5-12.5" />
    </svg>
  ),

  'womens-health': (
    <svg viewBox="0 0 48 48" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {/* Balanced lotus / feminine wellness emblem */}
      <path d="M24 10c-4 5.5-5 11.5 0 18 5-6.5 4-12.5 0-18Z" fill="currentColor" fillOpacity="0.18" />
      <path d="M24 28c-6.5-1-12-5.5-13-13 6 1.5 10.5 5.5 13 13Z" fill="currentColor" fillOpacity="0.12" />
      <path d="M24 28c6.5-1 12-5.5 13-13-6 1.5-10.5 5.5-13 13Z" fill="currentColor" fillOpacity="0.12" />
      <path d="M12 31c3.5 3.5 7.5 5 12 5s8.5-1.5 12-5" />
      <circle cx="24" cy="40" r="1.8" fill="currentColor" stroke="none" />
    </svg>
  ),

  'pregnancy-maternal-wellness': (
    <svg viewBox="0 0 48 48" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {/* Protective maternal heart */}
      <path d="M24 38s-12-7.8-12-16.5A6.8 6.8 0 0 1 24 16.8a6.8 6.8 0 0 1 12 4.7C36 30.2 24 38 24 38Z" fill="currentColor" fillOpacity="0.14" />
      {/* Inner gentle sprout / new life */}
      <circle cx="24" cy="22.5" r="3" />
      <path d="M19 29.5c1.5-2.2 3.2-3.2 5-3.2s3.5 1 5 3.2" />
      {/* Subtle halo curve */}
      <path d="M14 11c2.8-2.6 6.2-4 10-4s7.2 1.4 10 4" opacity="0.65" />
    </svg>
  ),

  'lactation-breastfeeding-support': (
    <svg viewBox="0 0 48 48" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {/* Nourishing droplet */}
      <path d="M24 8c0 0-10 11.2-10 18.5a10 10 0 0 0 20 0C34 19.2 24 8 24 8Z" fill="currentColor" fillOpacity="0.15" />
      {/* Inner highlight & caring crescent */}
      <path d="M20.5 27.5a4.5 4.5 0 0 0 5.5 3.8" />
      <circle cx="24" cy="22" r="2.2" fill="currentColor" stroke="none" />
      {/* Gentle cradling leaf curve */}
      <path d="M10 38c4.5 3 9 4 14 4s9.5-1 14-4" />
    </svg>
  ),

  'child-healthcare': (
    <svg viewBox="0 0 48 48" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {/* Growing child sprout & gentle star */}
      <circle cx="24" cy="14" r="4.5" fill="currentColor" fillOpacity="0.18" />
      <path d="M16 25c2.2-2.8 4.8-4 8-4s5.8 1.2 8 4" />
      <path d="M24 21v17" />
      {/* Two nurturing growth leaves */}
      <path d="M24 33c-5.5 0-9.5-3.5-10-8 5.2 0 9 3 10 8Z" fill="currentColor" fillOpacity="0.14" />
      <path d="M24 33c5.5 0 9.5-3.5 10-8-5.2 0-9 3-10 8Z" fill="currentColor" fillOpacity="0.14" />
      <path d="M16 39h16" />
    </svg>
  ),

  'nutrition-lifestyle-guidance': (
    <svg viewBox="0 0 48 48" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {/* Wholesome bowl */}
      <path d="M9 24h30a15 15 0 0 1-30 0Z" fill="currentColor" fillOpacity="0.14" />
      <line x1="16" y1="39.5" x2="32" y2="39.5" />
      {/* Fresh leaves rising above bowl */}
      <path d="M24 24c0-7-5.5-12-12-12 0 6.5 5 12 12 12Z" fill="currentColor" fillOpacity="0.18" />
      <path d="M24 24c0-6.5 5.2-11.5 11.5-11.5-.2 6.2-5 11.5-11.5 11.5Z" fill="currentColor" fillOpacity="0.12" />
      <circle cx="24" cy="10" r="1.8" fill="currentColor" stroke="none" />
    </svg>
  ),

  'bach-flower-remedies': (
    <svg viewBox="0 0 48 48" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {/* Five-petal Bach blossom */}
      <path d="M24 18c-3.5-5-3.5-10 0-10s3.5 5 0 10Z" fill="currentColor" fillOpacity="0.18" />
      <path d="M24 18c4-4.5 9.5-4.5 9.5-1s-5 4.5-9.5 1Z" fill="currentColor" fillOpacity="0.14" />
      <path d="M24 18c-4-4.5-9.5-4.5-9.5-1s5 4.5 9.5 1Z" fill="currentColor" fillOpacity="0.14" />
      <path d="M24 18c5.5 0 9.5 4.5 7 7.5s-6.5 0-7-7.5Z" fill="currentColor" fillOpacity="0.14" />
      <path d="M24 18c-5.5 0-9.5 4.5-7 7.5s6.5 0 7-7.5Z" fill="currentColor" fillOpacity="0.14" />
      <circle cx="24" cy="19" r="2.2" fill="currentColor" stroke="none" />
      {/* Stem & delicate leaf */}
      <path d="M24 23v17" />
      <path d="M24 34c4.5 0 7.5-2.5 8-6-4 0-7 2-8 6Z" fill="currentColor" fillOpacity="0.16" />
    </svg>
  ),

  'geriatric-healthcare': (
    <svg viewBox="0 0 48 48" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {/* Supportive caring hands cradling a heart */}
      <path d="M24 26s-7-4.5-7-9.6a3.9 3.9 0 0 1 7-2.4 3.9 3.9 0 0 1 7 2.4c0 5.1-7 9.6-7 9.6Z" fill="currentColor" fillOpacity="0.2" />
      <path d="M9 28c0-2 1.8-3 3.5-2l5.5 4" />
      <path d="M9 28v5c0 4.5 4 7 9.5 7h11c5.5 0 9.5-2.5 9.5-7v-5" />
      <path d="M39 28c0-2-1.8-3-3.5-2l-5.5 4" />
      <line x1="18" y1="34" x2="30" y2="34" />
    </svg>
  ),
};

export default function ServiceCard({ service, index = 0, variant = 'light', detailed = false }) {
  const iconMarkup = SERVICE_ICONS[service.id] || SERVICE_ICONS['homoeopathic-consultation'];
  const numberLabel = String(index + 1).padStart(2, '0');

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 6;
    const rotateX = ((0.5 - (y / rect.height)) * 6);
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
    card.style.setProperty('--tilt-x', `${rotateX.toFixed(2)}deg`);
    card.style.setProperty('--tilt-y', `${rotateY.toFixed(2)}deg`);
  };

  const handleMouseLeave = (e) => {
    const card = e.currentTarget;
    card.style.setProperty('--tilt-x', '0deg');
    card.style.setProperty('--tilt-y', '0deg');
  };

  return (
    <article
      className={`service-card service-card--${variant}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="service-card__spotlight" aria-hidden="true" />
      <div className="service-card__top">
        <div className="service-card__icon-ring">
          <div className="service-card__icon-wrap">
            {iconMarkup}
          </div>
        </div>
        <span className="service-card__number" aria-hidden="true">
          {numberLabel}
        </span>
      </div>

      <h3 className="service-card__title">{service.title}</h3>
      <div className="service-card__divider" aria-hidden="true" />
      <p className="service-card__text">
        {detailed ? service.description : service.shortDescription}
      </p>
    </article>
  );
}

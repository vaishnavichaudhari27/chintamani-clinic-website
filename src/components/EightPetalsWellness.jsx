import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import logo from '../assets/chintamani-logo.png';
import petalImage from '../assets/wellness-petal.png';
import './EightPetalsWellness.css';

/* Crisp, deep-olive-green botanical/wellness icons matching each petal */
const PETAL_ICONS = {
  'homoeopathic-consultation': (
    <svg viewBox="0 0 36 36" width="24" height="24" fill="currentColor" aria-hidden="true">
      {/* Mortar & pestle */}
      <path d="M23.5 5.5a2 2 0 0 1 2.8.2 2 2 0 0 1-.2 2.8l-5.7 5.2-2.6-2.6 5.7-5.6Z" />
      <path d="M6 16h24c-.5 6.8-4.5 11-12 11S6.5 22.8 6 16Z" />
      <rect x="12" y="27.5" width="12" height="3" rx="1.5" />
    </svg>
  ),
  'womens-health': (
    <svg viewBox="0 0 36 36" width="24" height="24" fill="currentColor" aria-hidden="true">
      {/* Feminine profile & wellness heart */}
      <path d="M16.5 6.5c-4.5 0-7.5 3.6-7.5 8 0 3.2 1.2 5.4 2.5 7.4-.2 1.7-.7 3.4-1.8 4.8-.6.8 0 1.8 1 1.8h12.6c1 0 1.6-1 1-1.9-1.1-1.5-1.5-3.2-1.6-4.7 1.1-.8 2.1-1.9 2.3-3.1.2-.8-.3-1.4-.9-1.7.7-.9.8-2.2.3-3.2-.6-1.2-1.5-2-2.1-3.3-1-2.5-3-4.1-5.8-4.1Z" />
      <path d="M27.6 21.5s-3.3-2.1-3.3-4.4a1.85 1.85 0 0 1 3.3-1.1 1.85 1.85 0 0 1 3.3 1.1c0 2.3-3.3 4.4-3.3 4.4Z" />
    </svg>
  ),
  'pregnancy-maternal-wellness': (
    <svg viewBox="0 0 36 36" width="24" height="24" fill="currentColor" aria-hidden="true">
      {/* Expectant mother silhouette */}
      <circle cx="17" cy="8.2" r="3.4" />
      <path d="M15.2 12.6c-2.6.8-4.2 3.3-4.2 6.8 0 2.2.7 4.2 1.7 5.7V30a1.5 1.5 0 0 0 1.5 1.5h4.3a1.5 1.5 0 0 0 1.5-1.5v-2.6c2.8-1 4.8-3.4 4.8-6.4 0-3-1.9-5.4-4.6-6.2l-1.5-1.6a3 3 0 0 0-3.5-.6Z" />
      <path d="M18 19.2s-2.2-1.3-2.2-2.9a1.25 1.25 0 0 1 2.2-.75 1.25 1.25 0 0 1 2.2.75c0 1.6-2.2 2.9-2.2 2.9Z" fill="#FFFDF5" opacity="0.88" />
    </svg>
  ),
  'lactation-breastfeeding-support': (
    <svg viewBox="0 0 36 36" width="24" height="24" fill="currentColor" aria-hidden="true">
      {/* Mother cradling infant */}
      <circle cx="16.5" cy="8.5" r="3.3" />
      <path d="M13 13c-2.4 1.1-3.8 3.6-3.8 6.8V29a2 2 0 0 0 2 2h10.5a2 2 0 0 0 2-2v-3.5c2.2-1.2 3.3-3.5 3.1-5.8-.2-2.5-2.1-4.3-4.6-4.7-.5-1.4-1.8-2.3-3.4-2.3H13Z" />
      <circle cx="21.5" cy="19.8" r="2.2" fill="#FFFDF5" opacity="0.92" />
      <path d="M15.6 22.8c1.7 1.3 4.2 1.6 6.2.8" stroke="#FFFDF5" strokeWidth="1.6" strokeLinecap="round" fill="none" opacity="0.9" />
    </svg>
  ),
  'child-healthcare': (
    <svg viewBox="0 0 36 36" width="24" height="24" fill="currentColor" aria-hidden="true">
      {/* Two cheerful children faces */}
      <circle cx="12.5" cy="19" r="6" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <path d="M6.8 17c1.6-3 4.4-4 6.2-3.7 1.8.3 3.7 1.6 4.7 3.7-1.6-1-3.2-1.4-5.2-1.4-2.1 0-3.8.5-5.7 1.4Z" />
      <circle cx="10.6" cy="18.6" r="1" />
      <circle cx="14.4" cy="18.6" r="1" />
      <path d="M10.5 21.3c1.1 1 2.9 1 4 0" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />

      <circle cx="23.8" cy="19" r="6" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <path d="M18.2 16.8c1.8-2.8 4-3.6 5.8-3.6 1.8 0 3.9.9 5.5 3.6-1.8-1-3.5-1.4-5.5-1.4s-3.9.4-5.8 1.4Z" />
      <circle cx="21.9" cy="18.6" r="1" />
      <circle cx="25.7" cy="18.6" r="1" />
      <path d="M21.8 21.3c1.1 1 2.9 1 4 0" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  ),
  'nutrition-lifestyle-guidance': (
    <svg viewBox="0 0 36 36" width="24" height="24" fill="currentColor" aria-hidden="true">
      {/* Crisp apple with leaf */}
      <path d="M18.5 11.2c0-2.6 1.8-4.5 4.2-4.8-.1 2.5-1.7 4.4-4.2 4.8Z" />
      <path d="M17.2 11.6c-1.1-2-2.4-2.9-3.6-3.1" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M18 12.2c-1.8 0-2.7-1.1-4.8-1.1-3.7 0-6.2 3.3-6.2 7.8 0 5.5 3.4 10.6 7.1 10.6 1.5 0 2.5-.8 3.9-.8s2.4.8 3.9.8c3.7 0 7.1-5.1 7.1-10.6 0-4.5-2.5-7.8-6.2-7.8-2.1 0-3 1.1-4.8 1.1Z" />
    </svg>
  ),
  'bach-flower-remedies': (
    <svg viewBox="0 0 36 36" width="24" height="24" fill="currentColor" aria-hidden="true">
      {/* Symmetric Bach lotus blossom */}
      <path d="M18 7.5c-2.6 4-3.1 9.5 0 15.2 3.1-5.7 2.6-11.2 0-15.2Z" />
      <path d="M16.2 22.8C11.4 20.6 8.2 16 7.8 10.8c4.6 1.5 7.4 5.8 8.4 12Z" />
      <path d="M19.8 22.8c4.8-2.2 8-6.8 8.4-12-4.6 1.5-7.4 5.8-8.4 12Z" />
      <path d="M14.5 24.4C9.4 24.2 5.4 21.5 4.2 17.5c4.6-.2 8.2 2.4 10.3 6.9Z" />
      <path d="M21.5 24.4c5.1-.2 9.1-2.9 10.3-6.9-4.6-.2-8.2 2.4-10.3 6.9Z" />
      <path d="M10.5 27c2.4 1.6 5 2.3 7.5 2.3s5.1-.7 7.5-2.3" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  ),
  'geriatric-healthcare': (
    <svg viewBox="0 0 36 36" width="24" height="24" fill="currentColor" aria-hidden="true">
      {/* Two senior adults side by side */}
      <circle cx="12.5" cy="9.5" r="3" />
      <path d="M8.5 16.5a4 4 0 0 1 8 0v6.5h-1.8V30h-4.4v-7H8.5v-6.5Z" />
      <circle cx="23.5" cy="9.5" r="3" />
      <path d="M19.5 16.5a4 4 0 0 1 8 0v6.5h-1.8V30h-4.4v-7h-1.8v-6.5Z" />
    </svg>
  ),
};

const WELLNESS_PETALS = [
  {
    id: 'homoeopathic-consultation',
    number: '01',
    angle: 0,
    title: 'Homoeopathic Consultation',
    shortNote:
      'Individualized consultations rooted in attentive listening, personal health background, and holistic awareness.',
    details: [
      'Individualized homoeopathic consultation.',
      'Acute and chronic health concerns.',
      'Consultation across different age groups.',
    ],
  },
  {
    id: 'womens-health',
    number: '02',
    angle: 45,
    title: "Women's Health",
    shortNote:
      'Dedicated wellness guidance addressing the evolving health needs of women across every stage of life.',
    details: [
      'Menstrual health concerns.',
      'PCOS and hormonal health.',
      'Menopause and midlife wellness.',
      'Reproductive health guidance.',
      "General women's healthcare.",
    ],
  },
  {
    id: 'pregnancy-maternal-wellness',
    number: '03',
    angle: 90,
    title: 'Pregnancy & Maternal Wellness',
    shortNote:
      'Calm, supportive guidance centered on maternal comfort, nourishment, and balanced everyday routines.',
    details: [
      'Antenatal wellness guidance.',
      'Postnatal health and recovery.',
      'Maternal nutrition.',
      'Pregnancy-related lifestyle guidance.',
      'Maternity yoga and meditation guidance.',
    ],
  },
  {
    id: 'lactation-breastfeeding-support',
    number: '04',
    angle: 135,
    title: 'Lactation & Breastfeeding Support',
    shortNote:
      'Practical, reassuring education and awareness for mothers navigating breastfeeding and infant nourishment.',
    details: [
      'Breastfeeding counselling and education.',
      'Lactation nutrition guidance.',
      'Common breastfeeding challenges.',
      'Infant feeding guidance.',
    ],
  },
  {
    id: 'child-healthcare',
    number: '05',
    angle: 180,
    title: 'Child Healthcare',
    shortNote:
      'Thoughtful, family-oriented consultations and health awareness supporting growing children.',
    details: [
      'Homoeopathic consultation for children.',
      'General child health guidance.',
      'Nutrition and healthy growth.',
      'Immunity and healthy lifestyle education.',
      'Parent counselling and health awareness.',
    ],
  },
  {
    id: 'nutrition-lifestyle-guidance',
    number: '06',
    angle: 225,
    title: 'Nutrition & Lifestyle Guidance',
    shortNote:
      'Structured dietary and routine education designed for sustainable balance and preventive awareness.',
    details: [
      'Personalized nutrition guidance.',
      'Healthy weight management.',
      'Nutrition after 40.',
      'Lifestyle modification.',
      'Preventive health and wellness education.',
    ],
  },
  {
    id: 'bach-flower-remedies',
    number: '07',
    angle: 270,
    title: 'Bach Flower Remedies',
    shortNote:
      'Gentle floral essence guidance as a complementary approach to emotional balance and mindful living.',
    details: [
      'Consultation and guidance on Bach Flower Remedies.',
      'Complementary wellness approach.',
    ],
  },
  {
    id: 'geriatric-healthcare',
    number: '08',
    angle: 315,
    title: 'Geriatric Healthcare',
    shortNote:
      'Respectful, individualized consultations focusing on everyday comfort and quality of life for senior adults.',
    details: [
      'Homoeopathic consultation for older adults.',
      'General wellness guidance.',
      'Individual healthcare needs.',
      'Quality-of-life-focused wellness guidance.',
    ],
  },
];

// Radial center for both the diamond-lotus petal artwork & upright service content
const PETAL_RADIUS_PERCENT = 31.2;

function getRadialPosition(angleDeg, radius = PETAL_RADIUS_PERCENT) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  const x = 50 + radius * Math.cos(rad);
  const y = 50 + radius * Math.sin(rad);
  return {
    left: `${x.toFixed(2)}%`,
    top: `${y.toFixed(2)}%`,
  };
}

export default function EightPetalsWellness() {
  const sectionRef = useRef(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [hasBloomed, setHasBloomed] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [rippleKey, setRippleKey] = useState(0);
  const [ripplePos, setRipplePos] = useState({ x: 50, y: 50 });

  const activePetal = WELLNESS_PETALS[selectedIndex];

  useEffect(() => {
    if (hasBloomed) return undefined;
    const node = sectionRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasBloomed(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.14, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasBloomed]);

  const handleSelectPetal = (index, event) => {
    if (event?.currentTarget) {
      const pos = getRadialPosition(WELLNESS_PETALS[index].angle);
      setRipplePos({ x: parseFloat(pos.left), y: parseFloat(pos.top) });
      setRippleKey((k) => k + 1);
    }
    setSelectedIndex(index);
  };

  const handlePetalMove = (e) => {
    const slot = e.currentTarget.closest('.epw__petal-slot');
    if (!slot) return;
    const rect = slot.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    slot.style.setProperty('--petal-rx', `${(-y * 14).toFixed(1)}deg`);
    slot.style.setProperty('--petal-ry', `${(x * 14).toFixed(1)}deg`);
  };

  const handlePetalLeave = (index, e) => {
    const slot = e.currentTarget.closest('.epw__petal-slot');
    if (slot) {
      slot.style.setProperty('--petal-rx', '0deg');
      slot.style.setProperty('--petal-ry', '0deg');
    }
    setHoveredIndex((curr) => (curr === index ? null : curr));
  };

  const handlePrev = () => {
    const nextIdx = (selectedIndex - 1 + WELLNESS_PETALS.length) % WELLNESS_PETALS.length;
    handleSelectPetal(nextIdx);
  };

  const handleNext = () => {
    const nextIdx = (selectedIndex + 1) % WELLNESS_PETALS.length;
    handleSelectPetal(nextIdx);
  };

  return (
    <div
      ref={sectionRef}
      className={`epw ${hasBloomed ? 'epw--bloomed' : ''} ${hoveredIndex !== null ? 'epw--has-hover' : ''}`}
    >
      {/* Left: Eight Custom Diamond-Lotus Petals Around Original Chintamani Logo */}
      <div className="epw__flower-column">
        <div className="epw__flower-stage">
          {/* Warm golden sun glow behind the flower */}
          <div className="epw__halo" aria-hidden="true" />

          {/* Eight identical custom diamond-lotus petals positioned evenly around center */}
          {WELLNESS_PETALS.map((petal, index) => {
            const isSelected = index === selectedIndex;
            const isHovered = index === hoveredIndex;
            const pos = getRadialPosition(petal.angle);
            // Right dark-green tip of wellness-petal.png points radially outward at angle - 90deg
            const imgRotation = petal.angle - 90;

            return (
              <div
                key={petal.id}
                className={`epw__petal-slot ${isSelected ? 'epw__petal-slot--active' : ''} ${isHovered ? 'epw__petal-slot--hovered' : ''}`}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseMove={handlePetalMove}
                onMouseLeave={(e) => handlePetalLeave(index, e)}
                style={{
                  left: pos.left,
                  top: pos.top,
                  '--petal-delay': `${index * 95}ms`,
                }}
              >
                {/* Exact uploaded petal image (rotated outward from center) */}
                <img
                  src={petalImage}
                  alt=""
                  aria-hidden="true"
                  className="epw__petal-img"
                  style={{ '--img-rot': `${imgRotation}deg` }}
                  draggable={false}
                />

                {/* Upright icon + bold service name centered inside this petal */}
                <button
                  type="button"
                  className="epw__petal-btn"
                  onFocus={() => setHoveredIndex(index)}
                  onBlur={(e) => handlePetalLeave(index, e)}
                  onClick={(e) => handleSelectPetal(index, e)}
                  aria-pressed={isSelected}
                  aria-label={`${petal.title}. View complete service details.`}
                >
                  <span className="epw__petal-icon" aria-hidden="true">
                    {PETAL_ICONS[petal.id]}
                  </span>
                  <span className="epw__petal-label">{petal.title}</span>
                </button>
              </div>
            );
          })}

          {/* Click golden ripple effect positioned over the selected petal */}
          {rippleKey > 0 && (
            <span
              key={rippleKey}
              className="epw__ripple"
              style={{
                left: `${ripplePos.x}%`,
                top: `${ripplePos.y}%`,
              }}
              aria-hidden="true"
            />
          )}

          {/* Luminous Center Original Chintamani Clinic Logo Medallion */}
          <div className="epw__center-medallion">
            <div className="epw__center-ring" aria-hidden="true" />
            <img
              src={logo}
              alt="Chintamani Clinic official logo"
              className="epw__center-logo"
            />
          </div>
        </div>

        <p className="epw__hint">
          Select any petal to explore its consultation &amp; wellness details
        </p>
      </div>

      {/* Right: Elegant Glassmorphism Details Panel */}
      <div className="epw__panel-column">
        <article
          key={activePetal.id}
          className="epw__details-panel"
          aria-live="polite"
          aria-atomic="true"
        >
          <div className="epw__panel-glow" aria-hidden="true" />

          <div className="epw__panel-header">
            <span className="epw__panel-badge">
              Petal {activePetal.number} &middot; of 08
            </span>
            <div className="epw__panel-nav">
              <button
                type="button"
                className="epw__nav-btn"
                onClick={handlePrev}
                aria-label="Previous wellness service"
              >
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="epw__nav-btn"
                onClick={handleNext}
                aria-label="Next wellness service"
              >
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </div>
          </div>

          <h3 className="epw__panel-title">{activePetal.title}</h3>
          <div className="epw__panel-divider" aria-hidden="true" />
          <p className="epw__panel-summary">{activePetal.shortNote}</p>

          <div className="epw__panel-section-label">Key Areas Covered</div>
          <ul className="epw__details-list">
            {activePetal.details.map((item) => (
              <li key={item} className="epw__details-item">
                <CheckCircle2
                  size={18}
                  className="epw__details-icon"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Quick-select dots for fast mobile/desktop browsing */}
          <div className="epw__panel-dots" aria-label="Select a service petal">
            {WELLNESS_PETALS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                className={`epw__panel-dot ${idx === selectedIndex ? 'epw__panel-dot--active' : ''}`}
                onClick={(e) => handleSelectPetal(idx, e)}
                aria-label={`Select ${p.title}`}
                aria-pressed={idx === selectedIndex}
              />
            ))}
          </div>
        </article>
      </div>
    </div>
  );
}

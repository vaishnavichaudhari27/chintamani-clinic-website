import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Check, Leaf, MapPin, Clock, Phone, ArrowRight } from 'lucide-react';
import doctorPhoto from '../assets/dr-sumeet-irkal.jpg';
import clinicInterior from '../assets/clinic-interior.jpg';
import clinicExterior from '../assets/clinic-exterior.jpg';
import wellnessServices from '../assets/wellness-services.jpg';
import { CLINIC_INFO } from '../config/clinicData';
import './HeroSlider.css';

const SLIDE_INTERVAL = 3000;

const HIGHLIGHTED_SERVICES = [
  'Homoeopathic Consultation',
  "Women's Health",
  'Pregnancy & Maternal Wellness',
  'Child Healthcare',
  'Nutrition & Lifestyle Guidance',
];

export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const totalSlides = 3;

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(goToNext, SLIDE_INTERVAL);
    return () => clearInterval(timer);
  }, [isPaused, goToNext]);

  return (
    <section
      className="hero-slider"
      aria-roledescription="carousel"
      aria-label="Chintamani Clinic featured highlights"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <div className="hero-slider__viewport">
        {/* SLIDE 1 — Full-view Olive & Gold Editorial Hero with Dr. Sumeet Irkal's Original Photo */}
        <div
          className={`hero-slide hero-slide--doctor ${
            activeIndex === 0 ? 'hero-slide--active' : ''
          }`}
          role="group"
          aria-roledescription="slide"
          aria-label="Slide 1 of 3: Chintamani Clinic & Dr. Sumeet Irkal"
          aria-hidden={activeIndex !== 0}
        >
          {/* Soft blurred clinic background */}
          <img
            src={clinicInterior}
            alt=""
            aria-hidden="true"
            className="hero-slide__doctor-bg"
          />
          <div className="hero-slide__doctor-scrim" aria-hidden="true" />

          {/* Subtle bottom-left cream/gold wave accent */}
          <svg
            className="hero-slide__wave-left"
            viewBox="0 0 420 90"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0,42 C110,12 220,76 380,88 L0,90 Z"
              fill="rgba(248, 243, 223, 0.92)"
            />
            <path
              d="M0,34 C120,2 230,68 410,88"
              fill="none"
              stroke="rgba(222, 192, 72, 0.85)"
              strokeWidth="3"
            />
          </svg>

          {/* Subtle bottom-right olive-gold botanical corner */}
          <div className="hero-slide__corner-leaf" aria-hidden="true">
            <Leaf size={44} strokeWidth={1.5} />
          </div>

          <div className="hero-slide__doctor-inner">
            <div className="hero-slide__doctor-content">
              <div className="hero-slide__eyebrow-row">
                <span className="hero-slide__eyebrow">Magarpatta, Pune</span>
                <span className="hero-slide__eyebrow-line" aria-hidden="true" />
              </div>

              <h1 className="hero-slide__title">{CLINIC_INFO.name}</h1>
              <p className="hero-slide__tagline-main">{CLINIC_INFO.tagline}</p>

              <div className="hero-slide__leaf-divider" aria-hidden="true">
                <span />
                <Leaf size={16} />
                <span />
              </div>

              <h2 className="hero-slide__doctor-name">{CLINIC_INFO.doctorName}</h2>
              <p className="hero-slide__doctor-sub">
                {CLINIC_INFO.qualification} &nbsp;|&nbsp; {CLINIC_INFO.experience}
              </p>

              <div className="hero-slide__pill">
                Homoeopathic Consultant &bull; Health &amp; Wellness Professional
              </div>
            </div>

            <div className="hero-slide__doctor-media">
              <div className="hero-slide__photo-frame">
                <img
                  src={doctorPhoto}
                  alt="Dr. Sumeet Irkal, Homoeopathic Consultant at Chintamani Clinic"
                  className="hero-slide__doctor-img"
                />
              </div>
            </div>
          </div>
        </div>

        {/* SLIDE 2 — About Chintamani Clinic */}
        <div
          className={`hero-slide hero-slide--bg ${
            activeIndex === 1 ? 'hero-slide--active' : ''
          }`}
          role="group"
          aria-roledescription="slide"
          aria-label="Slide 2 of 3: Chintamani Clinic"
          aria-hidden={activeIndex !== 1}
        >
          <img
            src={clinicExterior}
            alt="Chintamani Clinic exterior at Destination Center, Magarpatta, Pune"
            className="hero-slide__bg-img hero-slide__bg-img--blur"
          />
          <div className="hero-slide__overlay" aria-hidden="true" />
          <div className="container hero-slide__split-grid">
            <div className="hero-slide__overlay-content">
              <span className="hero-slide__eyebrow">Magarpatta, Pune</span>
              <h2 className="hero-slide__title">{CLINIC_INFO.name}</h2>
              <div className="hero-slide__rule" aria-hidden="true" />
              <p className="hero-slide__text">
                A calm, welcoming healthcare centre offering personalized homoeopathic
                consultation and holistic wellness guidance with individual attention for
                individuals and families.
              </p>
              <p className="hero-slide__tagline-quote">
                &ldquo;{CLINIC_INFO.tagline}&rdquo;
              </p>
            </div>

            <div className="hero-slide__info-card">
              <span className="hero-slide__info-eyebrow">Clinic Overview</span>
              <ul className="hero-slide__info-list">
                <li>
                  <MapPin size={17} aria-hidden="true" />
                  <span>Shop No. 09, Destination Center, First Floor, Magarpatta, Pune</span>
                </li>
                <li>
                  <Clock size={17} aria-hidden="true" />
                  <span>Mon–Fri: 9 AM–8 PM &bull; Sat: 10 AM–10 PM</span>
                </li>
                <li>
                  <Phone size={17} aria-hidden="true" />
                  <span>{CLINIC_INFO.phone}</span>
                </li>
              </ul>
              <Link to="/about" className="hero-slide__info-link">
                <span>About {CLINIC_INFO.name}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* SLIDE 3 — Healthcare & Wellness Services */}
        <div
          className={`hero-slide hero-slide--bg ${
            activeIndex === 2 ? 'hero-slide--active' : ''
          }`}
          role="group"
          aria-roledescription="slide"
          aria-label="Slide 3 of 3: Healthcare and Wellness Services"
          aria-hidden={activeIndex !== 2}
        >
          <img
            src={wellnessServices}
            alt="Homoeopathic glass vials, olive branches and herbal tea in warm natural light"
            className="hero-slide__bg-img"
          />
          <div className="hero-slide__overlay hero-slide__overlay--deep" aria-hidden="true" />
          <div className="container hero-slide__overlay-content">
            <span className="hero-slide__eyebrow">Holistic Healthcare Guidance</span>
            <h2 className="hero-slide__title">Healthcare &amp; Wellness Services</h2>
            <div className="hero-slide__rule" aria-hidden="true" />
            <ul className="hero-slide__services-list">
              {HIGHLIGHTED_SERVICES.map((item) => (
                <li key={item}>
                  <Check size={16} className="hero-slide__check" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Pagination Dots */}
      <div className="hero-slider__dots" role="tablist" aria-label="Select hero slide">
        {[0, 1, 2].map((index) => (
          <button
            key={index}
            type="button"
            role="tab"
            aria-selected={activeIndex === index}
            aria-label={`Go to slide ${index + 1}`}
            className={`hero-slider__dot ${
              activeIndex === index ? 'hero-slider__dot--active' : ''
            }`}
            onClick={() => setActiveIndex(index)}
          />
        ))}
      </div>
    </section>
  );
}

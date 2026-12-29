import { Link } from 'react-router-dom';
import { Award, BookOpen, HeartHandshake, Leaf, ShieldCheck } from 'lucide-react';
import Reveal from '../components/Reveal';
import doctorPhoto from '../assets/dr-sumeet-irkal.jpg';
import clinicInterior from '../assets/clinic-interior.jpg';
import wellnessServices from '../assets/wellness-services.jpg';
import { CLINIC_INFO } from '../config/clinicData';
import './AboutPage.css';

const GUIDING_VALUES = [
  {
    icon: HeartHandshake,
    title: 'Individual Attention',
    text: 'Every consultation provides time and space to understand individual concerns, lifestyle habits and personal health context.',
  },
  {
    icon: BookOpen,
    title: 'Health Education',
    text: 'Sharing clear, neutral and practical wellness knowledge to support informed day-to-day health awareness.',
  },
  {
    icon: ShieldCheck,
    title: 'Responsible Practice',
    text: 'Maintaining ethical, transparent communication and encouraging responsible healthcare decisions.',
  },
  {
    icon: Leaf,
    title: 'Holistic Wellness Focus',
    text: 'Considering nutrition, emotional balance, daily routines and overall well-being alongside homoeopathic consultation.',
  },
];

export default function AboutPage() {
  return (
    <div className="about-page">
      <section className="page-banner">
        <div
          className="page-banner__bg"
          style={{ backgroundImage: `url(${clinicInterior})` }}
          aria-hidden="true"
        />
        <div className="page-banner__scrim" aria-hidden="true" />
        <div className="container">
          <p className="page-banner__breadcrumb">
            <Link to="/">Home</Link> <span aria-hidden="true">/</span> <span>About</span>
          </p>
          <h1 className="page-banner__title">About {CLINIC_INFO.name}</h1>
          <p className="page-banner__subtitle">{CLINIC_INFO.tagline}</p>
        </div>
      </section>

      {/* Doctor Profile Section — 2nd and ONLY other place Dr. Sumeet Irkal's photo appears */}
      <section className="section bg-blur-section">
        <div
          className="bg-blur-layer bg-blur-layer--soft"
          style={{ backgroundImage: `url(${clinicInterior})` }}
          aria-hidden="true"
        />
        <div className="bg-blur-scrim bg-blur-scrim--cream" aria-hidden="true" />

        <div className="container">
          <div className="doctor-profile-grid">
            <Reveal direction="left">
              <div className="doctor-profile__media">
                <div className="doctor-profile__frame">
                  <img
                    src={doctorPhoto}
                    alt="Dr. Sumeet Irkal, Homoeopathic Consultant at Chintamani Clinic"
                    className="doctor-profile__img"
                  />
                </div>
                <div className="doctor-profile__caption">
                  <strong>{CLINIC_INFO.doctorName}</strong>
                  <span>{CLINIC_INFO.qualification} &bull; {CLINIC_INFO.experience}</span>
                </div>
              </div>
            </Reveal>

            <Reveal direction="right" delay={100}>
              <div className="doctor-profile__content glass-card">
                <span className="section-eyebrow">Doctor Profile</span>
                <h2 className="doctor-profile__name">{CLINIC_INFO.doctorName}</h2>
                <p className="doctor-profile__titles">
                  {CLINIC_INFO.professionalTitles.join(' | ')}
                </p>
                <div className="gold-divider gold-divider--left" aria-hidden="true" />

                <div className="doctor-profile__highlights">
                  <div className="doctor-highlight">
                    <Award size={18} aria-hidden="true" />
                    <span>Qualification: <strong>{CLINIC_INFO.qualification}</strong></span>
                  </div>
                  <div className="doctor-highlight">
                    <HeartHandshake size={18} aria-hidden="true" />
                    <span><strong>{CLINIC_INFO.experience}</strong></span>
                  </div>
                </div>

                <p className="doctor-profile__text">
                  Dr. Sumeet Irkal serves as Homoeopathic Consultant, Health &amp; Wellness
                  Professional and Health Educator at Chintamani Clinic, Magarpatta, Pune. With
                  a BHMS qualification and extensive experience, he brings a calm, attentive and
                  thoughtful approach to every consultation.
                </p>
                <p className="doctor-profile__text">
                  His work focuses on understanding each individual&rsquo;s health background,
                  supporting holistic lifestyle awareness and encouraging clear, responsible
                  healthcare decisions for individuals and families across different stages of life.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* About Chintamani Clinic — Warm ivory/cream backdrop */}
      <section className="section bg-blur-section">
        <div
          className="bg-blur-layer bg-blur-layer--soft"
          style={{ backgroundImage: `url(${wellnessServices})` }}
          aria-hidden="true"
        />
        <div className="bg-blur-scrim bg-blur-scrim--ivory" aria-hidden="true" />

        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="section-eyebrow">Our Philosophy</span>
              <h2 className="section-title">About {CLINIC_INFO.name}</h2>
              <div className="gold-divider" aria-hidden="true" />
              <p className="section-subtitle">{CLINIC_INFO.introText}</p>
            </div>
          </Reveal>

          <div className="values-grid">
            {GUIDING_VALUES.map(({ icon: Icon, title, text }, idx) => (
              <Reveal key={title} delay={idx * 75}>
                <article className="value-card value-card--glass">
                  <div className="value-card__icon" aria-hidden="true">
                    <Icon size={24} />
                  </div>
                  <h3 className="value-card__title">{title}</h3>
                  <p className="value-card__text">{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

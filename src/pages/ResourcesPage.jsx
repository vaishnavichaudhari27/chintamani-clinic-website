import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Apple,
  Moon,
  Sun,
  Leaf,
  Check,
  ShieldAlert,
  ClipboardCheck,
  Sparkles,
} from 'lucide-react';
import Reveal from '../components/Reveal';
import clinicInterior from '../assets/clinic-interior.jpg';
import wellnessServices from '../assets/wellness-services.jpg';
import {
  CLINIC_INFO,
  CONSULTATION_CHECKLIST,
  WELLNESS_GUIDES,
  STORAGE_TIPS,
} from '../config/clinicData';
import './ResourcesPage.css';

const GUIDE_ICONS = {
  Apple,
  Moon,
  Sun,
  Leaf,
};

export default function ResourcesPage() {
  const [checked, setChecked] = useState({});

  const toggleCheck = (id) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = Object.values(checked).filter(Boolean).length;

  return (
    <div className="resources-page">
      <section className="page-banner">
        <div
          className="page-banner__bg"
          style={{ backgroundImage: `url(${wellnessServices})` }}
          aria-hidden="true"
        />
        <div className="page-banner__scrim" aria-hidden="true" />
        <div className="container">
          <p className="page-banner__breadcrumb">
            <Link to="/">Home</Link> <span aria-hidden="true">/</span>{' '}
            <span>Health Resources</span>
          </p>
          <h1 className="page-banner__title">Health Resources &amp; Awareness</h1>
          <p className="page-banner__subtitle">
            Educational wellness guides and practical consultation preparation notes from{' '}
            {CLINIC_INFO.name}.
          </p>
        </div>
      </section>

      {/* First Consultation Preparation Checklist */}
      <section className="section bg-blur-section">
        <div
          className="bg-blur-layer bg-blur-layer--soft"
          style={{ backgroundImage: `url(${clinicInterior})` }}
          aria-hidden="true"
        />
        <div className="bg-blur-scrim bg-blur-scrim--cream" aria-hidden="true" />

        <div className="container">
          <div className="resources-prep-grid">
            <Reveal direction="left">
              <div className="checklist-card glass-card">
                <div className="checklist-card__head">
                  <div className="checklist-card__icon" aria-hidden="true">
                    <ClipboardCheck size={24} />
                  </div>
                  <div>
                    <span className="section-eyebrow">Visit Preparation</span>
                    <h2 className="checklist-card__title">First Consultation Checklist</h2>
                  </div>
                </div>
                <p className="checklist-card__desc">
                  Use this simple checklist before visiting the clinic. Tick items as you gather
                  them (saved only in your current browser view).
                </p>

                <ul className="checklist-items">
                  {CONSULTATION_CHECKLIST.map((item) => {
                    const isDone = Boolean(checked[item.id]);
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          className={`checklist-btn ${isDone ? 'checklist-btn--done' : ''}`}
                          onClick={() => toggleCheck(item.id)}
                          aria-pressed={isDone}
                        >
                          <span className="checklist-box" aria-hidden="true">
                            {isDone && <Check size={14} strokeWidth={3} />}
                          </span>
                          <span>{item.label}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>

                <p className="checklist-progress">
                  {completedCount} of {CONSULTATION_CHECKLIST.length} items ready
                </p>
              </div>
            </Reveal>

            <Reveal direction="right" delay={90}>
              <div className="storage-card">
                <div className="storage-card__icon" aria-hidden="true">
                  <Sparkles size={24} />
                </div>
                <span className="section-eyebrow">General Care Awareness</span>
                <h2 className="storage-card__title">Storing Homoeopathic Preparations</h2>
                <div className="gold-divider gold-divider--left" aria-hidden="true" />
                <ul className="storage-list">
                  {STORAGE_TIPS.map((tip) => (
                    <li key={tip}>
                      <Check size={16} className="storage-list__icon" aria-hidden="true" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Wellness Education Guides — Warm cream backdrop with compact cards */}
      <section className="section bg-blur-section">
        <div
          className="bg-blur-layer bg-blur-layer--soft"
          style={{ backgroundImage: `url(${wellnessServices})` }}
          aria-hidden="true"
        />
        <div className="bg-blur-scrim bg-blur-scrim--cream" aria-hidden="true" />

        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="section-eyebrow">Health Education</span>
              <h2 className="section-title">Everyday Wellness Awareness</h2>
              <div className="gold-divider" aria-hidden="true" />
              <p className="section-subtitle">
                General lifestyle habits that support balanced daily living for individuals and
                families.
              </p>
            </div>
          </Reveal>

          <div className="guides-grid">
            {WELLNESS_GUIDES.map((guide, index) => {
              const Icon = GUIDE_ICONS[guide.icon] || Leaf;
              return (
                <Reveal key={guide.id} delay={index * 70}>
                  <article className="guide-card">
                    <div className="guide-card__icon" aria-hidden="true">
                      <Icon size={24} />
                    </div>
                    <h3 className="guide-card__title">{guide.title}</h3>
                    <ul className="guide-card__list">
                      {guide.points.map((point) => (
                        <li key={point}>
                          <Check size={15} aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Medical & Emergency Disclaimer */}
      <section className="section bg-blur-section">
        <div
          className="bg-blur-layer bg-blur-layer--soft"
          style={{ backgroundImage: `url(${clinicInterior})` }}
          aria-hidden="true"
        />
        <div className="bg-blur-scrim bg-blur-scrim--ivory" aria-hidden="true" />

        <div className="container">
          <Reveal>
            <div className="disclaimer-box glass-card">
              <div className="disclaimer-box__icon" aria-hidden="true">
                <ShieldAlert size={24} />
              </div>
              <h3 className="disclaimer-box__title">Educational &amp; Emergency Disclaimer</h3>
              <p className="disclaimer-box__text">
                The content on this page is intended strictly for general health awareness and
                educational purposes. It does not substitute for professional medical evaluation,
                diagnosis, or emergency care. In case of an acute medical emergency, please visit
                the nearest hospital emergency department immediately.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

import { Link } from 'react-router-dom';
import ServiceCard from '../components/ServiceCard';
import Reveal from '../components/Reveal';
import wellnessServices from '../assets/wellness-services.jpg';
import clinicInterior from '../assets/clinic-interior.jpg';
import { CLINIC_INFO, SERVICES } from '../config/clinicData';
import './ServicesPage.css';

export default function ServicesPage() {
  return (
    <div className="services-page">
      <section className="page-banner">
        <div
          className="page-banner__bg"
          style={{ backgroundImage: `url(${wellnessServices})` }}
          aria-hidden="true"
        />
        <div className="page-banner__scrim" aria-hidden="true" />
        <div className="container">
          <p className="page-banner__breadcrumb">
            <Link to="/">Home</Link> <span aria-hidden="true">/</span> <span>Services</span>
          </p>
          <h1 className="page-banner__title">Healthcare &amp; Wellness Services</h1>
          <p className="page-banner__subtitle">
            Personalized homoeopathic consultation and holistic wellness guidance at{' '}
            {CLINIC_INFO.name}.
          </p>
        </div>
      </section>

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
              <span className="section-eyebrow">Areas of Consultation</span>
              <h2 className="section-title">Eight Areas of Care &amp; Guidance</h2>
              <div className="gold-divider" aria-hidden="true" />
              <p className="section-subtitle">
                All consultations at Chintamani Clinic emphasize individual attention, clear health
                education and responsible healthcare awareness.
              </p>
            </div>
          </Reveal>

          <div className="services-page__grid">
            {SERVICES.map((service, index) => (
              <Reveal key={service.id} delay={index * 60}>
                <ServiceCard service={service} index={index} variant="olive" detailed />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-blur-section">
        <div
          className="bg-blur-layer bg-blur-layer--soft"
          style={{ backgroundImage: `url(${clinicInterior})` }}
          aria-hidden="true"
        />
        <div className="bg-blur-scrim bg-blur-scrim--ivory" aria-hidden="true" />

        <div className="container">
          <Reveal>
            <div className="compliance-note-box">
              <h3 className="compliance-note-box__title">Informational Note</h3>
              <p className="compliance-note-box__text">
                The information on this website is intended solely for general awareness regarding
                the areas of consultation offered at Chintamani Clinic. It does not constitute
                medical advice or a substitute for an in-person clinical evaluation.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

import { Link } from 'react-router-dom';
import {
  ArrowRight,
  MapPin,
  Phone,
  Clock,
  GraduationCap,
  Award,
  HeartHandshake,
  BookOpen,
  HelpCircle,
} from 'lucide-react';
import HeroSlider from '../components/HeroSlider';
import ServiceCard from '../components/ServiceCard';
import ContactForm from '../components/ContactForm';
import Reveal from '../components/Reveal';
import { CLINIC_INFO, SERVICES } from '../config/clinicData';
import doctorPhoto from '../assets/dr-sumeet-irkal.jpg';
import clinicInterior from '../assets/clinic-interior.jpg';
import wellnessServices from '../assets/wellness-services.jpg';
import './HomePage.css';

export default function HomePage() {
  const featuredServices = SERVICES.slice(0, 4);

  return (
    <div className="home-page">
      {/* 3-Slide Automatic Hero Carousel (4s auto-rotate, no <> arrows) */}
      <HeroSlider />

      {/* Welcome / Introduction Section */}
      <section className="section bg-blur-section">
        <div
          className="bg-blur-layer bg-blur-layer--soft"
          style={{ backgroundImage: `url(${clinicInterior})` }}
          aria-hidden="true"
        />
        <div className="bg-blur-scrim bg-blur-scrim--ivory" aria-hidden="true" />

        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="section-eyebrow">{CLINIC_INFO.tagline}</span>
              <h2 className="section-title">Welcome to {CLINIC_INFO.name}</h2>
              <div className="gold-divider" aria-hidden="true" />
              <p className="section-subtitle">{CLINIC_INFO.introText}</p>
            </div>
          </Reveal>

          <div className="pillars-grid">
            <Reveal delay={60}>
              <div className="pillar-card glass-card">
                <div className="pillar-card__icon" aria-hidden="true">
                  <HeartHandshake size={24} />
                </div>
                <h3 className="pillar-card__title">Individual Attention</h3>
                <p className="pillar-card__text">
                  Every consultation is centered around attentive listening and understanding each
                  person&rsquo;s unique health background and daily routine.
                </p>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="pillar-card glass-card">
                <div className="pillar-card__icon" aria-hidden="true">
                  <GraduationCap size={24} />
                </div>
                <h3 className="pillar-card__title">Health Awareness</h3>
                <p className="pillar-card__text">
                  Clear, educational guidance that helps individuals and families make responsible,
                  well-informed healthcare and lifestyle decisions.
                </p>
              </div>
            </Reveal>

            <Reveal delay={220}>
              <div className="pillar-card glass-card">
                <div className="pillar-card__icon" aria-hidden="true">
                  <Award size={24} />
                </div>
                <h3 className="pillar-card__title">Holistic Well-Being</h3>
                <p className="pillar-card__text">
                  A balanced focus encompassing homoeopathic consultation, nutrition awareness and
                  thoughtful everyday wellness habits.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Doctor Profile Preview (with Dr. Sumeet Irkal's actual photo) */}
      <section className="section section--cream">
        <div className="container">
          <Reveal direction="zoom">
            <div className="doctor-preview-card">
              <div className="doctor-preview-card__media">
                <img
                  src={doctorPhoto}
                  alt="Dr. Sumeet Irkal, Homoeopathic Consultant at Chintamani Clinic"
                  className="doctor-preview-card__img"
                />
              </div>

              <div className="doctor-preview-card__body">
                <span className="section-eyebrow">Practitioner Profile</span>
                <h2 className="doctor-preview-card__name">{CLINIC_INFO.doctorName}</h2>
                <p className="doctor-preview-card__roles">
                  {CLINIC_INFO.professionalTitles.join(' | ')}
                </p>
                <div className="gold-divider gold-divider--left" aria-hidden="true" />
                <div className="doctor-preview-card__badges">
                  <span className="doctor-preview-card__badge">{CLINIC_INFO.qualification}</span>
                  <span className="doctor-preview-card__badge doctor-preview-card__badge--light">
                    {CLINIC_INFO.experience}
                  </span>
                </div>
                <p className="doctor-preview-card__text">
                  Dr. Sumeet Irkal brings extensive experience in homoeopathic consultation,
                  holistic wellness guidance and health education. His approach emphasizes
                  thoughtful evaluation, individual attention and clear communication to support
                  informed wellness choices for individuals and families.
                </p>
                <Link to="/about" className="btn-outline-olive">
                  <span>View Full Profile</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Services Preview — Warm cream background with olive service cards */}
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
              <h2 className="section-title">Healthcare &amp; Wellness Services</h2>
              <div className="gold-divider" aria-hidden="true" />
              <p className="section-subtitle">
                Chintamani Clinic provides individualized consultation and educational wellness
                guidance across eight dedicated areas.
              </p>
            </div>
          </Reveal>

          <div className="services-grid">
            {featuredServices.map((service, index) => (
              <Reveal key={service.id} delay={index * 65}>
                <ServiceCard service={service} index={index} variant="olive" />
              </Reveal>
            ))}
          </div>

          <Reveal delay={180}>
            <div className="services-preview-action">
              <Link to="/services" className="btn-outline-olive">
                <span>Explore All 8 Services</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Health Resources & FAQ Preview Section */}
      <section className="section section--ivory">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="section-eyebrow">Patient Guidance</span>
              <h2 className="section-title">Health Resources &amp; Frequently Asked Questions</h2>
              <div className="gold-divider" aria-hidden="true" />
              <p className="section-subtitle">
                Helpful educational guides, consultation preparation checklists, and answers to
                common questions.
              </p>
            </div>
          </Reveal>

          <div className="home-hub-grid">
            <Reveal direction="left">
              <article className="home-hub-card">
                <div className="home-hub-card__icon" aria-hidden="true">
                  <BookOpen size={26} />
                </div>
                <span className="section-eyebrow">Educational Guides</span>
                <h3 className="home-hub-card__title">Health Resources &amp; Awareness</h3>
                <p className="home-hub-card__text">
                  Access our interactive First Consultation Checklist, practical storage tips for
                  homoeopathic preparations, and everyday nutrition, sleep, and seasonal wellness
                  guides.
                </p>
                <Link to="/resources" className="btn-outline-gold">
                  <span>Open Health Resources</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </article>
            </Reveal>

            <Reveal direction="right" delay={90}>
              <article className="home-hub-card">
                <div className="home-hub-card__icon" aria-hidden="true">
                  <HelpCircle size={26} />
                </div>
                <span className="section-eyebrow">Common Questions</span>
                <h3 className="home-hub-card__title">Frequently Asked Questions</h3>
                <p className="home-hub-card__text">
                  Find clear, factual answers regarding what to bring to your first visit,
                  continuing routine medications, clinic working hours, and general consultation
                  guidelines.
                </p>
                <Link to="/faq" className="btn-outline-gold">
                  <span>View All FAQs</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Clinic Information + Side-by-Side Contact Form (Left) & Map (Right) */}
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
              <span className="section-eyebrow">Location, Hours &amp; Enquiry</span>
              <h2 className="section-title">Clinic Information &amp; Contact</h2>
              <div className="gold-divider" aria-hidden="true" />
              <p className="section-subtitle">
                Conveniently located at Destination Center, Magarpatta, Pune.
              </p>
            </div>
          </Reveal>

          {/* Compact 3-column dark olive clinic details strip */}
          <Reveal>
            <div className="home-info-strip">
              <div className="info-preview-item">
                <div className="info-preview-item__icon" aria-hidden="true">
                  <MapPin size={20} />
                </div>
                <div>
                  <h3 className="info-preview-item__title">Clinic Address</h3>
                  <p className="info-preview-item__text">
                    {CLINIC_INFO.address.line1} {CLINIC_INFO.address.line2}
                  </p>
                </div>
              </div>

              <div className="info-preview-item">
                <div className="info-preview-item__icon" aria-hidden="true">
                  <Phone size={20} />
                </div>
                <div>
                  <h3 className="info-preview-item__title">Phone</h3>
                  <p className="info-preview-item__text">
                    <a href={CLINIC_INFO.phoneHref} className="info-preview-phone">
                      {CLINIC_INFO.phone}
                    </a>
                  </p>
                </div>
              </div>

              <div className="info-preview-item">
                <div className="info-preview-item__icon" aria-hidden="true">
                  <Clock size={20} />
                </div>
                <div className="info-preview-timings">
                  <h3 className="info-preview-item__title">Working Hours</h3>
                  <ul>
                    {CLINIC_INFO.timings.map((slot) => (
                      <li key={slot.day}>
                        <span>{slot.day}</span>
                        <span className={slot.hours === 'Closed' ? 'timing-closed' : ''}>
                          {slot.hours}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Equal-height Contact Form (Left) & Google Map (Right) */}
          <div className="home-contact-split">
            <Reveal direction="left">
              <ContactForm />
            </Reveal>

            <Reveal direction="right" delay={100}>
              <div className="home-map-card">
                <iframe
                  title="Map showing Chintamani Clinic at Destination Center, Magarpatta, Pune"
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

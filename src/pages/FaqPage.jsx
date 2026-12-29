import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ArrowRight, HelpCircle } from 'lucide-react';
import Reveal from '../components/Reveal';
import clinicInterior from '../assets/clinic-interior.jpg';
import wellnessServices from '../assets/wellness-services.jpg';
import { CLINIC_INFO, FAQ_CATEGORIES, FAQS } from '../config/clinicData';
import './FaqPage.css';

export default function FaqPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [openId, setOpenId] = useState(null);

  const filteredFaqs =
    selectedCategory === 'All'
      ? FAQS
      : FAQS.filter((item) => item.category === selectedCategory);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="faq-page">
      <section className="page-banner">
        <div
          className="page-banner__bg"
          style={{ backgroundImage: `url(${clinicInterior})` }}
          aria-hidden="true"
        />
        <div className="page-banner__scrim" aria-hidden="true" />
        <div className="container">
          <p className="page-banner__breadcrumb">
            <Link to="/">Home</Link> <span aria-hidden="true">/</span> <span>FAQ</span>
          </p>
          <h1 className="page-banner__title">Frequently Asked Questions</h1>
          <p className="page-banner__subtitle">
            General information about consultations, clinic timings, and responsible wellness
            awareness at {CLINIC_INFO.name}.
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
            <div className="faq-filters" role="tablist" aria-label="Filter questions by topic">
              {FAQ_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === category}
                  className={`faq-filter-btn ${
                    selectedCategory === category ? 'faq-filter-btn--active' : ''
                  }`}
                  onClick={() => {
                    setSelectedCategory(category);
                    setOpenId(null);
                  }}
                >
                  {category}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="faq-list">
            {filteredFaqs.map((faq, index) => {
              const isOpen = openId === faq.id;
              return (
                <Reveal key={faq.id} delay={index * 45}>
                  <article className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}>
                    <h2 className="faq-item__heading">
                      <button
                        type="button"
                        className="faq-item__trigger"
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${faq.id}`}
                        id={`faq-btn-${faq.id}`}
                        onClick={() => toggleItem(faq.id)}
                      >
                        <span className="faq-item__question-wrap">
                          <span className="faq-item__cat">{faq.category}</span>
                          <span className="faq-item__question">{faq.question}</span>
                        </span>
                        <span className="faq-item__icon" aria-hidden="true">
                          <ChevronDown size={20} />
                        </span>
                      </button>
                    </h2>
                    <div
                      id={`faq-panel-${faq.id}`}
                      role="region"
                      aria-labelledby={`faq-btn-${faq.id}`}
                      className="faq-item__panel"
                    >
                      <div className="faq-item__panel-inner">
                        <p className="faq-item__answer">{faq.answer}</p>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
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
            <div className="faq-cta-box glass-card">
              <div className="faq-cta-box__icon" aria-hidden="true">
                <HelpCircle size={26} />
              </div>
              <h3 className="faq-cta-box__title">Need Clinic Directions or Timings?</h3>
              <p className="faq-cta-box__text">
                For general clinic information, working hours, or directions to Destination
                Center, Magarpatta, visit the Contact &amp; Timings page.
              </p>
              <Link to="/contact" className="btn-outline-olive">
                <span>Contact &amp; Timings</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

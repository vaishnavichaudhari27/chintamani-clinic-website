import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import logo from '../assets/chintamani-logo.png';
import { CLINIC_INFO, NAV_LINKS } from '../config/clinicData';
import './Header.css';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
      <div className="container site-header__inner">
        <Link to="/" className="site-header__brand" aria-label={`${CLINIC_INFO.name} Home`}>
          <img
            src={logo}
            alt="Chintamani Clinic official logo"
            className="site-header__logo"
          />
          <div className="site-header__brand-text">
            <span className="site-header__name">{CLINIC_INFO.name}</span>
            <span className="site-header__tagline">{CLINIC_INFO.tagline}</span>
          </div>
        </Link>

        <nav className="site-header__nav" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `site-header__link ${isActive ? 'site-header__link--active' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          className="site-header__toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        id="mobile-navigation"
        className={`mobile-nav ${menuOpen ? 'mobile-nav--open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div
          className="mobile-nav__backdrop"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
        <nav className="mobile-nav__panel" aria-label="Mobile navigation">
          <div className="mobile-nav__head">
            <img src={logo} alt="Chintamani Clinic" className="mobile-nav__logo" />
            <button
              type="button"
              className="mobile-nav__close"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
            >
              <X size={24} />
            </button>
          </div>
          <ul className="mobile-nav__list">
            {NAV_LINKS.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `mobile-nav__link ${isActive ? 'mobile-nav__link--active' : ''}`
                  }
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mobile-nav__footer">
            <p className="mobile-nav__tagline">{CLINIC_INFO.tagline}</p>
            <p className="mobile-nav__meta">{CLINIC_INFO.phone}</p>
          </div>
        </nav>
      </div>
    </header>
  );
}

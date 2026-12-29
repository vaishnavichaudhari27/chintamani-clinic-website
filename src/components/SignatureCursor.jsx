import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import './SignatureCursor.css';

const NAV_SELECTOR = '.site-header__link, .mobile-nav__link';
const SERVICE_CARD_SELECTOR = '.service-card';
const IMAGE_SELECTOR = 'img';
const TEXT_INPUT_SELECTOR = 'input, textarea, select, [contenteditable="true"]';
const LINK_SELECTOR = 'a, button, [role="button"]';

function LeafSvg({ className = '', size = 24 }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="chintamani-leaf-gold" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF2A6" />
          <stop offset="48%" stopColor="#F2D354" />
          <stop offset="100%" stopColor="#C8A227" />
        </linearGradient>
      </defs>
      {/* Main golden botanical leaf */}
      <path
        d="M5 4C16 4.5 25.5 11.5 27 25C13.5 24 6.5 15.5 5 4Z"
        fill="url(#chintamani-leaf-gold)"
        stroke="#324118"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      {/* Central leaf vein */}
      <path
        d="M7.5 7.5C13.5 12.5 19.5 18 25.5 23.5"
        stroke="#324118"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* Tiny sparkling highlight near tip */}
      <circle cx="7.5" cy="6.5" r="1.35" fill="#FFFDF5" />
    </svg>
  );
}

export default function SignatureCursor() {
  const { pathname } = useLocation();
  const mainRef = useRef(null);
  const trail1Ref = useRef(null);
  const trail2Ref = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [introActive, setIntroActive] = useState(false);
  const hasPlayedIntro = useRef(false);

  useEffect(() => {
    if (pathname === '/' && !hasPlayedIntro.current) {
      hasPlayedIntro.current = true;
      setIntroActive(true);
      const timer = setTimeout(() => setIntroActive(false), 1100);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [pathname]);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) return undefined;

    setEnabled(true);

    let mouseX = -120;
    let mouseY = -120;
    let t1X = -120;
    let t1Y = -120;
    let t2X = -120;
    let t2Y = -120;
    let rafId = null;

    const spawnBotanicalBurst = (x, y) => {
      const burst = document.createElement('div');
      burst.className = 'sig-cursor__burst';
      burst.style.left = `${x}px`;
      burst.style.top = `${y}px`;
      burst.innerHTML = `
        <span class="sig-cursor__ripple"></span>
        <span class="sig-cursor__petal sig-cursor__petal--1"></span>
        <span class="sig-cursor__petal sig-cursor__petal--2"></span>
        <span class="sig-cursor__petal sig-cursor__petal--3"></span>
        <span class="sig-cursor__petal sig-cursor__petal--4"></span>
      `;
      document.body.appendChild(burst);
      setTimeout(() => burst.remove(), 650);
    };

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      const target = e.target;
      const isTextInput = Boolean(target?.closest?.(TEXT_INPUT_SELECTOR));
      const isNav = Boolean(target?.closest?.(NAV_SELECTOR));
      const isService = Boolean(target?.closest?.(SERVICE_CARD_SELECTOR));
      const isImage = Boolean(target?.closest?.(IMAGE_SELECTOR));
      const isLink = Boolean(target?.closest?.(LINK_SELECTOR));

      if (mainRef.current) {
        mainRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
        mainRef.current.style.opacity = isTextInput ? '0' : '1';
        mainRef.current.classList.toggle('sig-cursor--nav', !isTextInput && isNav);
        mainRef.current.classList.toggle('sig-cursor--service', !isTextInput && !isNav && isService);
        mainRef.current.classList.toggle('sig-cursor--image', !isTextInput && !isNav && !isService && isImage);
        mainRef.current.classList.toggle('sig-cursor--link', !isTextInput && !isNav && !isService && !isImage && isLink);
      }

      if (trail1Ref.current) trail1Ref.current.style.opacity = isTextInput ? '0' : '0.85';
      if (trail2Ref.current) trail2Ref.current.style.opacity = isTextInput ? '0' : '0.55';
    };

    const onMouseDown = (e) => {
      if (e.target?.closest?.(TEXT_INPUT_SELECTOR)) return;
      mainRef.current?.classList.add('sig-cursor--pressed');
      spawnBotanicalBurst(e.clientX, e.clientY);
    };

    const onMouseUp = () => {
      mainRef.current?.classList.remove('sig-cursor--pressed');
    };

    const onMouseLeave = () => {
      if (mainRef.current) mainRef.current.style.opacity = '0';
      if (trail1Ref.current) trail1Ref.current.style.opacity = '0';
      if (trail2Ref.current) trail2Ref.current.style.opacity = '0';
    };

    const animateTrails = () => {
      t1X += (mouseX - t1X) * 0.22;
      t1Y += (mouseY - t1Y) * 0.22;
      t2X += (t1X - t2X) * 0.18;
      t2Y += (t1Y - t2Y) * 0.18;

      if (trail1Ref.current) {
        trail1Ref.current.style.transform = `translate3d(${t1X}px, ${t1Y}px, 0)`;
      }
      if (trail2Ref.current) {
        trail2Ref.current.style.transform = `translate3d(${t2X}px, ${t2Y}px, 0)`;
      }
      rafId = requestAnimationFrame(animateTrails);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('mouseup', onMouseUp, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = requestAnimationFrame(animateTrails);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      {/* Two miniature floating golden leaf particles */}
      <div ref={trail2Ref} className="sig-cursor__trail sig-cursor__trail--2" aria-hidden="true">
        <LeafSvg size={11} />
      </div>
      <div ref={trail1Ref} className="sig-cursor__trail sig-cursor__trail--1" aria-hidden="true">
        <LeafSvg size={14} />
      </div>

      {/* Main Golden Botanical Wand */}
      <div
        ref={mainRef}
        className={`sig-cursor ${introActive ? 'sig-cursor--intro' : ''}`}
        aria-hidden="true"
      >
        <span className="sig-cursor__glow" />
        <span className="sig-cursor__halo" />
        <span className="sig-cursor__frame" />
        <span className="sig-cursor__orbit">
          <span className="sig-cursor__orbit-leaf sig-cursor__orbit-leaf--a" />
          <span className="sig-cursor__orbit-leaf sig-cursor__orbit-leaf--b" />
        </span>
        <LeafSvg className="sig-cursor__leaf" size={24} />
      </div>
    </>
  );
}

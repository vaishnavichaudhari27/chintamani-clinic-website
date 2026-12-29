import { useEffect, useRef, useState } from 'react';
import './GoldenFlyingCursor.css';

const NAV_SELECTOR = '.site-header__link, .mobile-nav__link';
const SERVICE_CARD_SELECTOR = '.service-card';
const IMAGE_SELECTOR = 'img';
const BUTTON_SELECTOR = 'button, .btn-outline-olive, .btn-outline-gold, .contact-form__submit';
const TEXT_INPUT_SELECTOR = 'input, textarea, select, [contenteditable="true"]';

function FlyingEmblemSvg() {
  return (
    <svg
      className="gfc__svg"
      width="28"
      height="28"
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="gfc-champagne-gold" x1="4" y1="4" x2="30" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF7CC" />
          <stop offset="45%" stopColor="#F2D354" />
          <stop offset="100%" stopColor="#C9A227" />
        </linearGradient>
        <linearGradient id="gfc-wing-shade" x1="8" y1="12" x2="26" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F7E48B" />
          <stop offset="100%" stopColor="#A6851C" />
        </linearGradient>
      </defs>

      {/* Origami-inspired flying arrow / leaf wing */}
      <path
        d="M4 4L31 15L19.5 19.5L15 31L4 4Z"
        fill="url(#gfc-champagne-gold)"
        stroke="#FFF7CC"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Folded inner facet */}
      <path
        d="M4 4L19.5 19.5L15 31L4 4Z"
        fill="url(#gfc-wing-shade)"
        opacity="0.72"
      />
      {/* Delicate olive-green brand accent */}
      <path
        d="M11.5 11.5L22.5 16L17.5 18.2L15.2 23.5L11.5 11.5Z"
        fill="#3F501C"
        stroke="#303C19"
        strokeWidth="0.7"
        strokeLinejoin="round"
      />
      {/* Warm-gold illuminated tip */}
      <circle cx="5.2" cy="5.2" r="1.4" fill="#FFFDF5" />
    </svg>
  );
}

export default function GoldenFlyingCursor() {
  const mainRef = useRef(null);
  const trailRefs = useRef([]);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) return undefined;

    setEnabled(true);

    let mouseX = -120;
    let mouseY = -120;
    const trailPos = [
      { x: -120, y: -120 },
      { x: -120, y: -120 },
      { x: -120, y: -120 },
      { x: -120, y: -120 },
    ];
    let rafId = null;

    const spawnClickBurst = (x, y) => {
      const burst = document.createElement('div');
      burst.className = 'gfc__burst';
      burst.style.left = `${x}px`;
      burst.style.top = `${y}px`;
      burst.innerHTML = `
        <span class="gfc__ripple"></span>
        <span class="gfc__spark gfc__spark--1"></span>
        <span class="gfc__spark gfc__spark--2"></span>
        <span class="gfc__spark gfc__spark--3"></span>
        <span class="gfc__spark gfc__spark--4"></span>
      `;
      document.body.appendChild(burst);
      setTimeout(() => burst.remove(), 620);
    };

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      const target = e.target;
      const isTextInput = Boolean(target?.closest?.(TEXT_INPUT_SELECTOR));
      const isNav = Boolean(target?.closest?.(NAV_SELECTOR));
      const isService = Boolean(target?.closest?.(SERVICE_CARD_SELECTOR));
      const isImage = Boolean(target?.closest?.(IMAGE_SELECTOR));
      const isButton = Boolean(target?.closest?.(BUTTON_SELECTOR));

      if (mainRef.current) {
        mainRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
        mainRef.current.style.opacity = isTextInput ? '0' : '1';
        mainRef.current.classList.toggle('gfc--nav', !isTextInput && isNav);
        mainRef.current.classList.toggle('gfc--service', !isTextInput && !isNav && isService);
        mainRef.current.classList.toggle('gfc--image', !isTextInput && !isNav && !isService && isImage);
        mainRef.current.classList.toggle('gfc--button', !isTextInput && !isNav && !isService && !isImage && isButton);
      }

      trailRefs.current.forEach((node, idx) => {
        if (!node) return;
        node.style.opacity = isTextInput ? '0' : String(0.78 - idx * 0.16);
      });
    };

    const onMouseDown = (e) => {
      if (e.target?.closest?.(TEXT_INPUT_SELECTOR)) return;
      mainRef.current?.classList.add('gfc--pressed');
      spawnClickBurst(e.clientX, e.clientY);
    };

    const onMouseUp = () => {
      mainRef.current?.classList.remove('gfc--pressed');
    };

    const onMouseLeave = () => {
      if (mainRef.current) mainRef.current.style.opacity = '0';
      trailRefs.current.forEach((node) => {
        if (node) node.style.opacity = '0';
      });
    };

    const animateTrail = () => {
      let prevX = mouseX;
      let prevY = mouseY;

      trailPos.forEach((pos, idx) => {
        const ease = 0.28 - idx * 0.04;
        pos.x += (prevX - pos.x) * ease;
        pos.y += (prevY - pos.y) * ease;
        const node = trailRefs.current[idx];
        if (node) {
          node.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
        }
        prevX = pos.x;
        prevY = pos.y;
      });

      rafId = requestAnimationFrame(animateTrail);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('mouseup', onMouseUp, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = requestAnimationFrame(animateTrail);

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
      {[0, 1, 2, 3].map((idx) => (
        <span
          key={idx}
          ref={(el) => {
            trailRefs.current[idx] = el;
          }}
          className={`gfc__trail gfc__trail--${idx + 1}`}
          aria-hidden="true"
        />
      ))}

      <div ref={mainRef} className="gfc" aria-hidden="true">
        <span className="gfc__glow" />
        <span className="gfc__orbit" />
        <span className="gfc__reflection" />
        <span className="gfc__sparkle" />
        <FlyingEmblemSvg />
      </div>
    </>
  );
}

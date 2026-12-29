import { useEffect, useRef, useState } from 'react';
import './LivingNatureCursor.css';

const NAV_SELECTOR = '.site-header__link, .mobile-nav__link';
const SERVICE_CARD_SELECTOR = '.service-card';
const IMAGE_SELECTOR = 'img';
const BUTTON_SELECTOR = 'button, .btn-outline-olive, .btn-outline-gold, .contact-form__submit';
const TEXT_INPUT_SELECTOR = 'input, textarea, select, [contenteditable="true"]';

function BotanicalSparkleEmblem() {
  return (
    <svg
      className="lnc__svg"
      width="28"
      height="28"
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="lnc-champagne" x1="4" y1="4" x2="30" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF5C8" />
          <stop offset="50%" stopColor="#D9B65B" />
          <stop offset="100%" stopColor="#B8912E" />
        </linearGradient>
      </defs>

      {/* Delicate botanical leaf */}
      <path
        d="M6 6C17 6.5 25.5 13 27 26C14 25 7.5 17 6 6Z"
        fill="url(#lnc-champagne)"
        stroke="#3F501C"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Subtle olive-green vein */}
      <path
        d="M9 9C14.5 14 19.5 19 25 24.5"
        stroke="#3F501C"
        strokeWidth="1.05"
        strokeLinecap="round"
        opacity="0.75"
      />
      {/* Four-point golden sparkle at tip */}
      <path
        d="M7 2.5L7.9 5.6L11 6.5L7.9 7.4L7 10.5L6.1 7.4L3 6.5L6.1 5.6L7 2.5Z"
        fill="#FFFDF5"
        stroke="#D9B65B"
        strokeWidth="0.6"
      />
    </svg>
  );
}

export default function LivingNatureCursor() {
  const mainRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) return undefined;

    setEnabled(true);

    let mouseX = -120;
    let mouseY = -120;
    let curX = -120;
    let curY = -120;
    let lastTrailTime = 0;
    let lastRippleTime = 0;
    let trailCount = 0;
    let wasOnService = false;
    let rafId = null;

    const spawnTrailParticle = (x, y, isLeaf) => {
      const el = document.createElement('span');
      el.className = isLeaf ? 'lnc__particle lnc__particle--leaf' : 'lnc__particle';
      const driftX = (Math.random() - 0.5) * 16;
      const driftY = (Math.random() - 0.5) * 16;
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.setProperty('--dx', `${driftX.toFixed(1)}px`);
      el.style.setProperty('--dy', `${driftY.toFixed(1)}px`);
      document.body.appendChild(el);
      el.addEventListener('animationend', () => el.remove(), { once: true });
    };

    const spawnWaterRipple = (x, y, isClick = false) => {
      const ripple = document.createElement('span');
      ripple.className = isClick ? 'lnc__ripple lnc__ripple--click' : 'lnc__ripple';
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      document.body.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove(), { once: true });

      if (isClick) {
        for (let i = 0; i < 4; i += 1) {
          const spark = document.createElement('span');
          spark.className = 'lnc__particle lnc__particle--burst';
          const angle = (Math.PI / 2) * i + Math.PI / 4;
          spark.style.left = `${x}px`;
          spark.style.top = `${y}px`;
          spark.style.setProperty('--dx', `${(Math.cos(angle) * 22).toFixed(1)}px`);
          spark.style.setProperty('--dy', `${(Math.sin(angle) * 22).toFixed(1)}px`);
          document.body.appendChild(spark);
          spark.addEventListener('animationend', () => spark.remove(), { once: true });
        }
      }
    };

    const spawnDissolveLeaves = (x, y) => {
      for (let i = 0; i < 3; i += 1) {
        spawnTrailParticle(x + (i - 1) * 6, y + (i - 1) * 4, true);
      }
    };

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      const now = performance.now();

      const target = e.target;
      const isTextInput = Boolean(target?.closest?.(TEXT_INPUT_SELECTOR));
      const isNav = Boolean(target?.closest?.(NAV_SELECTOR));
      const isService = Boolean(target?.closest?.(SERVICE_CARD_SELECTOR));
      const isImage = Boolean(target?.closest?.(IMAGE_SELECTOR));
      const isButton = Boolean(target?.closest?.(BUTTON_SELECTOR));

      if (wasOnService && !isService && !isTextInput) {
        spawnDissolveLeaves(mouseX, mouseY);
      }
      wasOnService = isService;

      if (mainRef.current) {
        mainRef.current.style.opacity = isTextInput ? '0' : '1';
        mainRef.current.classList.toggle('lnc--nav', !isTextInput && isNav);
        mainRef.current.classList.toggle('lnc--service', !isTextInput && !isNav && isService);
        mainRef.current.classList.toggle('lnc--image', !isTextInput && !isNav && !isService && isImage);
        mainRef.current.classList.toggle('lnc--button', !isTextInput && !isNav && !isService && !isImage && isButton);
      }

      if (!isTextInput && now - lastTrailTime > 52) {
        lastTrailTime = now;
        trailCount += 1;
        spawnTrailParticle(mouseX, mouseY, trailCount % 5 === 0);
      }

      if (!isTextInput && now - lastRippleTime > 260) {
        lastRippleTime = now;
        spawnWaterRipple(mouseX, mouseY, false);
      }
    };

    const onMouseDown = (e) => {
      if (e.target?.closest?.(TEXT_INPUT_SELECTOR)) return;
      mainRef.current?.classList.add('lnc--pressed');
      spawnWaterRipple(e.clientX, e.clientY, true);
    };

    const onMouseUp = () => {
      mainRef.current?.classList.remove('lnc--pressed');
    };

    const onMouseLeave = () => {
      if (mainRef.current) mainRef.current.style.opacity = '0';
    };

    const loop = () => {
      curX += (mouseX - curX) * 0.28;
      curY += (mouseY - curY) * 0.28;
      if (mainRef.current) {
        mainRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('mouseup', onMouseUp, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = requestAnimationFrame(loop);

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
    <div ref={mainRef} className="lnc" aria-hidden="true">
      <span className="lnc__glow" />
      <span className="lnc__reflection" />
      <span className="lnc__service-leaf" />
      <span className="lnc__sparkle" />
      <BotanicalSparkleEmblem />
    </div>
  );
}

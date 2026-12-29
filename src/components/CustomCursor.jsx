import { useEffect, useRef, useState } from 'react';
import './CustomCursor.css';

const NAV_SELECTOR = '.site-header__link, .mobile-nav__link';
const CARD_SELECTOR =
  '.service-card, .pillar-card, .home-hub-card, .value-card, .contact-card, .faq-item, .guide-card';
const LINK_SELECTOR = 'a, button, input, select, textarea, [role="button"]';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) return undefined;

    setEnabled(true);

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = null;

    const spawnRipple = (x, y) => {
      const ripple = document.createElement('span');
      ripple.className = 'custom-cursor__ripple';
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      document.body.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
    };

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
        dotRef.current.style.opacity = '1';
      }
      if (ringRef.current) {
        ringRef.current.style.opacity = '1';
      }

      const target = e.target;
      const isNav = Boolean(target?.closest?.(NAV_SELECTOR));
      const isCard = Boolean(target?.closest?.(CARD_SELECTOR));
      const isLink = Boolean(target?.closest?.(LINK_SELECTOR));

      if (ringRef.current) {
        ringRef.current.classList.toggle('custom-cursor__ring--nav', isNav);
        ringRef.current.classList.toggle('custom-cursor__ring--card', !isNav && isCard);
        ringRef.current.classList.toggle('custom-cursor__ring--hover', !isNav && !isCard && isLink);
      }
      if (dotRef.current) {
        dotRef.current.classList.toggle('custom-cursor__dot--hover', isNav || isLink);
      }
    };

    const onMouseDown = (e) => {
      ringRef.current?.classList.add('custom-cursor__ring--active');
      dotRef.current?.classList.add('custom-cursor__dot--active');
      spawnRipple(e.clientX, e.clientY);
    };

    const onMouseUp = () => {
      ringRef.current?.classList.remove('custom-cursor__ring--active');
      dotRef.current?.classList.remove('custom-cursor__dot--active');
    };

    const onMouseLeave = () => {
      if (dotRef.current) dotRef.current.style.opacity = '0';
      if (ringRef.current) ringRef.current.style.opacity = '0';
    };

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(animateRing);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('mouseup', onMouseUp, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = requestAnimationFrame(animateRing);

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
      <div ref={ringRef} className="custom-cursor__ring" aria-hidden="true" />
      <div ref={dotRef} className="custom-cursor__dot" aria-hidden="true" />
    </>
  );
}

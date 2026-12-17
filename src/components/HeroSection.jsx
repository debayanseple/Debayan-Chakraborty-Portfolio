import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ROLES } from '../data/siteData';

export default function HeroSection({ onOpenHire, onSeeWork, onOpenAbility }) {
  const [roleIdx, setRoleIdx] = useState(0);
  const topPageRef = useRef(null);
  const flippingRef = useRef(false);
  const timerRef = useRef(null);

  const nextIdx = (roleIdx + 1) % ROLES.length;
  const currentRole = ROLES[roleIdx];
  const nextRole = ROLES[nextIdx];

  // Reset sheet transform synchronously right after React commits the new roleIdx
  useLayoutEffect(() => {
    const el = topPageRef.current;
    if (window.gsap && el) {
      window.gsap.set(el, { rotateX: 0, opacity: 1, clearProps: 'transform' });
    }
    flippingRef.current = false;
  }, [roleIdx]);

  const triggerFlip = useCallback(() => {
    if (flippingRef.current) return;
    flippingRef.current = true;

    const el = topPageRef.current;
    const gsap = window.gsap;

    if (gsap && el) {
      gsap.to(el, {
        rotateX: 118,
        opacity: 0,
        duration: 0.48,
        ease: 'power2.inOut',
        onComplete: () => {
          setRoleIdx((prev) => (prev + 1) % ROLES.length);
        },
      });
      return;
    }

    setRoleIdx((prev) => (prev + 1) % ROLES.length);
  }, []);

  useEffect(() => {
    timerRef.current = setInterval(triggerFlip, 2800);
    return () => clearInterval(timerRef.current);
  }, [triggerFlip]);

  const handleManualFlip = () => {
    clearInterval(timerRef.current);
    triggerFlip();
    timerRef.current = setInterval(triggerFlip, 2800);
  };

  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="shell hero-main">
        <div>
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-dot" aria-hidden="true" />
            <span>UI/UX &amp; Graphic Designer</span>
          </div>

          <h1 className="hero-h1">
            <span className="sr-only">
              Hi, I&apos;m Debayan. I am a UI/UX designer, front-end developer, graphic designer and app designer.
            </span>
            <span aria-hidden="true">
              Hi, I&apos;m Debayan.
              <br />
              <span className="hero-h1-muted">I am a</span>
            </span>
          </h1>

          <div className="hero-role-row">
            <div
              className="flip-calendar"
              role="button"
              tabIndex={0}
              aria-label={`Current role: ${currentRole.label}. Click to flip page.`}
              onClick={handleManualFlip}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleManualFlip();
                }
              }}
            >
              <div className="flip-calendar-rings" aria-hidden="true">
                {Array.from({ length: 7 }).map((_, i) => (
                  <span key={i} className="flip-ring" />
                ))}
              </div>

              {/* Underneath page revealed as the top page flips up */}
              <div className="flip-calendar-page flip-calendar-under" aria-hidden="true">
                <div className="flip-calendar-top">
                  <span className="flip-calendar-index mono">{nextRole.index}</span>
                  <span className="flip-calendar-tap">Click to flip</span>
                </div>
                <div className="flip-calendar-role">{nextRole.label}</div>
              </div>

              {/* Top hinged page that flips upward around the spiral rings */}
              <div ref={topPageRef} className="flip-calendar-page flip-calendar-sheet">
                <div className="flip-calendar-top">
                  <span className="flip-calendar-index mono">{currentRole.index}</span>
                  <span className="flip-calendar-tap">Click to flip</span>
                </div>
                <div className="flip-calendar-role">{currentRole.label}</div>
              </div>
            </div>
          </div>

          <div className="hero-ctas">
            <button type="button" className="btn-primary" onClick={onOpenHire}>
              <span>Contact me</span>
              <span className="btn-primary-badge" aria-hidden="true">
                →
              </span>
            </button>
            <button type="button" className="btn-secondary" onClick={onSeeWork}>
              See my work
            </button>
          </div>
        </div>

        <div className="hero-portrait-col">
          <div className="hero-portrait-frame">
            <img
              src="/images/ux-portfolio-portrait.png"
              alt="Debayan Chakraborty portrait"
              className="hero-portrait-img"
            />
            <button
              type="button"
              className="ability-trigger-btn"
              onClick={onOpenAbility}
            >
              <span>✦</span>
              <span>My ability card</span>
            </button>
          </div>
        </div>
      </div>

      <div className="hero-bottom-bar">
        <div className="shell hero-bottom-inner mono">
          <span>AVAILABLE FOR WORK</span>
          <span>REMOTE-FIRST, WORLDWIDE</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </div>
    </section>
  );
}

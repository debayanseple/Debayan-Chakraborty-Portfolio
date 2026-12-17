import React, { useEffect, useState } from 'react';

const PILLS = [
  'UI/UX Design',
  'Front-End Development',
  'Graphic Design',
  'App Designs',
  'Design Systems',
];

export default function Preloader({ onDone }) {
  const [pct, setPct] = useState(0);
  const [phase, setPhase] = useState('loading'); // loading -> exiting -> lifting -> done

  useEffect(() => {
    const start = performance.now();
    const duration = 1150;
    let rafId;

    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setPct(Math.round(eased * 100));

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setPhase('exiting');
        setTimeout(() => setPhase('lifting'), 320);
        setTimeout(() => {
          setPhase('done');
          onDone?.();
        }, 1150);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onDone]);

  if (phase === 'done') return null;

  const classes = [
    'loader',
    phase === 'exiting' ? 'is-exiting' : '',
    phase === 'lifting' ? 'is-exiting is-lifting' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} aria-hidden="true">
      <div className="loader-hud mono">
        <span>DEBAYAN CHAKRABORTY</span>
        <span>PORTFOLIO · 2026</span>
      </div>

      <div className="loader-pills">
        {PILLS.map((label, idx) => (
          <span
            key={label}
            className="loader-pill"
            style={{ animationDelay: `${idx * 75}ms` }}
          >
            {label}
          </span>
        ))}
      </div>

      <div className="loader-bottom">
        <div className="loader-counter-row">
          <span className="mono">LOADING EXPERIENCE</span>
          <span className="loader-pct mono">{String(pct).padStart(2, '0')}%</span>
        </div>
        <div className="loader-bar-track">
          <div className="loader-bar-fill" style={{ width: `${pct}%` }} />
        </div>
      </div>
    </div>
  );
}

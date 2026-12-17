import React, { useEffect, useRef, useState } from 'react';
import { ABILITY_STATS } from '../data/siteData';

export default function AbilityCardModal({ isOpen, onClose }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [flipped, setFlipped] = useState(false);
  const dragging = useRef(false);
  const startX = useRef(0);
  const dragOffset = useRef(0);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleMouseMove = (e) => {
    if (dragging.current) {
      const dx = e.clientX - startX.current;
      setTilt({ rx: 0, ry: dragOffset.current + dx * 0.45 });
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 16, ry: px * 18 });
  };

  const handleMouseDown = (e) => {
    dragging.current = true;
    startX.current = e.clientX;
    dragOffset.current = tilt.ry;
  };

  const handleMouseUp = () => {
    dragging.current = false;
  };

  const transform = `rotateX(${tilt.rx}deg) rotateY(${tilt.ry + (flipped ? 180 : 0)}deg)`;

  return (
    <div
      className="ability-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Debayan Chakraborty Ability Card"
    >
      <div className="ability-modal-hdr">
        <div>
          <div className="mono" style={{ fontSize: '0.72rem', letterSpacing: '0.14em', color: '#9E9292' }}>
            DEBAYAN CHAKRABORTY
          </div>
          <div style={{ fontSize: '1.1rem', fontWeight: 600 }}>Ability card</div>
        </div>
        <button type="button" className="ability-close-btn" onClick={onClose}>
          × Close
        </button>
      </div>

      <div
        className="ability-stage"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => {
          dragging.current = false;
          setTilt({ rx: 0, ry: 0 });
        }}
        onMouseUp={handleMouseUp}
      >
        <div
          className={`ability-card-3d ${flipped ? 'is-flipped' : ''}`}
          style={{ transform }}
          onMouseDown={handleMouseDown}
          onDoubleClick={() => setFlipped((f) => !f)}
        >
          {/* Front Face */}
          <div className="ability-face">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div className="mono" style={{ fontSize: '0.68rem', color: '#D8BE82', letterSpacing: '0.14em' }}>
                  UI/UX &amp; FRONT-END
                </div>
                <div style={{ fontSize: '1.4rem', fontWeight: 600, marginTop: '0.2rem' }}>
                  Debayan Chakraborty
                </div>
              </div>
              <div
                style={{
                  width: '3rem',
                  height: '3rem',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  border: '1px solid rgba(216,190,130,0.45)',
                }}
              >
                <img
                  src="/images/ux-portfolio-portrait.png"
                  alt="Debayan Chakraborty"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(100%)' }}
                />
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem' }}>
              {ABILITY_STATS.map((stat) => (
                <div key={stat.label} className="ability-stat-row">
                  <div className="ability-stat-top">
                    <span>{stat.label}</span>
                    <span className="mono" style={{ color: '#D8BE82' }}>
                      {stat.score}
                    </span>
                  </div>
                  <div className="ability-diamonds" aria-hidden="true">
                    {Array.from({ length: 10 }).map((_, idx) => (
                      <span
                        key={idx}
                        className={`diamond ${idx < Math.floor(stat.diamonds) ? 'is-filled' : ''}`}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div
              className="mono"
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '0.68rem',
                color: '#9E9292',
                borderTop: '1px solid rgba(232,228,224,0.12)',
                paddingTop: '0.85rem',
              }}
            >
              <span>based Kolkata</span>
              <span>works Remotely</span>
              <span>4+ live apps</span>
            </div>
          </div>

          {/* Back Face */}
          <div className="ability-face ability-face-back">
            <div className="mono" style={{ fontSize: '0.75rem', letterSpacing: '0.18em', color: '#D8BE82' }}>
              DEBAYAN CHAKRABORTY · 2026
            </div>
            <div style={{ fontSize: '1.6rem', fontWeight: 600, marginBlock: '0.75rem' }}>
              Designing Digital Experiences
            </div>
            <p style={{ fontSize: '0.88rem', color: '#9E9292', maxWidth: '16rem' }}>
              4 years building React.js &amp; MERN apps, design systems, and 4 live Android/iOS apps.
            </p>
          </div>
        </div>
      </div>

      <div className="ability-hint mono">
        HOVER TO TILT · DRAG TO ROTATE · DOUBLE-CLICK TO FLIP
      </div>
    </div>
  );
}

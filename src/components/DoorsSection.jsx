import React, { useEffect, useRef, useState } from 'react';
import { DOORS } from '../data/siteData';

export default function DoorsSection({
  activeDoorIdx,
  setActiveDoorIdx,
  enteringDoorId,
  onEnterDoor,
}) {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [zoomOrigin, setZoomOrigin] = useState('50% 50%');
  const stageRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    if (!gsap || !ScrollTrigger || !stageRef.current || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        stageRef.current,
        { scale: 0.9, y: 40, opacity: 0.65 },
        {
          scale: 1,
          y: 0,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            end: 'top 25%',
            scrub: 0.8,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const activeDoor = hoveredIdx !== null ? DOORS[hoveredIdx] : null;
  const alignRight = hoveredIdx !== null && hoveredIdx >= 2;

  const triggerEnter = (door, idx, el) => {
    setActiveDoorIdx(idx);
    const rect = el.getBoundingClientRect();

    if (stageRef.current) {
      const stageRect = stageRef.current.getBoundingClientRect();
      const ox = ((rect.left + rect.width / 2 - stageRect.left) / stageRect.width) * 100;
      const oy = ((rect.top + rect.height * 0.45 - stageRect.top) / stageRect.height) * 100;
      setZoomOrigin(`${ox}% ${oy}%`);
    }

    onEnterDoor(door, rect);
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      className="doors-section"
      aria-label="My work, one door per skill"
    >
      <div className="shell">
        <h2 className="doors-h2">Magic happens behind the doors</h2>

        <div
          ref={stageRef}
          className={`doors-stage ${
            hoveredIdx !== null || enteringDoorId ? 'has-active' : ''
          } ${enteringDoorId ? 'is-zooming' : ''}`}
          style={{ transformOrigin: zoomOrigin }}
        >
          {DOORS.map((door, idx) => {
            const isEntering = enteringDoorId === door.id;
            const isHovered = hoveredIdx === idx || isEntering;
            const isSelected = activeDoorIdx === idx;
            return (
              <div
                key={door.id}
                className={`door-unit ${isHovered ? 'is-active' : ''} ${
                  isEntering ? 'is-entering' : ''
                } ${isSelected && hoveredIdx === null ? 'is-selected' : ''}`}
                onMouseEnter={() => {
                  if (!enteringDoorId) setHoveredIdx(idx);
                }}
                onMouseLeave={() => {
                  if (!enteringDoorId) setHoveredIdx(null);
                }}
              >
                <div className="door-spotlight" aria-hidden="true" />

                <div
                  className="door-molding"
                  role="button"
                  tabIndex={0}
                  aria-label={`${door.title} — ${door.subtitle}`}
                  onClick={(e) => triggerEnter(door, idx, e.currentTarget)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      triggerEnter(door, idx, e.currentTarget);
                    }
                  }}
                >
                  <div className="door-interior" style={{ '--door-glow': door.glow }} />

                  <div
                    className="door-leaf"
                    style={{
                      '--door-color': door.color,
                      '--door-slat': door.slat,
                    }}
                  >
                    <span className="door-enter-pill">Click to enter</span>

                    <div className="door-plaque mono">{door.plaque}</div>

                    <div className="door-hardware" aria-hidden="true">
                      <span className="door-handle" />
                      <span className="door-keyhole" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {activeDoor && !enteringDoorId && (
            <div
              key={activeDoor.id}
              className={`door-overlay-panel ${
                alignRight ? 'is-left-side' : 'is-right-side'
              }`}
              style={{
                left: alignRight ? '4%' : hoveredIdx === 0 ? '31%' : '56%',
              }}
            >
              <h3 className="door-detail-title">{activeDoor.title}</h3>
              <p className="door-detail-sub mono">{activeDoor.subtitle}</p>
              <ul className="door-detail-bullets">
                {activeDoor.bullets.map((bullet) => (
                  <li key={bullet}>
                    <span className="door-check-icon" aria-hidden="true">
                      ✓
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      <div className="doors-baseboard" aria-hidden="true" />
    </section>
  );
}

import React, { useEffect, useRef, useState } from 'react';
import { TIMELINE_ENTRIES } from '../data/siteData';

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

export default function StorySection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [progress, setProgress] = useState(0);

  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const lineRef = useRef(null);
  const listRef = useRef(null);
  const railRef = useRef(null);
  const dtrackRef = useRef(null);
  const ttrackRef = useRef(null);
  const chRefs = useRef([]);
  const progressRef = useRef(0);

  // Measure rail bounds & track scroll progress + active chapter
  useEffect(() => {
    let firstY = 0;
    let lastY = 1;
    let rafId = null;

    const measure = () => {
      const line = lineRef.current;
      const items = chRefs.current.filter(Boolean);
      if (!line || items.length === 0) return;

      const lr = line.getBoundingClientRect();
      const firstDate = items[0].querySelector('.ch__date') || items[0];
      const lastDate = items[items.length - 1].querySelector('.ch__date') || items[items.length - 1];
      const fr = firstDate.getBoundingClientRect();
      const er = lastDate.getBoundingClientRect();

      firstY = fr.top - lr.top + fr.height / 2;
      lastY = er.top - lr.top + er.height / 2;
      const height = Math.max(1, lastY - firstY);

      [railRef.current, dtrackRef.current, ttrackRef.current].forEach((el) => {
        if (el) {
          el.style.setProperty('--r0', `${firstY}px`);
          el.style.setProperty('--rh', `${height}px`);
        }
      });
    };

    const update = () => {
      rafId = null;
      const line = lineRef.current;
      const list = listRef.current;
      const items = chRefs.current.filter(Boolean);
      if (!line || !list || items.length === 0) return;

      const lr = line.getBoundingClientRect();
      const mid = window.innerHeight * 0.5;
      const y = Math.max(firstY, Math.min(lastY, mid - lr.top));
      const p = Math.max(0, Math.min(1, (y - firstY) / Math.max(1, lastY - firstY)));

      progressRef.current = p;
      setProgress(p);

      if (sectionRef.current) {
        sectionRef.current.style.setProperty('--p', p.toFixed(4));
        sectionRef.current.style.setProperty('--warm', p.toFixed(4));
      }

      let active = 0;
      for (let i = 0; i < items.length; i++) {
        const top = lr.top + list.offsetTop + items[i].offsetTop;
        if (top < mid + 40) {
          active = i;
        }
      }
      setActiveIdx(active);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    const onResize = () => {
      measure();
      onScroll();
    };

    measure();
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  // 3D Clock Tunnel + Dust Particles Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const RINGS = 16;
    const GAP = 340;
    const FOCAL = 520;
    const R = 620;
    const len = RINGS * GAP;

    const particles = Array.from({ length: 70 }, (_, i) => ({
      z: (i / 70) * len,
      a: (i * 2.39996) % (Math.PI * 2),
      r: 0.35 + ((i * 37) % 65) / 100,
    }));

    let W = 0;
    let H = 0;
    let dpr = 1;

    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(W * dpr));
      canvas.height = Math.max(1, Math.floor(H * dpr));
    };

    resize();
    window.addEventListener('resize', resize);

    let rafId;
    const draw = () => {
      rafId = requestAnimationFrame(draw);
      if (!W || !H) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      const isDark = document.documentElement.getAttribute('data-mode') === 'dark';
      const rgb = isDark ? '232,228,224' : '26,24,24';
      const p = progressRef.current;
      const camZ = p * (TIMELINE_ENTRIES.length - 1) * GAP * 1.6;
      const spin = -p * Math.PI * 1.5;

      const cx = W * 0.5;
      const cy = H * 0.55;
      const k = Math.min(W, H) / 900;
      const ticks = window.innerWidth < 768 ? 36 : 60;

      for (let i = 0; i < RINGS; i++) {
        const z = (((i * GAP - camZ) % len) + len) % len + 60;
        const s = (FOCAL / z) * k;
        const fog =
          Math.min(1, Math.max(0, (z - 260) / 1100)) * Math.max(0, 1 - z / len);
        if (fog <= 0.01) continue;

        const rr = R * s;
        const rot = spin + i * 0.21;

        ctx.beginPath();
        ctx.arc(cx, cy, rr, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${rgb},${(fog * 0.12).toFixed(3)})`;
        ctx.lineWidth = Math.max(0.5, 1.2 * s);
        ctx.stroke();

        for (let t = 0; t < ticks; t++) {
          const isHour = t % (ticks / 12) === 0;
          const a = rot + (t / ticks) * Math.PI * 2;
          const tickLen = (isHour ? 46 : 18) * s;
          const r1 = rr - tickLen;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
          ctx.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
          ctx.strokeStyle = `rgba(${rgb},${(fog * (isHour ? 0.3 : 0.14)).toFixed(3)})`;
          ctx.lineWidth = Math.max(0.5, (isHour ? 3 : 1.4) * s);
          ctx.stroke();
        }

        if (rr < Math.min(W, H) * 0.45) {
          const ha = rot * 3 + i;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx + Math.cos(ha) * rr * 0.55, cy + Math.sin(ha) * rr * 0.55);
          ctx.strokeStyle = `rgba(${rgb},${(fog * 0.16).toFixed(3)})`;
          ctx.lineWidth = Math.max(0.5, 2 * s);
          ctx.stroke();
        }
      }

      for (const q of particles) {
        const z = (((q.z - camZ * 1.1) % len) + len) % len + 60;
        const s = (FOCAL / z) * k;
        const fog =
          Math.min(1, Math.max(0, (z - 260) / 1100)) * Math.max(0, 1 - z / len);
        if (fog <= 0.01) continue;
        const a = q.a + spin * 0.3;
        const pr = R * q.r * s;
        ctx.fillStyle = `rgba(${rgb},${(fog * 0.35).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(cx + Math.cos(a) * pr, cy + Math.sin(a) * pr, Math.max(0.6, 1.5 * s), 0, Math.PI * 2);
        ctx.fill();
      }
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const activeEntry = TIMELINE_ENTRIES[activeIdx] || TIMELINE_ENTRIES[0];
  const yearDigits = String(activeEntry.year).split('').map(Number);

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`story ${activeIdx === 0 ? 'is-now' : ''}`}
      data-ch={activeIdx}
      aria-label="Let's go back in time."
    >
      {/* Sticky Ambient Radial Glow */}
      <div className="story__amb" aria-hidden="true">
        <i className="amb-0" />
        <i className="amb-1" />
        <i className="amb-2" />
        <i className="amb-3" />
        <i className="amb-4" />
      </div>

      <div className="story__pin">
        <div className="shell story__stage">
          {/* Left Sticky Clock / Astrolabe Column */}
          <div className="story__clock">
            <canvas ref={canvasRef} className="story__bg" aria-hidden="true" />

            <div className="story__eyebrow">My story</div>
            <h2 className="story__h">Let&apos;s go back in time.</h2>

            <div className="story__yr" aria-label={activeEntry.year}>
              {yearDigits.map((digit, dIdx) => (
                <span key={dIdx} className="dg" aria-hidden="true">
                  <span
                    className="dg__c"
                    style={{
                      '--d': digit,
                      transitionDelay: `${dIdx * 0.04}s`,
                    }}
                  >
                    {DIGITS.map((n) => (
                      <i key={n}>{n}</i>
                    ))}
                  </span>
                </span>
              ))}
            </div>

            <div className="story__when">{activeEntry.range}</div>

            <div className="story__meter">
              <svg
                className="story__rw"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ transform: `rotate(${progress * -720}deg)` }}
                aria-hidden="true"
              >
                <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                <path d="M3 3v5h5" />
                <path d="M12 7v5l3 2" />
              </svg>
              <span className="story__count">
                {String(activeIdx + 1).padStart(2, '0')}
              </span>
              <span className="story__of">
                / {String(TIMELINE_ENTRIES.length).padStart(2, '0')}
              </span>
              <span className="story__bar" aria-hidden="true">
                <b style={{ transform: `scaleX(${progress})` }} />
              </span>
            </div>
          </div>

          {/* Right Editorial Timeline Rail */}
          <div ref={lineRef} className="story__line">
            <div ref={railRef} className="story__rail" aria-hidden="true" />
            <div ref={ttrackRef} className="story__ttrack" aria-hidden="true">
              <div className="story__tail" />
            </div>
            <div ref={dtrackRef} className="story__dtrack" aria-hidden="true">
              <div className="story__dot" />
            </div>

            <ol ref={listRef} className="story__list">
              {TIMELINE_ENTRIES.map((entry, idx) => (
                <li
                  key={entry.id}
                  ref={(el) => {
                    chRefs.current[idx] = el;
                  }}
                  className={`ch ${activeIdx === idx ? 'on' : ''}`}
                >
                  <div className="ch__date">{entry.range}</div>
                  <h3 className="ch__t">{entry.title}</h3>
                  <div className="ch__org">{entry.org}</div>
                  <ul className="ch__b">
                    {entry.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

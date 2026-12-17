import React, { useEffect, useRef, useState } from 'react';
import { NAV_ITEMS } from '../data/siteData';

function formatLocalTime(date) {
  let hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const ampm = hours >= 12 ? 'pm' : 'am';
  hours = hours % 12 || 12;

  const day = date.getDate();
  const month = date.toLocaleString('en-US', { month: 'long' });
  const year = date.getFullYear();

  return `${hours}:${minutes}${ampm} · ${day} ${month}, ${year}`;
}

export default function Header({ onNavigate, onOpenContact, activeSection }) {
  const [stuck, setStuck] = useState(false);
  const [away, setAway] = useState(false);
  const [timeStr, setTimeStr] = useState(() => formatLocalTime(new Date()));
  const lastY = useRef(0);

  useEffect(() => {
    const timer = setInterval(() => setTimeStr(formatLocalTime(new Date())), 15000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setStuck(y > 36);
      if (y > 160 && y > lastY.current + 6) {
        setAway(true);
      } else if (y < lastY.current - 6 || y <= 160) {
        setAway(false);
      }
      lastY.current = y;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const headerClass = ['hdr', stuck ? 'stuck' : '', away ? 'away' : '']
    .filter(Boolean)
    .join(' ');

  return (
    <header className={headerClass}>
      <div className="hdr-spacer" aria-hidden="true" />

      <nav className="hdr-nav" aria-label="Primary">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`hdr-nav-btn ${activeSection === item.id ? 'is-active' : ''}`}
            onClick={() => {
              if (item.isContact) {
                onOpenContact();
              } else {
                onNavigate(item);
              }
            }}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div className="hdr-time-pill" aria-label="Local time">
        <span className="hdr-time-label">Local time</span>
        <span className="hdr-time-value">{timeStr}</span>
      </div>
    </header>
  );
}

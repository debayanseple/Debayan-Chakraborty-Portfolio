import React, { useEffect, useState } from 'react';

function formatShortTime(date) {
  let hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const ampm = hours >= 12 ? 'pm' : 'am';
  hours = hours % 12 || 12;
  return `${hours}:${minutes}${ampm}`;
}

export default function Footer({ onOpenHire, onSeeWork }) {
  const [shortTime, setShortTime] = useState(() => formatShortTime(new Date()));

  useEffect(() => {
    const t = setInterval(() => setShortTime(formatShortTime(new Date())), 15000);
    return () => clearInterval(t);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className="site-footer"
      aria-label="Need something built? Let's make it happen."
    >
      <div className="shell">
        <div className="footer-status mono">
          <span className="footer-green-dot" aria-hidden="true" />
          <span>AVAILABLE FOR NEW WORK</span>
        </div>

        <h2 className="footer-h2">
          Need something built?{' '}
          <span className="footer-h2-muted">Let&apos;s make it happen.</span>
        </h2>

        <p className="footer-copy">
          I&apos;m available for UI/UX design, design systems, and front-end
          development. Tell me what you need and I&apos;ll get back to you
          within a day.
        </p>

        <div className="footer-ctas">
          <button
            type="button"
            className="footer-btn-primary"
            onClick={() => onOpenHire()}
          >
            <span>Contact me</span>
            <span aria-hidden="true">→</span>
          </button>
          <button
            type="button"
            className="footer-btn-secondary"
            onClick={onSeeWork}
          >
            See my work
          </button>
        </div>

        <div className="footer-links-grid">
          <div>
            <h3 className="footer-col-title mono">WORK</h3>
            <ul className="footer-col-list">
              <li><a href="#work">UI/UX Design</a></li>
              <li><a href="#work">Web Development</a></li>
              <li><a href="#work">Graphic Design</a></li>
              <li><a href="#work">App Designs</a></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-col-title mono">CONTACT</h3>
            <ul className="footer-col-list">
              <li><a href="mailto:deepchakraborty431@gmail.com">deepchakraborty431@gmail.com</a></li>
              <li><a href="tel:+918001316145">+91 8001316145</a></li>
              <li>
                <button type="button" onClick={() => onOpenHire()}>
                  Start a project
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-col-title mono">STATUS</h3>
            <ul className="footer-col-list">
              <li>Kolkata, West Bengal, India</li>
              <li>Remote-first, worldwide</li>
              <li>Local time {shortTime}</li>
            </ul>
          </div>
        </div>

        <div className="footer-legal-bar">
          <span>© 2026 Debayan Chakraborty. Designing Digital Experiences.</span>
          <a href="#home">Back to top ↑</a>
          <button
            type="button"
            className="back-to-top-btn"
            onClick={scrollToTop}
          >
            <span>Back to top</span>
            <span aria-hidden="true">↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
}

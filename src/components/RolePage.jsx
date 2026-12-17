import React, { useEffect, useState } from 'react';
import { ROLE_PAGES } from '../data/siteData';

export default function RolePage({ roleId, onBackToDoors }) {
  const page = ROLE_PAGES[roleId] || ROLE_PAGES['ui-ux-designer'];
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const gsap = window.gsap;
    if (gsap) {
      gsap.fromTo(
        '.role-intro-h1, .role-intro-p',
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65, stagger: 0.08, ease: 'power3.out' }
      );
      gsap.fromTo(
        '.role-card',
        { y: 36, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out', delay: 0.12 }
      );
    }
  }, [roleId]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setScrollPct(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const radius = 21;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - scrollPct);

  return (
    <div className="role-page">
      <section className="shell role-intro">
        <h1 className="role-intro-h1">{page.title}</h1>
        <p className="role-intro-p">{page.intro}</p>
      </section>

      <section className="shell role-stack" id="stack" aria-label="Projects">
        {page.projects.map((proj, idx) => {
          const isFlip = idx % 2 === 1;
          const theme = proj.screenTheme || { bg: '#111', accent: '#E8E4E0', badge: proj.meta };
          const textColor = theme.light ? '#1A1818' : '#E8E4E0';
          const mutedColor = theme.light ? 'rgba(26,24,24,0.55)' : 'rgba(232,228,224,0.55)';

          return (
            <article
              key={proj.id}
              className={`role-card ${isFlip ? 'flip' : ''}`}
              style={{ '--i': idx }}
            >
              <div className="role-card-in">
                <div className="role-card-info">
                  <div className="role-card-meta mono">{proj.meta}</div>
                  <h2 className="role-card-h2">{proj.title}</h2>
                  <div className="role-card-sub">{proj.sub}</div>
                  <p className="role-card-desc">{proj.desc}</p>

                  <ul className="role-tags">
                    {proj.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>

                  {proj.liveUrl ? (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="role-live-btn"
                    >
                      {proj.liveLabel}
                    </a>
                  ) : (
                    <div className="role-note">
                      <span className="role-note-dot" aria-hidden="true" />
                      <span>{proj.note}</span>
                    </div>
                  )}
                </div>

                <div className="mon-stage">
                  <div className="mon">
                    <div className="mon-body">
                      {proj.image ? (
                        <div
                          className="mon-screen"
                          style={{ padding: 0, backgroundColor: '#111010' }}
                        >
                          <img
                            src={proj.image}
                            alt={proj.title}
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: 'cover',
                              display: 'block',
                            }}
                          />
                        </div>
                      ) : (
                        <div
                          className="mon-screen"
                          style={{ backgroundColor: theme.bg, color: textColor }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span
                              className="mono"
                              style={{
                                fontSize: '0.62rem',
                                letterSpacing: '0.12em',
                                padding: '0.25rem 0.6rem',
                                borderRadius: '999px',
                                background: `${theme.accent}22`,
                                color: theme.accent,
                                border: `1px solid ${theme.accent}55`,
                              }}
                            >
                              {theme.badge}
                            </span>
                            <div style={{ display: 'flex', gap: '0.3rem' }}>
                              <span style={{ width: 6, height: 6, borderRadius: '50%', background: mutedColor }} />
                              <span style={{ width: 6, height: 6, borderRadius: '50%', background: mutedColor }} />
                              <span style={{ width: 6, height: 6, borderRadius: '50%', background: mutedColor }} />
                            </div>
                          </div>

                          <div>
                            <div style={{ fontSize: '1.35rem', fontWeight: 600, letterSpacing: '-0.02em' }}>
                              {proj.title}
                            </div>
                            <div style={{ fontSize: '0.78rem', color: mutedColor, marginTop: '0.2rem' }}>
                              {proj.sub}
                            </div>

                            <div
                              style={{
                                display: 'grid',
                                gridTemplateColumns: '1.2fr 1fr 1fr',
                                gap: '0.5rem',
                                marginTop: '1rem',
                              }}
                            >
                              {[0.85, 0.55, 0.7].map((op, bIdx) => (
                                <div
                                  key={bIdx}
                                  style={{
                                    height: '3.4rem',
                                    borderRadius: '0.45rem',
                                    background: theme.light ? 'rgba(26,24,24,0.06)' : 'rgba(255,255,255,0.06)',
                                    border: `1px solid ${theme.light ? 'rgba(26,24,24,0.08)' : 'rgba(255,255,255,0.08)'}`,
                                    padding: '0.5rem',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'space-between',
                                  }}
                                >
                                  <span
                                    style={{
                                      width: '45%',
                                      height: 4,
                                      borderRadius: 2,
                                      background: bIdx === 0 ? theme.accent : mutedColor,
                                      opacity: op,
                                    }}
                                  />
                                  <span
                                    style={{
                                      width: '75%',
                                      height: 6,
                                      borderRadius: 2,
                                      background: textColor,
                                      opacity: 0.25,
                                    }}
                                  />
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="mon-neck" aria-hidden="true" />
                    <div className="mon-foot" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <button type="button" className="backd-btn" onClick={onBackToDoors}>
        <span className="backd-arrow" aria-hidden="true">
          ←
        </span>
        <span>Back to the doors</span>
      </button>

      <button
        type="button"
        className="totop-btn"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <svg className="totop-ring" viewBox="0 0 48 48" aria-hidden="true">
          <circle
            cx="24"
            cy="24"
            r={radius}
            fill="none"
            stroke="var(--line)"
            strokeWidth="2"
          />
          <circle
            cx="24"
            cy="24"
            r={radius}
            fill="none"
            stroke="var(--foreground)"
            strokeWidth="2"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
          />
        </svg>
        <span style={{ position: 'relative', fontSize: '0.9rem' }}>↑</span>
      </button>
    </div>
  );
}

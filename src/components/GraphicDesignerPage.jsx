import React, { useEffect, useRef, useState } from 'react';
import { GRAPHIC_WORLDS } from '../data/siteData';

export default function GraphicDesignerPage({ onBackToDoors }) {
  const [scrollPct, setScrollPct] = useState(0);
  const [lightbox, setLightbox] = useState(null);

  const pageRef = useRef(null);
  const worldRefs = useRef([]);
  const trackRefs = useRef([]);
  const barRefs = useRef([]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  // GSAP ScrollTrigger for zero-shake horizontal scroll + gentle static breeze sway
  useEffect(() => {
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;

    const measure = () => {
      const navH = 64;
      worldRefs.current.forEach((worldEl, i) => {
        const trackEl = trackRefs.current[i];
        if (!worldEl || !trackEl) return;
        const overflow = Math.max(0, trackEl.offsetWidth - window.innerWidth + 64);
        const h = window.innerHeight - navH + overflow;
        worldEl.style.setProperty('--h', `${h}px`);
        worldEl.dataset.overflow = String(overflow);
      });
    };

    measure();

    let ctx;
    if (gsap && ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        // Horizontal print-line scroll locked to Lenis + ScrollTrigger
        worldRefs.current.forEach((worldEl, i) => {
          const trackEl = trackRefs.current[i];
          const barEl = barRefs.current[i];
          if (!worldEl || !trackEl) return;

          const getDistance = () =>
            Math.max(0, trackEl.offsetWidth - window.innerWidth + 64);

          if (getDistance() <= 0) {
            if (barEl) barEl.style.transform = 'scaleX(1)';
            return;
          }

          gsap.to(trackEl, {
            x: () => -getDistance(),
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: worldEl,
              start: 'top top+=64',
              end: 'bottom bottom',
              scrub: true,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                if (barEl) {
                  barEl.style.transform = `scaleX(${self.progress})`;
                }
              },
            },
          });
        });

        // Subtle continuous breeze/pendulum sway on each hanging print while static
        const prints = gsap.utils.toArray('.print');
        prints.forEach((el, idx) => {
          const base = idx % 2 === 0 ? -1.4 : 1.4;
          const target = idx % 2 === 0 ? 1.2 : -1.2;
          gsap.fromTo(
            el,
            { rotation: base },
            {
              rotation: target,
              duration: 2.8 + (idx % 4) * 0.55,
              ease: 'sine.inOut',
              repeat: -1,
              yoyo: true,
              force3D: true,
            }
          );
        });
      }, pageRef);

      ScrollTrigger.refresh();
    }

    const onScrollPct = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setScrollPct(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };

    const onResize = () => {
      measure();
      if (ScrollTrigger) ScrollTrigger.refresh();
    };

    window.addEventListener('scroll', onScrollPct, { passive: true });
    window.addEventListener('resize', onResize);
    onScrollPct();

    return () => {
      window.removeEventListener('scroll', onScrollPct);
      window.removeEventListener('resize', onResize);
      if (ctx) ctx.revert();
    };
  }, []);

  // Lightbox keyboard navigation
  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') {
        setLightbox((lb) => (lb ? { ...lb, idx: (lb.idx + 1) % lb.items.length } : null));
      }
      if (e.key === 'ArrowLeft') {
        setLightbox((lb) =>
          lb ? { ...lb, idx: (lb.idx - 1 + lb.items.length) % lb.items.length } : null
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  const openPrint = (world, printIdx) => {
    const print = world.prints[printIdx];
    if (print.slides && print.slides.length > 0) {
      setLightbox({
        title: print.title,
        items: print.slides.map((src) => ({ src, title: print.title })),
        idx: 0,
      });
    } else {
      setLightbox({
        title: `${world.title} ${world.em}`.trim(),
        items: world.prints.map((p) => ({ src: p.src, title: p.title })),
        idx: printIdx,
      });
    }
  };

  const radius = 21;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - scrollPct);

  return (
    <div ref={pageRef} className="role-page" style={{ paddingBottom: 0 }}>
      <section className="shell role-intro">
        <h1 className="role-intro-h1">Graphic Design</h1>
        <p className="role-intro-p">
          Brand systems, digital invitations, F&amp;B visuals and campaign creatives. Each
          project hangs on its own line, in its own colours: scroll to walk along it, click
          any print to see it up close.
        </p>
        <div className="gd-how mono">
          <i aria-hidden="true" />
          <span>SCROLL TO WALK THE LINE</span>
        </div>
      </section>

      <div className="worlds">
        {GRAPHIC_WORLDS.map((world, wIdx) => (
          <section
            key={world.id}
            ref={(el) => {
              worldRefs.current[wIdx] = el;
            }}
            className="world"
            style={{
              '--wbg': world.bg,
              '--wfg': world.fg,
              '--wacc': world.acc,
            }}
            aria-label={`${world.title} ${world.em}`}
          >
            <div className="world-pin">
              <div className="shell world-head">
                <div>
                  <div className="world-kicker mono">
                    <span>{world.num}</span>
                    <i aria-hidden="true" />
                    <span>{world.kicker}</span>
                  </div>
                  <h2 className="world-h2">
                    {world.title} <em>{world.em}</em>
                  </h2>
                </div>

                <div>
                  <p className="world-desc">{world.desc}</p>
                  <ul className="w-tags">
                    {world.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="track-wrap">
                <div
                  ref={(el) => {
                    trackRefs.current[wIdx] = el;
                  }}
                  className="track"
                >
                  {world.prints.map((print, pIdx) => (
                    <div
                      key={`${print.title}-${pIdx}`}
                      className={`print ${world.darkFrames ? 'dark' : ''} ${
                        print.slides ? 'deck' : ''
                      }`}
                    >
                      <span className="peg" aria-hidden="true" />
                      <div
                        className="paper"
                        role="button"
                        tabIndex={0}
                        aria-label={`Inspect ${print.title}`}
                        onClick={() => openPrint(world, pIdx)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            openPrint(world, pIdx);
                          }
                        }}
                      >
                        <img
                          src={print.src}
                          alt={print.title}
                          style={{ aspectRatio: print.aspect || '4/3' }}
                        />
                        {print.slides && (
                          <span className="deck-badge">
                            Carousel · {print.slides.length} slides
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="shell w-foot">
                <span className="w-bar" aria-hidden="true">
                  <i
                    ref={(el) => {
                      barRefs.current[wIdx] = el;
                    }}
                  />
                </span>
                <span className="w-hint mono">{world.hint}</span>
              </div>
            </div>
          </section>
        ))}
      </div>

      {lightbox && (
        <div
          className="lb"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightbox(null);
          }}
        >
          <div className="lb-top">
            <div className="mono" style={{ fontSize: '0.85rem' }}>
              <strong>{lightbox.title}</strong>{' '}
              <span style={{ opacity: 0.6, marginLeft: '0.75rem' }}>
                {lightbox.idx + 1} / {lightbox.items.length}
              </span>
            </div>
            <button
              type="button"
              className="lb-close"
              aria-label="Close lightbox"
              onClick={() => setLightbox(null)}
            >
              ×
            </button>
          </div>

          <div className="lb-stage">
            <button
              type="button"
              className="lb-nav lb-prev"
              aria-label="Previous print"
              onClick={() =>
                setLightbox((lb) =>
                  lb ? { ...lb, idx: (lb.idx - 1 + lb.items.length) % lb.items.length } : null
                )
              }
            >
              ←
            </button>
            <img
              src={lightbox.items[lightbox.idx].src}
              alt={lightbox.items[lightbox.idx].title}
            />
            <button
              type="button"
              className="lb-nav lb-next"
              aria-label="Next print"
              onClick={() =>
                setLightbox((lb) => (lb ? { ...lb, idx: (lb.idx + 1) % lb.items.length } : null))
              }
            >
              →
            </button>
          </div>

          <div className="lb-dots">
            {lightbox.items.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`View slide ${idx + 1}`}
                className={`lb-dot ${idx === lightbox.idx ? 'is-active' : ''}`}
                onClick={() => setLightbox((lb) => (lb ? { ...lb, idx } : null))}
              />
            ))}
          </div>
        </div>
      )}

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

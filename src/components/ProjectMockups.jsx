export function ProjectMockup({ theme }) {
  if (theme === 'ui') {
    return (
      <div className="pillar-mockup mockup-ui" aria-hidden="true">
        <div className="phone-frame phone-back">
          <div className="phone-notch" />
          <div className="phone-screen">
            <div className="ui-bar" />
            <div className="ui-hero-card blue" />
            <div className="ui-list">
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>
        <div className="phone-frame phone-front">
          <div className="phone-notch" />
          <div className="phone-screen">
            <div className="ui-photo" />
            <div className="ui-lines">
              <i className="w80" />
              <i className="w60" />
            </div>
            <div className="ui-cta-pill">Explore UI</div>
          </div>
        </div>
      </div>
    );
  }

  if (theme === 'frontend') {
    return (
      <div className="pillar-mockup mockup-frontend" aria-hidden="true">
        <div className="tablet-frame">
          <div className="tablet-top">
            <span />
            <span />
            <span />
          </div>
          <div className="tablet-body">
            <div className="code-header">&lt;App /&gt;</div>
            <div className="web-grid">
              <div className="web-card" />
              <div className="web-card" />
              <div className="web-card" />
              <div className="web-card" />
            </div>
            <div className="web-footer-bar" />
          </div>
        </div>
        <div className="mini-phone-overlay">
          <div className="phone-notch small" />
          <div className="mini-phone-grid">
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>
    );
  }

  if (theme === 'graphic') {
    return (
      <div className="pillar-mockup mockup-graphic" aria-hidden="true">
        <div className="brand-card brand-left">
          <div className="brand-circle" />
          <span className="brand-line" />
        </div>
        <div className="brand-card brand-top">
          <div className="poster-head" />
          <div className="poster-bars">
            <i />
            <i />
          </div>
        </div>
        <div className="brand-card brand-bottom">
          <div className="swatch-row">
            <span className="sw s1" />
            <span className="sw s2" />
            <span className="sw s3" />
          </div>
          <div className="poster-shape" />
        </div>
      </div>
    );
  }

  return (
    <div className="pillar-mockup mockup-social" aria-hidden="true">
      <div className="laptop-wrap">
        <div className="laptop-screen">
          <div className="social-topbar">
            <span className="social-dot" />
            <span className="social-pill">+64% Reach</span>
          </div>
          <div className="social-feed">
            <div className="feed-post p1" />
            <div className="feed-post p2" />
            <div className="feed-post p3" />
          </div>
          <div className="social-chart">
            <i style={{ height: '42%' }} />
            <i style={{ height: '65%' }} />
            <i style={{ height: '54%' }} />
            <i style={{ height: '86%' }} />
            <i style={{ height: '95%' }} />
          </div>
        </div>
        <div className="laptop-base" />
      </div>
    </div>
  );
}

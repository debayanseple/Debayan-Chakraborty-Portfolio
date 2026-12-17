import { useEffect } from 'react';
import { ProjectMockup } from './ProjectMockups.jsx';

export function CaseStudyModal({ project, onClose, email }) {
  useEffect(() => {
    if (!project) return undefined;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          aria-label="Close case study"
        >
          ✕
        </button>

        <div
          className="modal-preview"
          style={{ backgroundColor: project.pillarColor }}
        >
          {project.image ? (
            <img
              className="modal-preview-img"
              src={project.image}
              alt={`${project.name} showcase`}
            />
          ) : (
            <ProjectMockup theme={project.theme} />
          )}
        </div>

        <div className="modal-body">
          <div className="modal-meta-row">
            <span className="modal-badge">{project.category}</span>
            <span className="modal-year">
              {project.role} · {project.duration} · {project.year}
            </span>
          </div>

          <h3 id="modal-project-title">{project.name}</h3>
          <p className="modal-summary">{project.summary}</p>

          <div className="modal-metrics">
            {project.metrics.map((m) => (
              <div className="metric-box" key={m.label}>
                <strong>{m.value}</strong>
                <span>{m.label}</span>
              </div>
            ))}
          </div>

          <div className="modal-tags">
            {project.deliverables.map((item) => (
              <span className="deliverable-tag" key={item}>
                {item}
              </span>
            ))}
          </div>

          <div className="modal-actions">
            {project.liveUrl && (
              <a
                className="pill"
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
              >
                Live Demo <span>↗</span>
              </a>
            )}
            {project.repoUrl && (
              <a
                className="pill-outline"
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
              >
                GitHub <span>↗</span>
              </a>
            )}
            <a
              className={project.liveUrl ? 'pill-outline' : 'pill'}
              href={`mailto:${email}?subject=${encodeURIComponent(
                `${project.name} — Case Study Inquiry`
              )}`}
            >
              Request Case Study <span>→</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

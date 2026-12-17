import { useEffect } from 'react';

export function AllProjectsModal({ isOpen, projects, onSelectProject, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="all-projects-title"
      onClick={onClose}
    >
      <div
        className="modal-card all-projects-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          aria-label="Close all projects"
        >
          ✕
        </button>

        <div className="all-projects-header">
          <span className="modal-badge">
            {projects.length} Shipped &amp; Live Projects
          </span>
          <h3 id="all-projects-title">All UI/UX &amp; Web Projects</h3>
          <p>Click any project to view its case study, live demo, or GitHub repo.</p>
        </div>

        <div className="all-projects-list">
          {projects.map((project) => (
            <button
              type="button"
              key={project.id}
              className="all-project-item"
              onClick={() => {
                onClose();
                onSelectProject(project);
              }}
            >
              <span
                className="all-project-num"
                style={{ backgroundColor: project.pillarColor }}
              >
                {String(project.number).padStart(2, '0')}
              </span>
              <div className="all-project-info">
                <div className="all-project-top">
                  <strong>{project.name}</strong>
                  <span className="all-project-badge">{project.badge}</span>
                </div>
                <p>{project.shortDesc}</p>
              </div>
              <span className="all-project-arrow" aria-hidden="true">
                →
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

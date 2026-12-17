import { ProjectMockup } from './ProjectMockups.jsx';

export function CategoryPage({
  activeCategoryId,
  categories,
  allProjects,
  onSelectCategory,
  onSelectProject,
  onBack,
}) {
  const isAll = activeCategoryId === 'all';
  const activeCategory = categories.find((c) => c.id === activeCategoryId) || null;
  const filteredProjects = isAll
    ? allProjects
    : allProjects.filter((p) => p.categories?.includes(activeCategoryId));

  return (
    <main className="category-page">
      <div className="wrap">
        <div className="category-topbar">
          <button type="button" className="back-pill" onClick={onBack}>
            <span>←</span> Back to Portfolio
          </button>

          <div className="category-tabs" role="tablist" aria-label="Project categories">
            <button
              type="button"
              role="tab"
              aria-selected={isAll}
              className={`cat-tab ${isAll ? 'active' : ''}`}
              onClick={() => onSelectCategory('all')}
            >
              All ({allProjects.length})
            </button>
            {categories.map((cat) => (
              <button
                type="button"
                role="tab"
                aria-selected={activeCategoryId === cat.id}
                key={cat.id}
                className={`cat-tab ${activeCategoryId === cat.id ? 'active' : ''}`}
                onClick={() => onSelectCategory(cat.id)}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        <section
          className="category-hero"
          style={{
            '--cat-accent': activeCategory ? activeCategory.pillarColor : '#083b2c',
          }}
        >
          <div className="category-hero-copy">
            <span className="cat-kicker">
              {activeCategory
                ? `Category 0${activeCategory.number}`
                : 'Complete Archive'}
            </span>
            <h1>{activeCategory ? activeCategory.name : 'All Projects'}</h1>
            <p>
              {activeCategory
                ? activeCategory.shortDesc
                : 'Explore all shipped mobile apps, websites, design systems, and side projects.'}
            </p>
          </div>
          <div className="category-count">
            <strong>{filteredProjects.length}</strong>
            <span>{filteredProjects.length === 1 ? 'Project' : 'Projects'}</span>
          </div>
        </section>

        <section className="category-grid" aria-label="Category projects">
          {filteredProjects.map((project) => (
            <article
              className={`cat-project-card ${project.featured ? 'is-featured' : ''}`}
              key={project.id}
            >
              <button
                type="button"
                className="cat-card-visual"
                style={{ backgroundColor: project.pillarColor }}
                onClick={() => onSelectProject(project)}
                aria-label={`Open ${project.name} case study`}
              >
                <span className="cat-card-badge">{project.badge}</span>
                {project.image ? (
                  <img
                    className="cat-card-img"
                    src={project.image}
                    alt={`${project.name} preview`}
                  />
                ) : (
                  <div className="cat-card-mockup">
                    <ProjectMockup theme={project.theme} />
                  </div>
                )}
              </button>

              <div className="cat-card-body">
                <div className="cat-card-meta">{project.category}</div>
                <h3>{project.name}</h3>
                <p>{project.shortDesc}</p>

                <div className="cat-card-links">
                  <button
                    type="button"
                    className="pill cat-btn"
                    onClick={() => onSelectProject(project)}
                  >
                    Case Study <span>→</span>
                  </button>
                  {activeCategoryId !== 'graphic-design' && project.liveUrl && (
                    <a
                      className="pill-outline cat-btn"
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live <span>↗</span>
                    </a>
                  )}
                  {activeCategoryId !== 'graphic-design' && project.repoUrl && (
                    <a
                      className="pill-outline cat-btn"
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      GitHub <span>↗</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}

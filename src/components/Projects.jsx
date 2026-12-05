import { useState, useEffect } from 'react';
import '../styles/sections.css';

const CATEGORIES = ['All', 'Web Development', 'IoT & System'];

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
            <span className="project-category">{project.category}</span>
            {project.highlight && <span className="project-highlight">{project.highlight}</span>}
          </div>
          <h2 id="project-modal-title" className="project-title">
            {project.title}
          </h2>
          <p className="project-subtitle" style={{ marginBottom: 0 }}>
            {project.subtitle}
          </p>

          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close project details"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="modal-body">
          <p className="project-desc">{project.longDescription || project.description}</p>

          {Array.isArray(project.features) && project.features.length > 0 && (
            <>
              <h4>Key Features</h4>
              <ul className="modal-features">
                {project.features.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </>
          )}

          {Array.isArray(project.techStack) && project.techStack.length > 0 && (
            <>
              <h4>Tech Stack</h4>
              <div className="project-tech" style={{ marginBottom: '20px' }}>
                {project.techStack.map((tech, i) => (
                  <span key={i} className="badge badge-tech">
                    {tech}
                  </span>
                ))}
              </div>
            </>
          )}

          {(project.demoUrl || project.repoUrl) && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', paddingTop: '16px', borderTop: '1px solid var(--clr-border)' }}>
              {project.demoUrl && (
                <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  Open Live Demo
                </a>
              )}
              {project.repoUrl && (
                <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                  View Repository
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Projects({ projects = [], loading = false, error = null, onRetry }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered =
    activeFilter === 'All' ? projects : projects.filter((p) => p.category === activeFilter);

  const featuredProjects = filtered.filter((p) => p.featured);
  const standardProjects = filtered.filter((p) => !p.featured);

  return (
    <section className="projects section" id="projects">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Projects</div>
          <h2 className="section-title">Selected Systems &amp; Applications</h2>
          <p className="section-desc">
            Web platforms, payment integrations, and IoT operational systems built for real workflows.
          </p>
        </div>

        <div className="projects-filter" role="tablist" aria-label="Filter projects by category">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeFilter === cat}
              className={`filter-btn ${activeFilter === cat ? 'active' : ''}`}
              onClick={() => setActiveFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="state-box">
            <p className="state-box-title">Loading projects...</p>
            <p className="state-box-desc">Fetching project records from Supabase.</p>
          </div>
        ) : error ? (
          <div className="state-box">
            <p className="state-box-title">Could not load projects</p>
            <p className="state-box-desc">{error}</p>
            {onRetry && (
              <button type="button" className="btn btn-outline" onClick={onRetry}>
                Retry
              </button>
            )}
          </div>
        ) : filtered.length === 0 ? (
          <div className="state-box">
            <p className="state-box-title">No projects in this category</p>
            <p className="state-box-desc">Select another category or add projects in the Admin CMS.</p>
            <button type="button" className="btn btn-outline" onClick={() => setActiveFilter('All')}>
              Show All Projects
            </button>
          </div>
        ) : (
          <>
            {featuredProjects.length > 0 && (
              <div className="projects-featured-stack">
                {featuredProjects.map((project) => (
                  <article key={project.id} className="project-flagship">
                    <div>
                      <div className="project-meta-row">
                        <span className="project-category">{project.category}</span>
                        <span className="project-highlight">{project.highlight || 'Featured'}</span>
                      </div>
                      <h3 className="project-title">{project.title}</h3>
                      <p className="project-subtitle">{project.subtitle}</p>
                      <p className="project-desc">{project.description}</p>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                      <div className="project-tech">
                        {(project.techStack || []).map((tech, idx) => (
                          <span key={idx} className="badge badge-tech">
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="project-actions">
                        <button
                          type="button"
                          className="project-detail-btn"
                          onClick={() => setSelectedProject(project)}
                        >
                          View Specifications
                        </button>
                        {project.repoUrl && (
                          <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                            Repository
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {standardProjects.length > 0 && (
              <div className="projects-grid">
                {standardProjects.map((project) => (
                  <article key={project.id} className="project-card">
                    <div>
                      <div className="project-meta-row">
                        <span className="project-category">{project.category}</span>
                        <span className="project-highlight">{project.highlight}</span>
                      </div>
                      <h3 className="project-title">{project.title}</h3>
                      <p className="project-subtitle">{project.subtitle}</p>
                      <p className="project-desc">{project.description}</p>
                      <div className="project-tech">
                        {(project.techStack || []).slice(0, 4).map((tech, idx) => (
                          <span key={idx} className="badge badge-tech">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="project-actions">
                      <button
                        type="button"
                        className="project-detail-btn"
                        onClick={() => setSelectedProject(project)}
                      >
                        View Specifications
                      </button>
                      {project.repoUrl && (
                        <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                          Repository
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}

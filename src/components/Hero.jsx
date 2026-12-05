import { personalInfo } from '../data/portfolioData';
import '../styles/hero.css';

export default function Hero({ projectCount, experienceCount, dataSource }) {
  return (
    <section className="hero" id="hero">
      <div className="container">
        <div className="hero-grid">
          <div>
            <p className="hero-role-line">{personalInfo.subtitle}</p>
            <h1 className="hero-name">{personalInfo.name}</h1>
            <p className="hero-tagline">{personalInfo.tagline}</p>
            <p className="hero-bio">{personalInfo.bio}</p>

            <div className="hero-actions">
              <a
                href="#projects"
                className="btn btn-primary"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="btn btn-outline"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Contact &amp; Request CV
              </a>
            </div>
          </div>

          <aside className="hero-spec-panel" aria-label="Profile specifications">
            <div className="hero-spec-header">Engineering Profile</div>
            <div className="hero-spec-list">
              <div className="hero-spec-row">
                <span className="hero-spec-key">Degree</span>
                <span className="hero-spec-val">S.Kom, Information Systems</span>
              </div>
              <div className="hero-spec-row">
                <span className="hero-spec-key">Focus</span>
                <span className="hero-spec-val">Web, IoT, IT Support</span>
              </div>
              <div className="hero-spec-row">
                <span className="hero-spec-key">Projects</span>
                <span className="hero-spec-val">{projectCount} documented</span>
              </div>
              <div className="hero-spec-row">
                <span className="hero-spec-key">Work History</span>
                <span className="hero-spec-val">{experienceCount} roles</span>
              </div>
              <div className="hero-spec-row">
                <span className="hero-spec-key">Data Source</span>
                <span className="hero-spec-val">
                  {dataSource === 'supabase' ? 'Supabase Live' : 'Local Fallback'}
                </span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

import { personalInfo } from '../data/portfolioData';
import '../styles/sections.css';

export default function About({ timeline = [] }) {
  return (
    <section className="about section" id="about">
      <div className="container">
        <div className="section-header">
          <div className="section-label">About</div>
          <h2 className="section-title">Background &amp; Engineering Focus</h2>
          <p className="section-desc">
            Information Systems graduate focused on web applications, IoT integration, and reliable IT infrastructure.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-bio">
            <h3>
              Building practical systems, solving infrastructure problems, and{' '}
              <span className="text-accent">shipping reliable software</span>.
            </h3>
            <p>{personalInfo.bio}</p>
            <p>{personalInfo.bioExtended}</p>

            <div className="about-specs">
              <div className="about-spec-card">
                <h4>Education</h4>
                <p>Sistem Informasi, Universitas Gunadarma</p>
              </div>
              <div className="about-spec-card">
                <h4>Core Domains</h4>
                <p>Fullstack Web, IoT Systems, IT Support</p>
              </div>
              <div className="about-spec-card">
                <h4>Strengths</h4>
                <p>System Integration, Networking, Troubleshooting</p>
              </div>
              <div className="about-spec-card">
                <h4>Location</h4>
                <p>Depok / Jakarta, Indonesia</p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="timeline-heading">Chronological Ledger</h3>
            {timeline.length === 0 ? (
              <div className="state-box">
                <p className="state-box-desc">No timeline entries available yet.</p>
              </div>
            ) : (
              <div className="timeline">
                {timeline.map((item, i) => (
                  <div key={item.id ?? i} className="timeline-item">
                    <div className="timeline-year">{item.year}</div>
                    <div className="timeline-title">{item.title}</div>
                    <div className="timeline-desc">{item.description}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

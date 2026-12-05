import '../styles/sections.css';

export default function Experience({ experiences = [], loading = false }) {
  return (
    <section className="experience section" id="experience">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Experience</div>
          <h2 className="section-title">Work Experience</h2>
          <p className="section-desc">
            Hands-on roles across IoT engineering, fullstack web development, and airport IT infrastructure.
          </p>
        </div>

        {loading ? (
          <div className="state-box">
            <p className="state-box-title">Loading work experience...</p>
            <p className="state-box-desc">Fetching records from Supabase.</p>
          </div>
        ) : experiences.length === 0 ? (
          <div className="state-box">
            <p className="state-box-title">No experience entries yet</p>
            <p className="state-box-desc">Add work experience records from the Admin CMS.</p>
          </div>
        ) : (
          <div className="exp-ledger">
            {experiences.map((exp) => (
              <article key={exp.id} className="exp-row">
                <div className="exp-meta-col">
                  <span className="exp-period">{exp.period}</span>
                  <span className="exp-company">{exp.company}</span>
                  <span className="exp-location">{exp.location}</span>
                  <span className="exp-type">{exp.type}</span>
                </div>

                <div>
                  <h3 className="exp-position">{exp.position}</h3>
                  <p className="exp-desc">{exp.description}</p>
                  {Array.isArray(exp.responsibilities) && exp.responsibilities.length > 0 && (
                    <ul className="exp-responsibilities">
                      {exp.responsibilities.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

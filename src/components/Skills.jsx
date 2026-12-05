import '../styles/sections.css';

export default function Skills({ skills = [], loading = false }) {
  return (
    <section className="skills section" id="skills">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Skills</div>
          <h2 className="section-title">Technical Matrix</h2>
          <p className="section-desc">
            Tools, frameworks, and operational capabilities applied across production and internship environments.
          </p>
        </div>

        {loading ? (
          <div className="state-box">
            <p className="state-box-title">Loading skills...</p>
            <p className="state-box-desc">Fetching technical skills from Supabase.</p>
          </div>
        ) : skills.length === 0 ? (
          <div className="state-box">
            <p className="state-box-title">No skills listed yet</p>
            <p className="state-box-desc">Add skill categories in the Admin CMS.</p>
          </div>
        ) : (
          <div className="skills-matrix">
            {skills.map((group) => (
              <div key={group.id ?? group.category} className="skill-group">
                <h3 className="skill-group-title">{group.category}</h3>
                <div className="skill-rows">
                  {(group.items || []).map((skill, idx) => (
                    <div key={idx} className="skill-row">
                      <span className="skill-name">{skill.name}</span>
                      <span className={`skill-level ${String(skill.level).toLowerCase()}`}>
                        {skill.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

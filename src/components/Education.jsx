import '../styles/sections.css';

export default function Education({ education = [] }) {
  const edu = education[0];
  if (!edu) return null;

  return (
    <section className="education-section section" id="education">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Education</div>
          <h2 className="section-title">Academic Background</h2>
        </div>

        <div className="education-band">
          <div className="education-monogram" aria-hidden="true">UG</div>
          <div>
            <h3 style={{ fontSize: '20px', fontWeight: 800, color: 'var(--clr-white)' }}>
              {edu.institution}
            </h3>
            <p style={{ fontSize: '15px', fontWeight: 600, color: 'var(--clr-accent)', marginTop: '2px' }}>
              {edu.degree}
            </p>
            <div className="education-meta">
              <span>{edu.period}</span>
              <span>{edu.location}</span>
              {edu.gpa && <span>GPA: {edu.gpa}</span>}
            </div>
            <p style={{ fontSize: '14.5px', color: 'var(--clr-white-muted)' }}>
              {edu.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

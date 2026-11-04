import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { experiences } from '../data/portfolioData';
import '../styles/sections.css';

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease: [0.4, 0, 0.2, 1] },
  }),
};

function PlaneIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21 4 19 4s-2 1-3.5 2.5L11 10 2.8 8.2l-2 2 7.6 3.9L5 17.5l-1.5 1.5L5.5 21l2.9-3.1 3.9 7.6z"/>
    </svg>
  );
}

function CodeIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
    </svg>
  );
}

function CpuIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/>
      <line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/>
      <line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/>
      <line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/>
      <line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/>
    </svg>
  );
}

const EXP_ICONS = {
  plane: <PlaneIcon />,
  code: <CodeIcon />,
  cpu: <CpuIcon />,
};

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="experience section" id="experience" ref={ref}>
      <div className="container">

        <motion.div
          className="section-header"
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={fadeUp}
        >
          <div className="section-label">Experience</div>
          <h2 className="section-title">Work Experience</h2>
          <p className="section-desc">
            Hands-on professional experience spanning IoT systems, fullstack web development, and mission-critical IT infrastructure.
          </p>
        </motion.div>

        <div className="exp-timeline">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.id}
              className="exp-item"
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              variants={fadeUp}
              custom={i}
            >
              {/* Timeline Dot */}
              <div className="exp-dot" />

              {/* Card */}
              <div className="exp-card">
                <div className="exp-header">
                  <div className="exp-title-group">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--clr-accent)' }}>
                      {EXP_ICONS[exp.icon]}
                      <div className="exp-position">{exp.position}</div>
                    </div>
                    <div className="exp-company">{exp.company}</div>
                    <span className={`exp-type-badge ${exp.type.toLowerCase()}`}>
                      {exp.type}
                    </span>
                  </div>
                  <div className="exp-meta">
                    <div className="exp-period">{exp.period}</div>
                    <div className="exp-location">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                        <circle cx="12" cy="10" r="3"/>
                      </svg>
                      {exp.location}
                    </div>
                  </div>
                </div>

                <p className="exp-desc">{exp.description}</p>

                <ul className="exp-responsibilities">
                  {exp.responsibilities.map((item, j) => (
                    <li key={j}>{item}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


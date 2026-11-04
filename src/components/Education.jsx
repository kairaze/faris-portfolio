import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { education } from '../data/portfolioData';
import '../styles/sections.css';

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.4, 0, 0.2, 1] },
  }),
};

export default function Education() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const edu = education[0];

  return (
    <section className="education-section section" id="education" ref={ref}>
      <div className="container">

        <motion.div
          className="section-header"
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={fadeUp}
        >
          <div className="section-label">Education</div>
          <h2 className="section-title">Academic Background</h2>
          <p className="section-desc">
            Building a strong foundation in information systems and technology.
          </p>
        </motion.div>

        <motion.div
          className="education-card"
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={fadeUp}
          custom={0.2}
        >
          <div className="education-card-inner">

            {/* Logo / Initials */}
            <div className="education-logo">UG</div>

            {/* Info */}
            <div className="education-info">
              <h3 className="education-institution">{edu.institution}</h3>
              <p className="education-degree">{edu.degree}</p>
              <p className="education-field">{edu.field}</p>

              <div className="education-meta">
                {/* Period */}
                <div className="education-meta-item">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                    <line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/>
                    <line x1="3" y1="10" x2="21" y2="10"/>
                  </svg>
                  {edu.period !== '2022 – 2026' ? (
                    edu.period
                  ) : (
                    <span className="education-placeholder">
                      ✏️ 2022 - 2026
                    </span>
                  )}
                </div>

                {/* Location */}
                <div className="education-meta-item">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                  {edu.location}
                </div>

                {/* GPA */}
                {edu.gpa && (
                  <div className="education-meta-item">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                    </svg>
                    GPA: {edu.gpa}
                  </div>
                )}
              </div>

              <p className="education-desc">{edu.description}</p>
            </div>
          </div>
        </motion.div>

        {/* Additional note */}
      </div>
    </section>
  );
}


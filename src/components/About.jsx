import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { personalInfo, education, timeline } from '../data/portfolioData';
import '../styles/sections.css';

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.4, 0, 0.2, 1] },
  }),
};

function InfoCard({ icon, title, text }) {
  return (
    <motion.div className="about-info-card" variants={fadeUp} custom={0}>
      <div className="icon">{icon}</div>
      <h4>{title}</h4>
      <p>{text}</p>
    </motion.div>
  );
}

function TimelineItem({ item, index }) {
  return (
    <motion.div
      className="timeline-item"
      variants={fadeUp}
      custom={index * 0.08}
    >
      <div className="timeline-year">{item.year}</div>
      <div className="timeline-title">{item.title}</div>
      <div className="timeline-desc">{item.description}</div>
      <span className={`timeline-badge ${item.type}`}>
        {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
      </span>
    </motion.div>
  );
}

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="about section" id="about" ref={ref}>
      <div className="container">

        <motion.div
          className="section-header"
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={fadeUp}
        >
          <div className="section-label">About Me</div>
          <h2 className="section-title">The Person Behind the Code</h2>
          <p className="section-desc">
            Dedicated to building scalable web applications, IoT solutions, and reliable IT infrastructure.
          </p>
        </motion.div>

        <motion.div
          className="about-grid"
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          {/* Bio Column */}
          <div className="about-bio">
            <motion.h3 variants={fadeUp}>
              Building scalable systems, solving problems,{' '}
              <span className="text-accent">delivering solutions</span>.
            </motion.h3>

            <motion.p variants={fadeUp}>
              {personalInfo.bio}
            </motion.p>
            <motion.p variants={fadeUp}>
              {personalInfo.bioExtended}
            </motion.p>

            {/* Info Cards */}
            <div className="about-info-cards">
              <InfoCard
                icon={
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
                  </svg>
                }
                title="Education"
                text="Sistem Informasi — Universitas Gunadarma"
              />
              <InfoCard
                icon={
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
                  </svg>
                }
                title="Specialization"
                text="Fullstack Development, IT Support & Infrastructure"
              />
              <InfoCard
                icon={
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                  </svg>
                }
                title="Key Strengths"
                text="Problem Solving · IoT Integration · Network Operations"
              />
              <InfoCard
                icon={
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  </svg>
                }
                title="Focus"
                text="AI Integration · Cloud & Web Systems · Hardware Support"
              />
            </div>
          </div>

          {/* Timeline Column */}
          <div>
            <motion.h3 variants={fadeUp} style={{ fontSize: '18px', fontWeight: 700, letterSpacing: '-0.01em', marginBottom: '28px', color: 'var(--clr-white)' }}>
              My Journey
            </motion.h3>
            <div className="timeline">
              {timeline.map((item, i) => (
                <TimelineItem key={i} item={item} index={i} />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}


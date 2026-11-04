import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';
import '../styles/sections.css';

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.4, 0, 0.2, 1] },
  }),
};

const CONTACT_LINKS = [
  {
    label: 'Email',
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
    color: '#ef4444',
    bgColor: 'rgba(239, 68, 68, 0.12)',
    isPlaceholder: personalInfo.email.includes('example.com'),
  },
  {
    label: 'LinkedIn',
    value: 'faris-awshaf',
    href: personalInfo.linkedin,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
        <rect x="2" y="9" width="4" height="12"/>
        <circle cx="4" cy="4" r="2"/>
      </svg>
    ),
    color: '#0077b5',
    bgColor: 'rgba(0, 119, 181, 0.12)',
    isPlaceholder: personalInfo.linkedin.includes('your-profile'),
  },
  {
    label: 'GitHub',
    value: personalInfo.github.replace('https://github.com/', '@'),
    href: personalInfo.github,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
      </svg>
    ),
    color: '#f5f5f0',
    bgColor: 'rgba(245, 245, 240, 0.1)',
    isPlaceholder: personalInfo.github.includes('your-username'),
  },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="contact section" id="contact" ref={ref}>
      <div className="container">

        <motion.div
          className="section-header"
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={fadeUp}
        >
          <div className="section-label">Contact</div>
          <h2 className="section-title">Let's Connect</h2>
          <p className="section-desc">
            Open to opportunities, collaborations, and conversations.
          </p>
        </motion.div>

        <div className="contact-wrapper">
          {/* Contact Links */}
          <motion.div
            className="contact-links"
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          >
            {CONTACT_LINKS.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.isPlaceholder ? '#' : link.href}
                target={link.isPlaceholder ? undefined : '_blank'}
                rel="noopener noreferrer"
                className="contact-link"
                variants={fadeUp}
                custom={i}
                onClick={link.isPlaceholder ? (e) => e.preventDefault() : undefined}
                style={{ cursor: link.isPlaceholder ? 'default' : 'pointer', opacity: link.isPlaceholder ? 0.6 : 1 }}
                title={link.isPlaceholder ? 'Update in portfolioData.js' : undefined}
              >
                <div
                  className="contact-link-icon"
                  style={{ background: link.bgColor, color: link.color }}
                >
                  {link.icon}
                </div>
                <div className="contact-link-info">
                  <div className="contact-link-label">{link.label}</div>
                  <div className="contact-link-value">
                    {link.isPlaceholder
                      ? `[Add your ${link.label}]`
                      : link.value}
                  </div>
                </div>
                <div className="contact-link-arrow">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                  </svg>
                </div>
              </motion.a>
            ))}
          </motion.div>

          {/* Side Info */}
          <motion.div
            className="contact-side"
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={fadeUp}
            custom={0.4}
          >
            {/* Availability */}
            <div className="contact-availability">
              <div className="availability-indicator">
                <div className="availability-dot" />
                <span className="availability-label">Available for Opportunities</span>
              </div>
              <p className="availability-desc">
                Currently open to full-time positions, freelance projects, and interesting collaborations in IT development and infrastructure.
              </p>
            </div>

            {/* Quote */}
            <div style={{
              padding: '28px',
              background: 'var(--clr-bg-card)',
              border: '1px solid var(--clr-border)',
              borderRadius: 'var(--radius-lg)',
              borderLeft: '3px solid var(--clr-accent)',
            }}>
              <p style={{ fontSize: '15px', color: 'var(--clr-white-muted)', lineHeight: 1.7, fontStyle: 'italic' }}>
                "The piano has a beautiful quality — every key, when pressed with intention, produces something meaningful. I try to bring the same intentionality to every line of code."
              </p>
              <p style={{ marginTop: '14px', fontSize: '12px', color: 'var(--clr-white-dim)', fontFamily: 'var(--font-secondary)', fontWeight: 600 }}>
                — Faris Awshaf
              </p>
            </div>

            {/* Piano mini decoration */}
            <div style={{ display: 'flex', gap: '2px', justifyContent: 'center', opacity: 0.2 }} aria-hidden="true">
              {[1,0,1,1,0,1,0,1,1,0,1,0].map((isBlack, i) => (
                isBlack ? (
                  <div key={i} style={{ width: '14px', height: '28px', background: 'white', borderRadius: '0 0 2px 2px', margin: '0 -7px', position: 'relative', zIndex: 1 }} />
                ) : (
                  <div key={i} style={{ width: '20px', height: '48px', background: 'rgba(245,245,240,0.6)', border: '1px solid rgba(245,245,240,0.2)', borderRadius: '0 0 3px 3px' }} />
                )
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}


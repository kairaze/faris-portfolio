import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';
import '../styles/hero.css';

const FLOATING_NOTES = ['♩', '♪', '♫', '♬', '𝄞'];

function FloatingNote({ symbol, style }) {
  return (
    <span className="floating-note" style={style}>
      {symbol}
    </span>
  );
}

export default function Hero() {
  const heroRef = useRef(null);

  // Parallax on mouse move
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const handleMouseMove = (e) => {
      const { left, top, width, height } = hero.getBoundingClientRect();
      const x = (e.clientX - left - width / 2) / width;
      const y = (e.clientY - top - height / 2) / height;

      const glow1 = hero.querySelector('.hero-glow-1');
      const glow2 = hero.querySelector('.hero-glow-2');
      if (glow1) {
        glow1.style.transform = `translate(${x * 20}px, ${y * 20}px)`;
      }
      if (glow2) {
        glow2.style.transform = `translate(${-x * 15}px, ${-y * 15}px)`;
      }
    };

    hero.addEventListener('mousemove', handleMouseMove);
    return () => hero.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleScrollDown = () => {
    const about = document.getElementById('about');
    if (about) {
      about.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] },
    },
  };

  // Piano animation for the hero background
  const keyVariants = {
    initial: { scaleY: 1, background: 'rgba(245,245,240,0.08)' },
    animate: (i) => ({
      scaleY: [1, 1.12, 1],
      background: ['rgba(245,245,240,0.08)', 'rgba(201,169,110,0.25)', 'rgba(245,245,240,0.08)'],
      transition: {
        duration: 0.5,
        delay: i * 0.08,
        ease: 'easeInOut',
      },
    }),
  };

  return (
    <section className="hero" ref={heroRef} id="hero">
      {/* Background */}
      <div className="hero-bg">
        <div className="hero-grid" />
        <div className="hero-glow hero-glow-1" />
        <div className="hero-glow hero-glow-2" />

        {/* Staff lines */}
        <div className="hero-staff" aria-hidden="true">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="hero-staff-line" />
          ))}
        </div>

        {/* Floating notes */}
        {FLOATING_NOTES.map((sym, i) => (
          <FloatingNote
            key={i}
            symbol={sym}
            style={{
              left: `${10 + i * 18}%`,
              top: `${20 + (i % 3) * 20}%`,
              animationDelay: `${i * 1.4}s`,
              animationDuration: `${7 + i * 1.2}s`,
              fontSize: `${16 + (i % 3) * 6}px`,
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <motion.div
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Eyebrow */}
        <motion.div className="hero-eyebrow" variants={itemVariants}>
          {personalInfo.tagline}
        </motion.div>

        {/* Name */}
        <motion.h1 className="hero-name" variants={itemVariants}>
          <span className="first">Faris</span>
          <span className="last">Awshaf</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.div className="hero-title-row" variants={itemVariants}>
          <span className="hero-title">Information Systems Graduate</span>
          <span className="hero-title-dot" />
          <span className="hero-title">Fullstack Developer</span>
          <span className="hero-title-dot" />
          <span className="hero-title">IT Support</span>
          <span className="hero-title-dot" />
          <span className="hero-title">IoT Systems</span>
        </motion.div>

        {/* Bio */}
        <motion.p className="hero-bio" variants={itemVariants}>
          {personalInfo.bio}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div className="hero-actions" variants={itemVariants}>
          <a
            href="#projects"
            className="btn btn-primary"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" />
            </svg>
            Explore My Work
          </a>
          <a
            href={personalInfo.cvUrl}
            className="btn btn-outline"
            download
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download CV
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div className="hero-stats" variants={itemVariants}>
          <div className="hero-stat">
            <span className="hero-stat-value">4+</span>
            <span className="hero-stat-label">Projects</span>
          </div>
          <div className="hero-stat-divider" />
          <div className="hero-stat">
            <span className="hero-stat-value">3</span>
            <span className="hero-stat-label">Work Experiences</span>
          </div>
          <div className="hero-stat-divider" />
          <div className="hero-stat">
            <span className="hero-stat-value">S.Kom</span>
            <span className="hero-stat-label">Degree</span>
          </div>
        </motion.div>
      </motion.div>

      {/* Animated Piano Keys at Bottom */}
      <motion.div
        className="piano-hero-section"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.2 }}
        aria-hidden="true"
      >
        <div className="piano-keys-bg">
          {[...Array(21)].map((_, i) => {
            // Pattern: W W B W B W W B W B W B W W B W B W W B W
            const blackPattern = [2, 4, 7, 9, 11, 14, 16, 19];
            const isBlack = blackPattern.includes(i);
            return isBlack ? (
              <div key={i} className="piano-key-bg-black" />
            ) : (
              <div key={i} className="piano-key-bg-white" />
            );
          })}
        </div>
      </motion.div>

      {/* Scroll Hint */}
      <motion.button
        className="scroll-hint"
        onClick={handleScrollDown}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ delay: 2, duration: 0.6 }}
        whileHover={{ opacity: 1 }}
        aria-label="Scroll to explore"
      >
        <span className="scroll-hint-text">Scroll to Explore</span>
        <div className="scroll-mouse">
          <div className="scroll-mouse-wheel" />
        </div>
      </motion.button>
    </section>
  );
}


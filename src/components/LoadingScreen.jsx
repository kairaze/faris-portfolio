import { motion, AnimatePresence } from 'framer-motion';
import '../styles/global.css';

export default function LoadingScreen({ isLoading }) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        >
          {/* Animated Piano Keys */}
          <div className="loading-piano" aria-hidden="true">
            {[...Array(7)].map((_, i) => (
              <div key={i} className="loading-key" />
            ))}
          </div>

          {/* Text */}
          <motion.div
            className="loading-text"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Loading Portfolio
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 1.2, repeat: Infinity }}
            >
              ...
            </motion.span>
          </motion.div>

          {/* Tagline */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 0.6 }}
            style={{
              fontSize: '11px',
              letterSpacing: '0.15em',
              color: 'var(--clr-white-dim)',
              fontFamily: 'var(--font-secondary)',
              textTransform: 'uppercase',
            }}
          >
            Fullstack Developer · IT Support
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}


import { personalInfo } from '../data/portfolioData';
import '../styles/sections.css';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  const handleNavClick = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-simple">
          <div className="footer-brand">
            <span className="footer-name">{personalInfo.name}</span>
            <span className="footer-tagline">{personalInfo.subtitle}</span>
          </div>

          <nav className="footer-links" aria-label="Footer navigation">
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                onClick={(e) => { e.preventDefault(); handleNavClick(href); }}
              >
                {label}
              </a>
            ))}
          </nav>
        </div>

        <div className="footer-bottom-simple">
          <p className="footer-credit">
            © {year} {personalInfo.name}. All rights reserved.
          </p>
          <span style={{ fontSize: '12px', color: 'var(--clr-white-dim)', fontFamily: 'var(--font-secondary)', opacity: 0.6 }}>
            Tangerang, Indonesia
          </span>
        </div>
      </div>
    </footer>
  );
}

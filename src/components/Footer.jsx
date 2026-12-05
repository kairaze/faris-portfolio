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

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-simple">
          <div>
            <div className="footer-name">{personalInfo.name}</div>
            <div className="footer-tagline">{personalInfo.subtitle}</div>
          </div>

          <nav className="footer-links" aria-label="Footer navigation">
            {NAV_LINKS.map(({ label, href }) => (
              <a key={href} href={href} onClick={(e) => handleNavClick(e, href)}>
                {label}
              </a>
            ))}
          </nav>
        </div>

        <div className="footer-bottom-simple">
          <p>© {year} {personalInfo.name}. All rights reserved.</p>
          <span>Depok / Jakarta, Indonesia</span>
        </div>
      </div>
    </footer>
  );
}

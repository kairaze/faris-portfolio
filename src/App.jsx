import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { usePortfolioData } from './hooks/usePortfolioData';
import './styles/global.css';

export default function App() {
  const {
    experiences,
    projects,
    skills,
    education,
    timeline,
    loading,
    error,
    source,
    refetch,
  } = usePortfolioData();

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero
          projectCount={projects.length}
          experienceCount={experiences.length}
          dataSource={source}
        />
        <About timeline={timeline} />
        <Experience experiences={experiences} loading={loading} />
        <Projects
          projects={projects}
          loading={loading}
          error={error}
          onRetry={refetch}
        />
        <Skills skills={skills} loading={loading} />
        <Education education={education} />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Timeline from './components/Timeline';
import Register from './components/Register';
import Submission from './components/Submission';
import Rules from './components/Rules';
import Judges from './components/Judges';
import Prizes from './components/Prizes';
import Footer from './components/Footer';

const SECTION_IDS = ['hero', 'about', 'timeline', 'register', 'submission', 'rules', 'judges', 'prizes', 'footer'];

function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

export default function App() {
  const [theme, setTheme] = useState('dark');
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id || 'hero');
            break;
          }
        }
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleSectionClick = useCallback((id) => {
    setActiveSection(id);
    scrollToId(id);
  }, []);

  return (
    <motion.div
      className="app"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <Navbar
        theme={theme}
        setTheme={setTheme}
        activeSection={activeSection}
        onSectionClick={handleSectionClick}
      />
      <main>
        <Hero
          onRegisterClick={() => handleSectionClick('register')}
          onTimelineClick={() => handleSectionClick('timeline')}
        />
        <About />
        <Timeline />
        <Register />
        <Submission />
        <Rules />
        <Judges />
        <Prizes />
        <Footer />
      </main>
    </motion.div>
  );
}

import { motion } from 'framer-motion';

const SECTIONS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'register', label: 'Register' },
  { id: 'submission', label: 'Submit' },
  { id: 'rules', label: 'Rules' },
  { id: 'judges', label: 'Judges' },
  { id: 'prizes', label: 'Prizes' },
  { id: 'footer', label: 'Contact' },
];

export default function Navbar({ theme, setTheme, activeSection, onSectionClick }) {
  const themes = [
    { id: 'dark', label: 'Dark', icon: '🌙' },
    { id: 'light', label: 'Light', icon: '☀️' },
    { id: 'neon', label: 'Neon', icon: '⚡' },
    { id: 'gradient', label: 'Gradient', icon: '🎨' },
  ];

  return (
    <header className="navbar-wrapper">
      <motion.nav
        className="navbar"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <div className="navbar-inner">
          <a href="#hero" className="nav-logo" onClick={(e) => { e.preventDefault(); onSectionClick?.('hero'); }}>
            CODE <span>CURRENT</span>
          </a>
          <div className="nav-actions">
            <div className="theme-toggle" role="group" aria-label="Theme switcher">
              {themes.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={theme === t.id ? 'active' : ''}
                  onClick={() => setTheme(t.id)}
                  aria-pressed={theme === t.id}
                  title={`${t.label} theme`}
                >
                  {t.icon}
                </button>
              ))}
            </div>
            <a
              href="#register"
              className="btn-primary"
              onClick={(e) => { e.preventDefault(); onSectionClick?.('register'); }}
            >
              Register
            </a>
          </div>
        </div>
      </motion.nav>
      <motion.div
        className="section-nav"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <div className="section-nav-inner">
          {SECTIONS.map((s) => (
            <button
              key={s.id}
              type="button"
              className={`section-nav-link ${activeSection === s.id ? 'active' : ''}`}
              onClick={() => onSectionClick?.(s.id)}
            >
              {s.label}
            </button>
          ))}
        </div>
      </motion.div>
    </header>
  );
}

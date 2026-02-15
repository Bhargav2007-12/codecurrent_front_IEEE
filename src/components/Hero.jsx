import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';

export default function Hero({ onRegisterClick, onTimelineClick }) {
  const titleRef = useRef(null);
  const arcRef = useRef(null);
  const [particles, setParticles] = useState([]);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    setParticles(
      Array.from({ length: 40 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1,
        duration: Math.random() * 10 + 10,
        delay: Math.random() * 5,
      }))
    );
  }, []);

  useEffect(() => {
    if (!titleRef.current) return;
    gsap.fromTo(
      titleRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
    );
  }, []);

  useEffect(() => {
    if (!arcRef.current) return;
    gsap.fromTo(
      arcRef.current,
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 1.2, ease: 'power2.out', delay: 0.3 }
    );
  }, []);

  const handleMouseMove = (e) => {
    mouseRef.current = { x: e.clientX, y: e.clientY };
  };

  return (
    <section id="hero" className="hero section-hero" onMouseMove={handleMouseMove}>
      <div ref={arcRef} className="hero-arc" aria-hidden="true" />
      <div className="hero-waves" aria-hidden="true" />
      <div className="hero-particles" aria-hidden="true">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="particle"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
            }}
          />
        ))}
      </div>

      <motion.h1
        ref={titleRef}
        className="hero-title glow-text"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        CODE CURRENT
      </motion.h1>
      <TypewriterSubtitle />
      <div className="hero-buttons">
        <motion.a
          href="#register"
          className="btn-primary"
          onClick={(e) => {
            e.preventDefault();
            onRegisterClick?.();
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
        >
          Register Now
        </motion.a>
        <motion.a
          href="#timeline"
          className="btn-secondary"
          onClick={(e) => {
            e.preventDefault();
            onTimelineClick?.();
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
        >
          View Timeline
        </motion.a>
      </div>
      <div className="hero-logos" style={{ marginTop: '48px', display: 'flex', gap: '24px', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
        <motion.span
          style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          IEEE Student Chapter
        </motion.span>
        <motion.span
          style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '1rem' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
        >
          RGIPT
        </motion.span>
      </div>
    </section>
  );
}

function TypewriterSubtitle() {
  const text = 'IEEE Hackathon – Build • Compete • Innovate';
  const [display, setDisplay] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      if (i <= text.length) {
        setDisplay(text.slice(0, i));
        i++;
      } else {
        setDone(true);
        clearInterval(t);
      }
    }, 60);
    return () => clearInterval(t);
  }, []);

  return (
    <p className="hero-subtitle">
      {display}
      {!done && <span className="typewriter-cursor" />}
    </p>
  );
}

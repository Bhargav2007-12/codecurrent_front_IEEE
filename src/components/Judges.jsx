import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const judges = [
  { name: 'Dr. Jane Smith', role: 'Technical Judge', initial: 'JS', linkedin: '#' },
  { name: 'Prof. Rahul Kumar', role: 'Mentor & Judge', initial: 'RK', linkedin: '#' },
  { name: 'Ms. Priya Sharma', role: 'Industry Mentor', initial: 'PS', linkedin: '#' },
  { name: 'Dr. Amit Patel', role: 'Technical Judge', initial: 'AP', linkedin: '#' },
];

export default function Judges() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="judges" className="section section-judges" ref={ref}>
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        Judges & Mentors
      </motion.h2>
      <motion.p
        className="section-subtitle"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        Meet the experts evaluating your projects.
      </motion.p>
      <motion.div
        className="judges-grid"
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        {judges.map((j, i) => (
          <motion.div
            key={j.name}
            className="judge-card"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.1 * i }}
          >
            <div className="judge-card-inner">
              <div className="judge-card-front">
                <div className="judge-avatar">{j.initial}</div>
                <h3>{j.name}</h3>
                <p className="role">{j.role}</p>
              </div>
              <div className="judge-card-back">
                <h3 style={{ color: '#fff', marginBottom: '4px' }}>{j.name}</h3>
                <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.9rem' }}>{j.role}</p>
                <a href={j.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn →
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

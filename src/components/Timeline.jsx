import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const steps = [
  { title: 'Registration Opens', desc: 'Sign up with your team. Fill in details and get access to the hackathon portal.' },
  { title: 'Problem Statement Release', desc: 'Official problem statements and themes are released. Start ideating and planning.' },
  { title: 'Hackathon Starts', desc: 'Coding begins! Build your solution within the given timeframe.' },
  { title: 'Mid Evaluation', desc: 'Checkpoint submission and mentor feedback to keep you on track.' },
  { title: 'Final Submission', desc: 'Submit your project, demo video, and repository links before the deadline.' },
  { title: 'Results', desc: 'Winners are announced. Prizes and certificates for top teams.' },
];

export default function Timeline() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="timeline" className="section section-timeline" ref={ref}>
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        Timeline
      </motion.h2>
      <motion.p
        className="section-subtitle"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        Key milestones from registration to results.
      </motion.p>
      <div className="timeline-wrap">
        <motion.div
          className="timeline-line"
          initial={{ scaleY: 0 }}
          animate={inView ? { scaleY: 1 } : { scaleY: 0 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
        />
        {steps.map((step, i) => (
          <motion.div
            key={step.title}
            className="timeline-item"
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.15 * i }}
          >
            <div className="timeline-dot" />
            <motion.div
              className="glass-card"
              style={{ padding: '20px 24px' }}
              whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(139, 92, 246, 0.35)' }}
              transition={{ duration: 0.2 }}
            >
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

import { useState, useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';

const prizes = [
  { icon: '🥇', value: 0, suffix: 'K', label: 'Winner Prize', max: 50 },
  { icon: '🥈', value: 0, suffix: 'K', label: 'Runner Up', max: 25 },
  { icon: '🎓', value: 0, suffix: '+', label: 'Certificates', max: 100 },
  { icon: '🎁', value: 0, suffix: '', label: 'Swags', max: 50 },
];

function Counter({ value, suffix, duration = 2 }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const end = value;
    const step = end / (duration * 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [value, duration]);

  return (
    <>
      {count}
      {suffix}
    </>
  );
}

export default function Prizes() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (inView && !started) setStarted(true);
  }, [inView, started]);

  return (
    <section id="prizes" className="section section-prizes" ref={ref}>
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        Prizes & Certificates
      </motion.h2>
      <motion.p
        className="section-subtitle"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        Win exciting prizes and recognition.
      </motion.p>
      <motion.div
        className="prizes-grid"
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        {prizes.map((p, i) => (
          <motion.div
            key={p.label}
            className="glass-card prize-card"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.4, delay: 0.1 * i }}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
          >
            <div className="icon">{p.icon}</div>
            <div className="value">
              {started ? (
                <Counter value={p.max} suffix={p.suffix} />
              ) : (
                `0${p.suffix}`
              )}
            </div>
            <div className="label">{p.label}</div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

import { useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';

const cards = [
  {
    title: 'What is Code Current?',
    body: 'Code Current is a flagship hackathon by IEEE Student Chapter RGIPT where students build, compete, and innovate. Tackle real-world problems, collaborate with peers, and showcase your technical skills.',
  },
  {
    title: 'Organized by IEEE RGIPT',
    body: 'The IEEE Student Chapter at Rajiv Gandhi Institute of Petroleum Technology brings you this platform to learn, network, and win. We focus on innovation and ethical engineering.',
  },
  {
    title: 'Mode & Participation',
    body: 'The hackathon can be conducted in Online, Hybrid, or Offline mode. Only students (undergraduate or postgraduate) can participate. Team size and duration will be announced with the problem statements.',
  },
  {
    title: 'Who Can Participate?',
    body: 'Students from any recognized college or university. Solo or team participation as per rules. Bring your ideas, your code, and your passion for technology.',
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="about" className="section section-about" ref={ref}>
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        About the Hackathon
      </motion.h2>
      <motion.p
        className="section-subtitle"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        Everything you need to know about Code Current and how to get started.
      </motion.p>
      <motion.div
        className="about-grid"
        variants={container}
        initial="hidden"
        animate={inView ? 'show' : 'hidden'}
      >
        {cards.map((c, i) => (
          <motion.div
            key={c.title}
            className="glass-card about-card"
            variants={item}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            style={{ transformOrigin: 'center center' }}
          >
            <h3>{c.title}</h3>
            <p>{c.body}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

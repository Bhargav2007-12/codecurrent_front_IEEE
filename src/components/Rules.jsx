import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const rules = [
  {
    title: 'Hackathon rules',
    body: 'All participants must be students. One submission per team. No pre-built solutions; code must be written during the hackathon window. Respect the code of conduct and treat everyone with respect. Decisions of the organizing committee and judges are final.',
  },
  {
    title: 'Submission guidelines',
    body: 'Submit before the deadline. Include a README with setup instructions, demo video link if required, and repository link. Ensure your repo is public during evaluation. ZIP/PPT/PDF can be uploaded via the portal as specified.',
  },
  {
    title: 'Judging criteria',
    body: 'Projects are evaluated on innovation, technical implementation, design/UX, completeness, and presentation. Judges will consider feasibility, scalability, and clarity of the solution.',
  },
  {
    title: 'Code ethics',
    body: 'Use only permitted APIs and libraries. Do not use malicious code or attempt to exploit the platform. Follow open-source licenses when using third-party code. Credit all sources appropriately.',
  },
  {
    title: 'Plagiarism policy',
    body: 'Plagiarism or copying others’ work will lead to immediate disqualification. All code and content must be original or properly attributed. We may use tools to check for similarity. Violations will be reported to your institution.',
  },
];

export default function Rules() {
  const [openIndex, setOpenIndex] = useState(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="rules" className="section section-rules" ref={ref}>
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        Rules & Instructions
      </motion.h2>
      <motion.p
        className="section-subtitle"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        Please read and follow these guidelines.
      </motion.p>

      <motion.div
        style={{ maxWidth: '720px', margin: '0 auto' }}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        {rules.map((r, i) => (
          <motion.div
            key={r.title}
            className={`accordion-item ${openIndex === i ? 'open' : ''}`}
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.05 * i }}
          >
            <button
              type="button"
              className="accordion-header"
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              aria-expanded={openIndex === i}
            >
              {r.title}
              <span className="accordion-icon" aria-hidden>▼</span>
            </button>
            <AnimatePresence>
              <div
                className="accordion-body"
                style={{ maxHeight: openIndex === i ? '300px' : 0 }}
              >
                <div className="accordion-body-inner">{r.body}</div>
              </div>
            </AnimatePresence>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

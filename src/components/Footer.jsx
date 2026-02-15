import { motion } from 'framer-motion';

const socials = [
  { name: 'LinkedIn', href: '#', icon: 'in' },
  { name: 'Twitter', href: '#', icon: '𝕏' },
  { name: 'Instagram', href: '#', icon: '📷' },
  { name: 'Discord', href: '#', icon: '💬' },
];

export default function Footer() {
  return (
    <footer id="footer" className="footer section-footer">
      <div className="footer-inner">
        <motion.div
          className="footer-logo"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          CODE <span>CURRENT</span>
        </motion.div>
        <p className="footer-ieee">IEEE Student Chapter RGIPT</p>
        <div className="footer-social">
          {socials.map((s, i) => (
            <motion.a
              key={s.name}
              href={s.href}
              aria-label={s.name}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.05 * i }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {s.icon}
            </motion.a>
          ))}
        </div>
        <p className="footer-contact">
          Contact: ieee@rgipt.ac.in
        </p>
        <div className="footer-creators">
          <p className="footer-creators-title">Creators</p>
          <div className="footer-creators-list">
            <a href="mailto:25mc3060@rgipt.ac.in">Boyinappaly Bhargav Venkat Dora</a>
            <a href="mailto:25mc3060@rgipt.ac.in">Sreeramadasu Mukunda Rama Chary</a>
          </div>
        </div>
        <div className="footer-map">
          <iframe
            title="RGIPT location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3578.207864895!2d81.7389!3d26.2769!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDE2JzM2LjgiTiA4McKwNDInMjAuMCJF!5e0!3m2!1sen!2sin!4v1640000000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <p className="footer-copy">
          © {new Date().getFullYear()} IEEE Student Chapter RGIPT. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

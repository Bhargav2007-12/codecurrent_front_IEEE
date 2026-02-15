import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import axios from 'axios';

// API base URL - FastAPI backend
const API_URL = 'http://127.0.0.1:8000';

const initialForm = {
  name: '',
  college: '',
  email: '',
  phone: '',
  teamName: '',
  teamMembers: '',
  github: '',
  projectDomain: '',
};

export default function Register() {
  // form: holds all input values
  const [form, setForm] = useState(initialForm);
  // submitting: disables button and shows spinner during API call
  const [submitting, setSubmitting] = useState(false);
  // success: switches to success UI after successful registration
  const [success, setSuccess] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  // Update form state when user types in any field
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Called when form is submitted - POST to FastAPI backend
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent page refresh on submit
    setSubmitting(true);

    try {
      // Send only the 4 required fields to backend
      const payload = {
        name: form.name,
        email: form.email,
        college: form.college,
        phone: form.phone,
      };
      const res = await axios.post(`${API_URL}/register`, payload);
      if (res.data?.success) {
        setSuccess(true);
        setForm(initialForm);
        alert('Registration successful! We will get back to you soon.');
      } else {
        alert('Registration failed. Please try again.');
      }
    } catch (err) {
      // FastAPI validation errors return detail as array of objects
      const detail = err.response?.data?.detail;
      let msg = err.message;
      if (Array.isArray(detail)) {
        msg = detail.map((d) => d.msg || JSON.stringify(d)).join('; ');
      } else if (typeof detail === 'string') {
        msg = detail;
      }
      alert(`Error: ${msg}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="register" className="section section-register" ref={ref}>
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        Register
      </motion.h2>
      <motion.p
        className="section-subtitle"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        Fill in your details to apply for Code Current.
      </motion.p>

      {success ? (
        <motion.div
          className="glass-card register-form-wrap"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
        >
          <div className="success-tick">✓</div>
          <p style={{ textAlign: 'center', color: 'var(--text)', marginBottom: '8px' }}>Application submitted!</p>
          <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            We will get back to you soon. Join our Discord/WhatsApp for updates.
          </p>
          <motion.button
            type="button"
            className="btn-primary"
            style={{ marginTop: '24px' }}
            onClick={() => setSuccess(false)}
          >
            Submit another
          </motion.button>
        </motion.div>
      ) : (
        <motion.form
          className="glass-card register-form-wrap"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Your full name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="college">College</label>
              <input
                id="college"
                name="college"
                type="text"
                placeholder="College / University"
                value={form.college}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="+91 XXXXX XXXXX"
                value={form.phone}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="teamName">Team Name</label>
              <input
                id="teamName"
                name="teamName"
                type="text"
                placeholder="Your team name"
                value={form.teamName}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="teamMembers">Team Members</label>
              <input
                id="teamMembers"
                name="teamMembers"
                type="text"
                placeholder="Names of team members (comma separated)"
                value={form.teamMembers}
                onChange={handleChange}
              />
            </div>
            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
              <label htmlFor="github">GitHub Profile</label>
              <input
                id="github"
                name="github"
                type="url"
                placeholder="https://github.com/username"
                value={form.github}
                onChange={handleChange}
              />
            </div>
            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
              <label htmlFor="projectDomain">Project Domain</label>
              <select
                id="projectDomain"
                name="projectDomain"
                value={form.projectDomain}
                onChange={handleChange}
              >
                <option value="">Select domain</option>
                <option value="web">Web / Full Stack</option>
                <option value="mobile">Mobile</option>
                <option value="ai">AI / ML</option>
                <option value="iot">IoT / Hardware</option>
                <option value="blockchain">Blockchain</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginTop: '24px', justifyContent: 'center' }}>
            <motion.button
              type="submit"
              className="btn-primary"
              disabled={submitting}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {submitting ? (
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span className="spinner" /> Submitting...
                </span>
              ) : (
                'Submit Application'
              )}
            </motion.button>
            <motion.a
              href="#"
              className="btn-secondary"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Join Discord / WhatsApp
            </motion.a>
          </div>
        </motion.form>
      )}
    </section>
  );
}

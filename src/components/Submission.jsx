import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function Submission() {
  const [dragover, setDragover] = useState(false);
  const [progress, setProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [uploadDone, setUploadDone] = useState(false);
  const [githubLink, setGithubLink] = useState('');
  const [repoLink, setRepoLink] = useState('');
  const [githubValid, setGithubValid] = useState(null);
  const fileInputRef = useRef(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragover(true);
  };
  const handleDragLeave = () => setDragover(false);
  const handleDrop = (e) => {
    e.preventDefault();
    setDragover(false);
    const files = e.dataTransfer?.files;
    if (files?.length) simulateUpload();
  };
  const handleFileSelect = () => {
    fileInputRef.current?.click();
  };
  const handleFileChange = (e) => {
    if (e.target.files?.length) simulateUpload();
  };

  const simulateUpload = () => {
    setUploading(true);
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setUploading(false);
          setUploadDone(true);
          return 100;
        }
        return p + 10;
      });
    }, 120);
  };

  const validateGithub = (url) => {
    const ok = /^https?:\/\/(www\.)?github\.com\/.+/i.test(url);
    setGithubValid(ok);
  };

  return (
    <section id="submission" className="section section-submission" ref={ref}>
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        Project Submission
      </motion.h2>
      <motion.p
        className="section-subtitle"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        Upload your project files or submit via GitHub.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.2 }}
        style={{ maxWidth: '640px', margin: '0 auto' }}
      >
        <div className="glass-card" style={{ padding: '32px', marginBottom: '24px' }}>
          <h3 style={{ marginBottom: '16px', fontSize: '1.1rem' }}>Via portal</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '16px' }}>
            ZIP file, PPT/PDF, or demo video. Max size as per rules.
          </p>
          <div
            className={`upload-zone ${dragover ? 'dragover' : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={handleFileSelect}
          >
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept=".zip,.pdf,.ppt,.pptx,video/*"
              onChange={handleFileChange}
              style={{ display: 'none' }}
            />
            {uploadDone ? (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200 }}
              >
                <div className="success-tick">✓</div>
                <p>Upload complete</p>
              </motion.div>
            ) : uploading ? (
              <>
                <p>Uploading... {progress}%</p>
                <div className="progress-bar">
                  <motion.div
                    className="progress-fill"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </>
            ) : (
              <p>Drag & drop files here or click to upload</p>
            )}
          </div>
        </div>

        <div className="glass-card" style={{ padding: '32px' }}>
          <h3 style={{ marginBottom: '16px', fontSize: '1.1rem' }}>Via GitHub</h3>
          <div className="form-group" style={{ marginBottom: '16px' }}>
            <label>Repository link</label>
            <input
              type="url"
              placeholder="https://github.com/username/repo"
              value={githubLink}
              onChange={(e) => {
                setGithubLink(e.target.value);
                validateGithub(e.target.value);
              }}
            />
          </div>
          <div className="form-group">
            <label>Live project link (optional)</label>
            <input
              type="url"
              placeholder="https://your-demo.vercel.app"
              value={repoLink}
              onChange={(e) => setRepoLink(e.target.value)}
            />
          </div>
          {githubValid === true && (
            <motion.p
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              style={{ color: 'var(--primary)', fontSize: '0.9rem', marginTop: '8px' }}
            >
              ✓ Valid GitHub URL
            </motion.p>
          )}
          {githubValid === false && githubLink.length > 0 && (
            <motion.p
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              style={{ color: '#f87171', fontSize: '0.9rem', marginTop: '8px' }}
            >
              Please enter a valid GitHub repository URL
            </motion.p>
          )}
        </div>
      </motion.div>
    </section>
  );
}

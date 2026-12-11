import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, X } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div
      className="project-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={onClose}
    >
      <motion.div
        className="project-modal-card"
        initial={{ opacity: 0, scale: 0.94, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 16 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: 12,
            marginBottom: 14,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.72rem',
                letterSpacing: '0.14em',
                color: project.accent || '#00f0ff',
                textTransform: 'uppercase',
                marginBottom: 4,
              }}
            >
              PROJECT PORTAL • {project.category}
            </div>
            <h2 style={{ margin: 0, fontFamily: 'var(--font-heading)', fontSize: '1.5rem' }}>
              {project.title}
            </h2>
          </div>
          <button
            type="button"
            className="icon-close-btn"
            onClick={onClose}
            aria-label="Close project showcase"
          >
            <X size={18} />
          </button>
        </div>

        <p style={{ color: '#cbd5e1', lineHeight: 1.6, marginBottom: 16 }}>
          {project.description}
        </p>

        <div className="holo-card" style={{ marginBottom: 14 }}>
          <h4>Key Highlights</h4>
          <ul className="holo-list">
            {project.highlights.map((h, i) => (
              <li key={i}>{h}</li>
            ))}
          </ul>
        </div>

        <div style={{ marginBottom: 18 }}>
          <div style={{ fontSize: '0.82rem', color: '#94a3b8', marginBottom: 8 }}>
            Technologies Used
          </div>
          <div className="chip-grid">
            {project.technologies.map((tech) => (
              <span key={tech} className="tech-chip">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {(project.githubUrl || project.liveUrl) && (
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
              >
                <Github size={16} /> View GitHub Repository
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                <ExternalLink size={16} /> Launch Live Demo
              </a>
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
}

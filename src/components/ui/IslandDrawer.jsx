import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  Briefcase,
  Check,
  Copy,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  X,
} from 'lucide-react';
import {
  ACHIEVEMENTS_DATA,
  AI_UNIVERSE_DATA,
  DEVELOPER_CITY_DATA,
  ISLANDS,
  PROFILE,
  PROJECTS_DATA,
} from '../../data/portfolioData';
import { downloadPortfolioResume } from '../../utils/resumeDownload';

export default function IslandDrawer({
  islandId,
  onClose,
  onSelectProject,
}) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [messageText, setMessageText] = useState('');
  const [senderName, setSenderName] = useState('');

  const island = ISLANDS.find((i) => i.id === islandId);
  if (!island) return null;

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.contact.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleComposeMail = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${senderName || 'Visitor'}`
    );
    const body = encodeURIComponent(messageText || 'Hello Disha!');
    window.open(`mailto:${PROFILE.contact.email}?subject=${subject}&body=${body}`, '_blank');
  };

  return (
    <motion.aside
      className="island-drawer"
      initial={{ opacity: 0, x: 32 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 32 }}
      transition={{ duration: 0.24 }}
      aria-label={`${island.name} Details`}
    >
      <div className="island-drawer-header">
        <div>
          <div className="island-tag" style={{ color: island.color }}>
            ISLAND 0{island.number} • {island.shortLabel}
          </div>
          <h2 className="island-drawer-title">{island.name}</h2>
          <p className="island-drawer-sub">{island.subtitle}</p>
        </div>
        <button
          type="button"
          className="icon-close-btn"
          onClick={onClose}
          aria-label="Close island panel"
        >
          <X size={18} />
        </button>
      </div>

      <div className="island-drawer-body">
        {islandId === 'about' && (
          <>
            <div className="holo-card">
              <h4>Profile Overview</h4>
              <p>{PROFILE.bioShort}</p>
              {PROFILE.bioExtended.map((para, idx) => (
                <p key={idx} style={{ marginTop: 8 }}>
                  {para}
                </p>
              ))}
            </div>

            {PROFILE.experience?.length > 0 && (
              <div className="holo-card">
                <h4>Work Experience</h4>
                {PROFILE.experience.map((exp, idx) => (
                  <div key={idx}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#00f0ff', fontSize: '0.82rem', fontWeight: 600 }}>
                      <Briefcase size={14} /> {exp.company} • {exp.location}
                    </div>
                    <strong style={{ color: '#f8fafc', fontSize: '0.94rem', display: 'block', marginTop: 4 }}>
                      {exp.role}
                    </strong>
                    <div style={{ fontSize: '0.78rem', color: '#94a3b8', marginTop: 2 }}>
                      {exp.period}
                    </div>
                    <ul className="holo-list">
                      {exp.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            <div className="holo-card">
              <h4>Education</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {PROFILE.education.map((edu, idx) => (
                  <div
                    key={idx}
                    style={{
                      paddingBottom: idx < PROFILE.education.length - 1 ? 10 : 0,
                      borderBottom:
                        idx < PROFILE.education.length - 1
                          ? '1px solid rgba(148,163,184,0.14)'
                          : 'none',
                    }}
                  >
                    <strong style={{ color: '#f8fafc', fontSize: '0.92rem' }}>
                      {edu.degree}
                    </strong>
                    <p style={{ marginTop: 3 }}>
                      {edu.institution} • {edu.period}
                    </p>
                    <p style={{ color: '#38bdf8', marginTop: 2 }}>{edu.score}</p>
                    <ul className="holo-list">
                      {edu.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="holo-card">
              <h4>Interests & Focus Areas</h4>
              <div className="chip-grid">
                {PROFILE.interests.map((item) => (
                  <span key={item} className="tech-chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="holo-card">
              <h4>Career Goals</h4>
              <ul className="holo-list">
                {PROFILE.goals.map((goal, idx) => (
                  <li key={idx}>{goal}</li>
                ))}
              </ul>
            </div>
          </>
        )}

        {islandId === 'ai' && (
          <>
            <div className="holo-card">
              <h4>AI & ML Engineering</h4>
              <p>{AI_UNIVERSE_DATA.summary}</p>
            </div>

            <div className="holo-card">
              <h4>Core AI / ML Stack</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 8 }}>
                {AI_UNIVERSE_DATA.coreFocus.map((item) => (
                  <div
                    key={item.name}
                    style={{
                      padding: '10px 12px',
                      borderRadius: 12,
                      background: 'rgba(168, 85, 247, 0.1)',
                      border: '1px solid rgba(168, 85, 247, 0.28)',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        marginBottom: 4,
                      }}
                    >
                      <strong style={{ fontSize: '0.9rem', color: '#f3e8ff' }}>
                        {item.name}
                      </strong>
                      <span style={{ fontSize: '0.72rem', color: '#c084fc' }}>
                        {item.level}
                      </span>
                    </div>
                    <p style={{ fontSize: '0.8rem' }}>{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="holo-card">
              <h4>AI / ML Systems Built</h4>
              {AI_UNIVERSE_DATA.labModules.map((mod) => (
                <div key={mod.title} style={{ marginTop: 10 }}>
                  <strong style={{ color: '#f8fafc', fontSize: '0.9rem' }}>
                    {mod.title}
                  </strong>
                  <div style={{ fontSize: '0.76rem', color: '#a855f7', margin: '2px 0 4px' }}>
                    {mod.focus}
                  </div>
                  <p>{mod.description}</p>
                  <div className="chip-grid">
                    {mod.stack.map((tech) => (
                      <span key={tech} className="tech-chip">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {islandId === 'devcity' && (
          <>
            <div className="holo-card">
              <h4>Full-Stack & Cybersecurity Stack</h4>
              <p>{DEVELOPER_CITY_DATA.summary}</p>
            </div>

            {DEVELOPER_CITY_DATA.districts.map((district) => (
              <div key={district.id} className="holo-card" style={{ borderColor: `${district.color}44` }}>
                <h4 style={{ color: district.color }}>{district.name}</h4>
                {district.summary && <p style={{ marginBottom: 8 }}>{district.summary}</p>}
                <div className="chip-grid">
                  {district.skills.map((skill) => (
                    <span
                      key={skill}
                      className="tech-chip"
                      style={{
                        borderColor: `${district.color}66`,
                        background: `${district.color}18`,
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </>
        )}

        {islandId === 'projects' && (
          <>
            <div className="holo-card">
              <h4>Interactive Project Portals</h4>
              <p>
                Click any portal in the 3D scene or select a project card below to inspect
                architecture, technologies, and engineering highlights.
              </p>
            </div>

            {PROJECTS_DATA.map((proj) => (
              <div
                key={proj.id}
                className="holo-card"
                style={{ borderColor: `${proj.accent}55` }}
              >
                <div
                  style={{
                    fontSize: '0.72rem',
                    color: proj.accent,
                    fontWeight: 700,
                    marginBottom: 4,
                  }}
                >
                  {proj.category}
                </div>
                <h4 style={{ color: '#f8fafc', marginBottom: 6 }}>{proj.title}</h4>
                <p>{proj.tagline}</p>
                <div className="chip-grid">
                  {proj.technologies.map((tech) => (
                    <span key={tech} className="tech-chip">
                      {tech}
                    </span>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="link-pill"
                    onClick={() => onSelectProject(proj)}
                  >
                    Open Portal Showcase
                  </button>
                  {proj.githubUrl && (
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="link-pill"
                    >
                      <Github size={14} /> GitHub
                    </a>
                  )}
                </div>
              </div>
            ))}
          </>
        )}

        {islandId === 'achievements' && (
          <>
            <div className="holo-card">
              <h4>Internship, Club & Academic Milestones</h4>
              <p>
                Highlights from Disha&apos;s Cybersecurity Internship at Ignitech, APSIT
                Cybersecurity Club leadership, and academic distinctions.
              </p>
            </div>
            {ACHIEVEMENTS_DATA.map((ach) => (
              <div key={ach.id} className="holo-card">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 6,
                  }}
                >
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      fontSize: '0.74rem',
                      color: '#fbbf24',
                      fontWeight: 700,
                    }}
                  >
                    <Award size={14} /> {ach.type}
                  </span>
                  <span style={{ fontSize: '0.74rem', color: '#94a3b8' }}>
                    {ach.date}
                  </span>
                </div>
                <h4 style={{ color: '#f8fafc', marginBottom: 4 }}>{ach.title}</h4>
                <div style={{ fontSize: '0.8rem', color: '#38bdf8', marginBottom: 6 }}>
                  {ach.issuer}
                </div>
                <p>{ach.detail}</p>
              </div>
            ))}
          </>
        )}

        {islandId === 'contact' && (
          <>
            <div className="holo-card">
              <h4>Direct Contact Details</h4>
              <p style={{ marginBottom: 12 }}>
                Status: <strong style={{ color: '#00f0ff' }}>{PROFILE.availability}</strong>
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <a
                    href={`mailto:${PROFILE.contact.email}`}
                    className="link-pill"
                    style={{ flex: 1 }}
                  >
                    <Mail size={14} /> {PROFILE.contact.email}
                  </a>
                  <button type="button" className="link-pill" onClick={handleCopyEmail}>
                    {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
                    {copiedEmail ? 'Copied' : 'Copy'}
                  </button>
                </div>

                {PROFILE.contact.phone && (
                  <a href={`tel:${PROFILE.contact.phone.replace(/\s+/g, '')}`} className="link-pill">
                    <Phone size={14} /> {PROFILE.contact.phone}
                  </a>
                )}

                <div className="link-pill" style={{ cursor: 'default' }}>
                  <MapPin size={14} /> {PROFILE.location}
                </div>

                {PROFILE.contact.linkedin && (
                  <a
                    href={PROFILE.contact.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="link-pill"
                  >
                    <Linkedin size={14} /> LinkedIn Profile <ExternalLink size={12} />
                  </a>
                )}

                {PROFILE.contact.github && (
                  <a
                    href={PROFILE.contact.github}
                    target="_blank"
                    rel="noreferrer"
                    className="link-pill"
                  >
                    <Github size={14} /> GitHub Repositories <ExternalLink size={12} />
                  </a>
                )}

                {PROFILE.contact.hackerrank && (
                  <a
                    href={PROFILE.contact.hackerrank}
                    target="_blank"
                    rel="noreferrer"
                    className="link-pill"
                  >
                    HackerRank Profile <ExternalLink size={12} />
                  </a>
                )}

                <button
                  type="button"
                  className="btn-primary"
                  style={{ marginTop: 4 }}
                  onClick={downloadPortfolioResume}
                >
                  <Download size={16} /> Download Resume
                </button>
              </div>
            </div>

            <form className="holo-card" onSubmit={handleComposeMail}>
              <h4>Transmit a Message</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 10 }}>
                <input
                  type="text"
                  className="assistant-input"
                  placeholder="Your Name"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  style={{ borderRadius: 10 }}
                />
                <textarea
                  rows={3}
                  className="assistant-input"
                  placeholder="Write your message (opens your email client)..."
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  style={{ borderRadius: 10, resize: 'vertical' }}
                />
                <button type="submit" className="btn-secondary">
                  <Send size={15} /> Open Email Draft
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </motion.aside>
  );
}

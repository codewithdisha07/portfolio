import React, { useState } from 'react';
import {
  Award,
  Briefcase,
  Check,
  Code2,
  Copy,
  Cpu,
  Download,
  ExternalLink,
  FolderGit2,
  Github,
  Globe,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  User,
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

export default function RecruiterMode({
  webglSupported,
  onEnterUniverse,
  onSelectProject,
}) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="recruiter-page">
      <div className="recruiter-container">
        {/* Top Notice Banner */}
        <div className="recruiter-banner-note">
          <span>
            {webglSupported
              ? 'Recruiter Mode — Fast, structured professional portfolio view.'
              : '2D Fallback Mode Active — WebGL is unavailable on this device, showing the accessible 2D portfolio.'}
          </span>
          {webglSupported && (
            <button type="button" className="link-pill" onClick={onEnterUniverse}>
              <Globe size={14} /> Switch to 3D Universe
            </button>
          )}
        </div>

        {/* Hero / Summary */}
        <section className="recruiter-hero" id="recruiter-about">
          <div>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.78rem',
                letterSpacing: '0.14em',
                color: 'var(--neon-cyan)',
                textTransform: 'uppercase',
              }}
            >
              {PROFILE.roleTitle}
            </div>
            <h1>Hey, I'M</h1>
            <div style={{ fontWeight: 600, color: '#93c5fd', marginBottom: 10 }}>
              Aspiring Software Engineer | Full-Stack Development, AI & Cybersecurity
            </div>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
              {PROFILE.bioShort}
            </p>
            <div className="recruiter-meta">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <MapPin size={15} color="#00f0ff" /> {PROFILE.location}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <User size={15} color="#a855f7" /> {PROFILE.availability}
              </span>
            </div>
          </div>

          <div className="recruiter-quick-actions">
            <button
              type="button"
              className="btn-primary"
              onClick={downloadPortfolioResume}
            >
              <Download size={16} /> Download Resume
            </button>
            <a href={`mailto:${PROFILE.contact.email}`} className="btn-secondary">
              <Mail size={16} /> {PROFILE.contact.email}
            </a>
            {PROFILE.contact.phone && (
              <a
                href={`tel:${PROFILE.contact.phone.replace(/\s+/g, '')}`}
                className="btn-ghost"
              >
                <Phone size={16} /> {PROFILE.contact.phone}
              </a>
            )}
            {(PROFILE.contact.github || PROFILE.contact.linkedin || PROFILE.contact.hackerrank) && (
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {PROFILE.contact.github && (
                  <a
                    href={PROFILE.contact.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-ghost"
                    style={{ flex: 1 }}
                  >
                    <Github size={16} /> GitHub
                  </a>
                )}
                {PROFILE.contact.linkedin && (
                  <a
                    href={PROFILE.contact.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-ghost"
                    style={{ flex: 1 }}
                  >
                    <Linkedin size={16} /> LinkedIn
                  </a>
                )}
                {PROFILE.contact.hackerrank && (
                  <a
                    href={PROFILE.contact.hackerrank}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-ghost"
                    style={{ flex: 1 }}
                  >
                    <Code2 size={16} /> HackerRank
                  </a>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Quick 2D Island Anchor Strip */}
        <section className="recruiter-section" aria-label="Quick Section Navigation">
          <h2 className="recruiter-section-title">
            <Globe size={20} color="#00f0ff" /> Universe Sections (2D Overview)
          </h2>
          <div className="island-2d-nav">
            {ISLANDS.map((island) => {
              const targetMap = {
                about: '#recruiter-about',
                ai: '#recruiter-skills',
                devcity: '#recruiter-skills',
                projects: '#recruiter-projects',
                achievements: '#recruiter-achievements',
                contact: '#recruiter-contact',
              };
              return (
                <a
                  key={island.id}
                  href={targetMap[island.id]}
                  className="island-2d-card"
                >
                  <div
                    style={{
                      fontSize: '0.7rem',
                      fontFamily: 'var(--font-display)',
                      color: island.color,
                      marginBottom: 4,
                    }}
                  >
                    ISLAND 0{island.number}
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>{island.name}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    {island.subtitle}
                  </div>
                </a>
              );
            })}
          </div>
        </section>

        {/* Work Experience */}
        {PROFILE.experience?.length > 0 && (
          <section className="recruiter-section" id="recruiter-experience">
            <h2 className="recruiter-section-title">
              <Briefcase size={20} color="#00f0ff" /> Work Experience
            </h2>
            {PROFILE.experience.map((exp, idx) => (
              <div key={idx} className="recruiter-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                  <h3>
                    {exp.role} — {exp.company} ({exp.location})
                  </h3>
                  <span style={{ fontSize: '0.84rem', color: 'var(--neon-cyan)' }}>
                    {exp.period}
                  </span>
                </div>
                <ul className="holo-list">
                  {exp.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        )}

        {/* Technical & AI/ML Skills */}
        <section className="recruiter-section" id="recruiter-skills">
          <h2 className="recruiter-section-title">
            <Cpu size={20} color="#a855f7" /> Technical & AI/ML Skills
          </h2>
          <div className="recruiter-grid-2">
            <div className="recruiter-card" style={{ borderColor: 'rgba(168, 85, 247, 0.35)' }}>
              <h3 style={{ color: '#c084fc' }}>AI / ML Engineering</h3>
              <p>{AI_UNIVERSE_DATA.summary}</p>
              <div className="chip-grid">
                {AI_UNIVERSE_DATA.coreFocus.map((item) => (
                  <span key={item.name} className="tech-chip">
                    {item.name}
                  </span>
                ))}
              </div>
            </div>

            {DEVELOPER_CITY_DATA.districts.map((district) => (
              <div
                key={district.id}
                className="recruiter-card"
                style={{ borderColor: `${district.color}44` }}
              >
                <h3 style={{ color: district.color }}>{district.name}</h3>
                {district.summary && <p>{district.summary}</p>}
                <div className="chip-grid">
                  {district.skills.map((skill) => (
                    <span
                      key={skill}
                      className="tech-chip"
                      style={{
                        borderColor: `${district.color}55`,
                        background: `${district.color}1a`,
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Selected Projects */}
        <section className="recruiter-section" id="recruiter-projects">
          <h2 className="recruiter-section-title">
            <FolderGit2 size={20} color="#00f0ff" /> Selected Projects
          </h2>
          <div className="recruiter-grid-2">
            {PROJECTS_DATA.map((proj) => (
              <article key={proj.id} className="recruiter-card">
                <div
                  style={{
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    color: proj.accent,
                    textTransform: 'uppercase',
                  }}
                >
                  {proj.category}
                </div>
                <h3>{proj.title}</h3>
                <p>{proj.description}</p>
                <div className="chip-grid">
                  {proj.technologies.map((t) => (
                    <span key={t} className="tech-chip">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="recruiter-links">
                  <button
                    type="button"
                    className="link-pill"
                    onClick={() => onSelectProject(proj)}
                  >
                    <Code2 size={14} /> Details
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
                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="link-pill"
                    >
                      <ExternalLink size={14} /> Live Demo
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Education & Milestones */}
        <div className="recruiter-grid-2">
          <section className="recruiter-section" id="recruiter-education">
            <h2 className="recruiter-section-title">
              <GraduationCap size={20} color="#3b82f6" /> Education
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {PROFILE.education.map((edu, idx) => (
                <div key={idx} className="recruiter-card">
                  <h3>{edu.degree}</h3>
                  <div style={{ fontSize: '0.88rem', color: '#93c5fd' }}>
                    {edu.institution} • {edu.period}
                  </div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--neon-cyan)' }}>
                    {edu.score}
                  </div>
                  <ul className="holo-list">
                    {edu.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="recruiter-section" id="recruiter-achievements">
            <h2 className="recruiter-section-title">
              <Award size={20} color="#fbbf24" /> Experience, Club & Milestones
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {ACHIEVEMENTS_DATA.map((ach) => (
                <div key={ach.id} className="recruiter-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                    <span style={{ fontSize: '0.75rem', color: '#fbbf24', fontWeight: 700 }}>
                      {ach.type}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      {ach.date}
                    </span>
                  </div>
                  <h3>{ach.title}</h3>
                  <div style={{ fontSize: '0.82rem', color: '#38bdf8' }}>{ach.issuer}</div>
                  <p>{ach.detail}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Contact Footer */}
        <section className="recruiter-section" id="recruiter-contact">
          <h2 className="recruiter-section-title">
            <Mail size={20} color="#ec4899" /> Contact Details
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
            <a href={`mailto:${PROFILE.contact.email}`} className="btn-primary">
              <Mail size={16} /> Email: {PROFILE.contact.email}
            </a>
            {PROFILE.contact.phone && (
              <a
                href={`tel:${PROFILE.contact.phone.replace(/\s+/g, '')}`}
                className="btn-ghost"
              >
                <Phone size={16} /> {PROFILE.contact.phone}
              </a>
            )}
            <button type="button" className="btn-ghost" onClick={handleCopyEmail}>
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? 'Email Copied!' : 'Copy Email'}
            </button>
            {PROFILE.contact.linkedin && (
              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
              >
                <Linkedin size={16} /> LinkedIn
              </a>
            )}
            {PROFILE.contact.github && (
              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
              >
                <Github size={16} /> GitHub
              </a>
            )}
            {PROFILE.contact.hackerrank && (
              <a
                href={PROFILE.contact.hackerrank}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
              >
                <Code2 size={16} /> HackerRank
              </a>
            )}
            <button
              type="button"
              className="btn-secondary"
              onClick={downloadPortfolioResume}
            >
              <Download size={16} /> Download Resume
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}

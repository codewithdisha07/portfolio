import React, { useState } from 'react';
import { Bot, Compass, Send, X } from 'lucide-react';
import {
  ACHIEVEMENTS_DATA,
  AI_UNIVERSE_DATA,
  ASSISTANT_PRESETS,
  DEVELOPER_CITY_DATA,
  ISLANDS,
  PROFILE,
  PROJECTS_DATA,
} from '../../data/portfolioData';

function resolvePredefinedAnswer(query) {
  const q = query.toLowerCase();

  if (
    q.includes('ai') ||
    q.includes('ml') ||
    q.includes('python') ||
    q.includes('internshield') ||
    q.includes('studycanvas') ||
    q.includes('anuman') ||
    q.includes('lightgbm') ||
    q.includes('scikit') ||
    q.includes('gemini')
  ) {
    return {
      text: `AI Universe highlights ${AI_UNIVERSE_DATA.coreFocus
        .map((c) => c.name)
        .join(', ')} — powering InternShield AI, StudyCanvas AI, and Anuman AI. Want to warp to Island 2?`,
      targetIsland: 'ai',
    };
  }
  if (q.includes('project') || q.includes('car rental') || q.includes('github') || q.includes('build')) {
    return {
      text: `Project Galaxy has ${PROJECTS_DATA.length} interactive portals: ${PROJECTS_DATA.map(
        (p) => p.title
      ).join(', ')}.`,
      targetIsland: 'projects',
    };
  }
  if (
    q.includes('skill') ||
    q.includes('stack') ||
    q.includes('react') ||
    q.includes('java') ||
    q.includes('sql') ||
    q.includes('typescript') ||
    q.includes('cyber') ||
    q.includes('city')
  ) {
    return {
      text: DEVELOPER_CITY_DATA.districts
        .map((d) => `${d.name}: ${d.skills.join(', ')}`)
        .join(' • '),
      targetIsland: 'devcity',
    };
  }
  if (
    q.includes('intern') ||
    q.includes('ignitech') ||
    q.includes('club') ||
    q.includes('ctf') ||
    q.includes('achiev') ||
    q.includes('milestone') ||
    q.includes('diploma')
  ) {
    return {
      text: `${ACHIEVEMENTS_DATA.map((a) => `${a.title} (${a.date})`).join(' • ')}.`,
      targetIsland: 'achievements',
    };
  }
  if (q.includes('about') || q.includes('who') || q.includes('disha') || q.includes('edu') || q.includes('apsit') || q.includes('college')) {
    return {
      text: `${PROFILE.name} — ${PROFILE.subtitle}. Currently pursuing ${PROFILE.education[0].degree} at ${PROFILE.education[0].institution} after earning a Diploma in Computer Technology (87.80%).`,
      targetIsland: 'about',
    };
  }
  if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('call') || q.includes('resume') || q.includes('hire')) {
    return {
      text: `Contact Disha at ${PROFILE.contact.email} or ${PROFILE.contact.phone} (${PROFILE.location}), or switch to Recruiter Mode for the full resume view.`,
      targetIsland: 'contact',
    };
  }
  if (q.includes('move') || q.includes('control') || q.includes('explore') || q.includes('help') || q.includes('how')) {
    return {
      text: 'Walk with WASD / Arrow keys (or mobile D-Pad), drag to orbit the camera, press Space to jump, or click any island/dock shortcut below.',
    };
  }

  return {
    text: "I'm AIVA, a scripted interactive portfolio guide (no external AI model is connected). Ask me about Disha's projects (InternShield AI, StudyCanvas AI, Anuman AI, Car Rental), Ignitech internship, skills, education, or contact info!",
  };
}

export default function AIAssistant({
  onWarpToIsland,
  onSwitchRecruiter,
}) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: `Welcome to Disha Chalwadi's AIVERSE! I'm AIVA, your interactive universe guide. Pick a question below, ask about her AI projects, Ignitech internship, or skills, or warp to any island.`,
    },
  ]);

  const handlePreset = (preset) => {
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: preset.question },
      { role: 'bot', text: preset.answer, targetIsland: preset.targetIsland },
    ]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    const reply = resolvePredefinedAnswer(trimmed);
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: trimmed },
      { role: 'bot', text: reply.text, targetIsland: reply.targetIsland },
    ]);
    setInput('');
  };

  if (!open) {
    return (
      <button
        type="button"
        className="assistant-trigger"
        onClick={() => setOpen(true)}
        aria-label="Open AIVA Interactive Guide"
      >
        <Bot size={18} color="#00f0ff" />
        <span>AI Guide</span>
      </button>
    );
  }

  return (
    <section className="assistant-panel" aria-label="Interactive Portfolio Guide">
      <div className="assistant-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <Bot size={18} color="#00f0ff" />
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>AIVA Guide</div>
            <span className="assistant-badge">Interactive Scripted Guide</span>
          </div>
        </div>
        <button
          type="button"
          className="icon-close-btn"
          onClick={() => setOpen(false)}
          aria-label="Minimize assistant"
        >
          <X size={16} />
        </button>
      </div>

      <div className="assistant-messages">
        {messages.map((m, idx) => (
          <div key={idx} className={`msg-bubble ${m.role}`}>
            <div>{m.text}</div>
            {m.targetIsland && (
              <button
                type="button"
                className="preset-chip"
                style={{ marginTop: 8, display: 'inline-flex', alignItems: 'center', gap: 5 }}
                onClick={() => onWarpToIsland(m.targetIsland)}
              >
                <Compass size={12} />
                Warp to {ISLANDS.find((i) => i.id === m.targetIsland)?.name}
              </button>
            )}
          </div>
        ))}

        {/* Quick Island Teleport Shortcuts */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, paddingTop: 4 }}>
          {ISLANDS.map((isl) => (
            <button
              key={isl.id}
              type="button"
              className="preset-chip"
              onClick={() => onWarpToIsland(isl.id)}
            >
              {isl.number}. {isl.name}
            </button>
          ))}
          <button type="button" className="preset-chip" onClick={onSwitchRecruiter}>
            Recruiter View
          </button>
        </div>
      </div>

      <div className="assistant-presets" aria-label="Suggested Questions">
        {ASSISTANT_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            className="preset-chip"
            onClick={() => handlePreset(p)}
          >
            {p.question}
          </button>
        ))}
      </div>

      <form className="assistant-input-row" onSubmit={handleSubmit}>
        <input
          type="text"
          className="assistant-input"
          placeholder="Ask about projects, skills, internship..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit" className="assistant-send" aria-label="Send message">
          <Send size={14} />
        </button>
      </form>
    </section>
  );
}

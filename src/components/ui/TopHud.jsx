import React from 'react';
import {
  Briefcase,
  Compass,
  Download,
  Globe,
  Play,
  Square,
  Sparkles,
} from 'lucide-react';
import { downloadPortfolioResume } from '../../utils/resumeDownload';

export default function TopHud({
  viewMode, // 'intro' | 'cinematic' | 'world' | 'recruiter'
  onToggleRecruiter,
  onGoHome,
  tourActive,
  onToggleTour,
  webglSupported,
}) {
  const isRecruiter = viewMode === 'recruiter';

  return (
    <header className="top-hud" role="banner">
      <button
        type="button"
        className="brand-pill"
        onClick={onGoHome}
        title="Return to AIVERSE Introduction"
      >
        <span className="brand-dot" aria-hidden="true" />
        <span>AIVERSE</span>
      </button>

      <nav className="hud-actions" aria-label="Primary Portfolio Controls">
        {viewMode === 'world' && webglSupported && (
          <button
            type="button"
            className={`hud-btn ${tourActive ? 'active' : ''}`}
            onClick={onToggleTour}
          >
            {tourActive ? <Square size={15} /> : <Play size={15} />}
            <span>{tourActive ? 'Stop Tour' : 'Guided Tour'}</span>
          </button>
        )}

        <button
          type="button"
          className="hud-btn"
          onClick={downloadPortfolioResume}
          title="Download Resume"
        >
          <Download size={15} />
          <span>Resume</span>
        </button>

        <button
          type="button"
          className={`hud-btn recruiter-toggle ${isRecruiter ? 'active' : ''}`}
          onClick={onToggleRecruiter}
        >
          {isRecruiter ? (
            <>
              {webglSupported ? <Globe size={15} /> : <Sparkles size={15} />}
              <span>Explore Universe</span>
            </>
          ) : (
            <>
              <Briefcase size={15} />
              <span>Recruiter Mode</span>
            </>
          )}
        </button>

        {!isRecruiter && viewMode === 'intro' && (
          <button
            type="button"
            className="hud-btn"
            onClick={() => onToggleRecruiter('world')}
            title="Jump straight to 3D Virtual World"
          >
            <Compass size={15} />
            <span>3D World</span>
          </button>
        )}
      </nav>
    </header>
  );
}


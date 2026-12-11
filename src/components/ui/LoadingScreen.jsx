import React from 'react';

export default function LoadingScreen({ label = 'Initializing AIVERSE 3D Engine...' }) {
  return (
    <div className="loader-screen" role="status" aria-live="polite">
      <div className="loader-cube" aria-hidden="true" />
      <div
        style={{
          fontFamily: 'var(--font-display)',
          letterSpacing: '0.16em',
          color: '#00f0ff',
          fontSize: '0.9rem',
        }}
      >
        {label}
      </div>
      <div className="loader-bar-track">
        <div className="loader-bar-fill" />
      </div>
    </div>
  );
}


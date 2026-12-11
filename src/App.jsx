import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronRight,
  Compass,
  Download,
  FastForward,
  Pause,
  Play,
  Rocket,
  SkipForward,
  Sparkles,
} from 'lucide-react';
import { ISLANDS, PROFILE } from './data/portfolioData';
import { usePortfolioPreferences } from './hooks/usePortfolioPreferences';
import { downloadPortfolioResume } from './utils/resumeDownload';
import TopHud from './components/ui/TopHud';
import IslandDrawer from './components/ui/IslandDrawer';
import ProjectModal from './components/ui/ProjectModal';
import AIAssistant from './components/ui/AIAssistant';
import TouchControls from './components/ui/TouchControls';
import LoadingScreen from './components/ui/LoadingScreen';
import SceneErrorBoundary from './components/ui/SceneErrorBoundary';
import RecruiterMode from './components/recruiter/RecruiterMode';

// Lazy-load 3D scenes and heavy views for fast initial bundle load
const IntroScene = lazy(() => import('./components/three/IntroScene'));
const VirtualWorldScene = lazy(() => import('./components/three/VirtualWorldScene'));

function getCinematicCaption(elapsed) {
  if (elapsed < 2.2) {
    return {
      phase: 'Phase 01 • Avatar Spawn',
      text: 'Entering the digital universe...',
    };
  }
  if (elapsed < 4.5) {
    return {
      phase: 'Phase 02 • Grid Transformation',
      text: 'Ground nodes awaken into floating digital blocks.',
    };
  }
  if (elapsed < 7.0) {
    return {
      phase: 'Phase 03 • Skyline Emergence',
      text: 'Futuristic architecture rises across the horizon.',
    };
  }
  if (elapsed < 9.3) {
    return {
      phase: 'Phase 04 • Dimensional Portal',
      text: 'Portal stabilized — warping into the main floating-island world!',
    };
  }
  return {
    phase: 'Phase 05 • Transition',
    text: 'Welcome to AIVERSE.',
  };
}

export default function App() {
  const { webglSupported, reducedMotion, isTouchDevice } = usePortfolioPreferences();

  // 'intro' | 'cinematic' | 'world' | 'recruiter'
  const [viewMode, setViewMode] = useState(() => (webglSupported ? 'intro' : 'recruiter'));
  const [selectedIslandId, setSelectedIslandId] = useState(null);
  const [warpRequest, setWarpRequest] = useState(null);
  const [activeProject, setActiveProject] = useState(null);

  // Cinematic intro timer
  const [cinematicElapsed, setCinematicElapsed] = useState(0);

  // Guided exploration tour state
  const [tourActive, setTourActive] = useState(false);
  const [tourPaused, setTourPaused] = useState(false);
  const [tourIndex, setTourIndex] = useState(0);

  const touchMoveRef = useRef({ x: 0, y: 0, jump: false });

  // Cinematic sequence animation clock
  useEffect(() => {
    if (viewMode !== 'cinematic') return;
    if (reducedMotion) {
      setViewMode('world');
      return;
    }

    let rafId;
    const start = performance.now();
    const tick = (now) => {
      const elapsed = (now - start) / 1000;
      setCinematicElapsed(elapsed);
      if (elapsed < 10.6) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [viewMode, reducedMotion]);

  // Guided Tour timer (auto-advances every 6.5s across the 6 islands)
  useEffect(() => {
    if (viewMode !== 'world' || !tourActive || tourPaused) return;
    const current = ISLANDS[tourIndex];
    if (current) {
      setSelectedIslandId(current.id);
      setWarpRequest({ id: current.id, ts: Date.now() });
    }
    const timer = setInterval(() => {
      setTourIndex((prev) => (prev + 1) % ISLANDS.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [viewMode, tourActive, tourPaused, tourIndex]);

  // Global keyboard shortcuts (1-6 warp to islands, Escape closes panels/exits cinematic)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;

      if (e.key === 'Escape') {
        if (activeProject) {
          setActiveProject(null);
        } else if (selectedIslandId) {
          setSelectedIslandId(null);
        } else if (viewMode === 'cinematic') {
          setViewMode('world');
        } else if (tourActive) {
          setTourActive(false);
        }
      }

      if (viewMode === 'world' && e.key >= '1' && e.key <= '6') {
        const island = ISLANDS[Number(e.key) - 1];
        if (island) {
          setTourActive(false);
          setSelectedIslandId(island.id);
          setWarpRequest({ id: island.id, ts: Date.now() });
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject, selectedIslandId, viewMode, tourActive]);

  const handleEnterUniverse = () => {
    if (!webglSupported) {
      setViewMode('recruiter');
      return;
    }
    if (reducedMotion) {
      setViewMode('world');
      return;
    }
    setCinematicElapsed(0);
    setViewMode('cinematic');
  };

  const handleExplorePortfolio = () => {
    if (!webglSupported) {
      setViewMode('recruiter');
      return;
    }
    setViewMode('world');
    setSelectedIslandId('about');
    setWarpRequest({ id: 'about', ts: Date.now() });
  };

  const handleToggleRecruiter = (forcedTarget) => {
    setTourActive(false);
    if (forcedTarget === 'world' && webglSupported) {
      setViewMode('world');
      return;
    }
    if (viewMode === 'recruiter') {
      setViewMode(webglSupported ? 'world' : 'recruiter');
    } else {
      setViewMode('recruiter');
    }
  };

  const handleWarpToIsland = (islandId, options = {}) => {
    if (!webglSupported) {
      setViewMode('recruiter');
      return;
    }
    if (viewMode !== 'world') {
      setViewMode('world');
    }
    setTourActive(false);
    setSelectedIslandId(islandId === 'nexus' ? null : islandId);
    if (!options.skipWarp) {
      setWarpRequest({ id: islandId, ts: Date.now() });
    }
  };

  const handleToggleTour = () => {
    if (!tourActive) {
      setTourIndex(0);
      setTourPaused(false);
      setTourActive(true);
    } else {
      setTourActive(false);
    }
  };

  const cinematicCaption = getCinematicCaption(cinematicElapsed);

  return (
    <div className={viewMode === 'recruiter' ? '' : 'aiverse-shell'}>
      <TopHud
        viewMode={viewMode}
        onToggleRecruiter={handleToggleRecruiter}
        onGoHome={() => {
          setTourActive(false);
          setSelectedIslandId(null);
          setViewMode(webglSupported ? 'intro' : 'recruiter');
        }}
        tourActive={tourActive}
        onToggleTour={handleToggleTour}
        webglSupported={webglSupported}
      />

      {viewMode === 'recruiter' ? (
        <RecruiterMode
          webglSupported={webglSupported}
          onEnterUniverse={() => setViewMode('world')}
          onSelectProject={setActiveProject}
        />
      ) : (
        <SceneErrorBoundary
          onFallback={() => setViewMode('recruiter')}
          fallback={
            <RecruiterMode
              webglSupported={false}
              onEnterUniverse={() => {}}
              onSelectProject={setActiveProject}
            />
          }
        >
          <div className="canvas-layer">
            <Suspense fallback={<LoadingScreen />}>
              <Canvas
                shadows
                dpr={[1, 1.5]}
                camera={{ position: [1.9, 2.4, 7.2], fov: 50, near: 0.1, far: 180 }}
                gl={{ antialias: true, powerPreference: 'high-performance' }}
              >
                {(viewMode === 'intro' || viewMode === 'cinematic') && (
                  <IntroScene
                    isCinematic={viewMode === 'cinematic'}
                    cinematicElapsed={cinematicElapsed}
                    onCinematicComplete={() => setViewMode('world')}
                    reducedMotion={reducedMotion}
                  />
                )}

                {viewMode === 'world' && (
                  <VirtualWorldScene
                    selectedIslandId={selectedIslandId}
                    warpRequest={warpRequest}
                    onSelectIsland={(id, opts) => handleWarpToIsland(id, opts)}
                    onSelectProject={(proj) => setActiveProject(proj)}
                    touchMoveRef={touchMoveRef}
                    reducedMotion={reducedMotion}
                  />
                )}
              </Canvas>
            </Suspense>
          </div>

          <div className="atmosphere-vignette" aria-hidden="true" />

          {/* INTRODUCTION SCENE HERO OVERLAY */}
          {viewMode === 'intro' && (
            <section className="intro-overlay" aria-label="Introduction">
              <motion.div
                className="intro-card"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55 }}
              >
                <div className="intro-badge">
                  <Sparkles size={13} />
                  <span>AIVERSE • 3D DEVELOPER UNIVERSE</span>
                </div>
                <p className="intro-greeting">{PROFILE.greeting}</p>
                <h1 className="intro-title">{PROFILE.headline}</h1>
                <p className="intro-subtitle">{PROFILE.subtitle}</p>

                <div className="intro-cta-row">
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={handleEnterUniverse}
                  >
                    <Rocket size={17} />
                    <span>Enter Universe</span>
                  </button>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={handleExplorePortfolio}
                  >
                    <Compass size={17} />
                    <span>Explore Portfolio</span>
                  </button>
                  <button
                    type="button"
                    className="btn-ghost"
                    onClick={downloadPortfolioResume}
                  >
                    <Download size={16} />
                    <span>Download Resume</span>
                  </button>
                </div>

                <div className="intro-hint">
                  <span>Interactive 3D Avatar & 6 Floating Islands</span>
                  <span>•</span>
                  <span>Instant Recruiter Mode Available Above</span>
                </div>
              </motion.div>
            </section>
          )}

          {/* CINEMATIC SEQUENCE LETTERBOX & CAPTIONS */}
          {viewMode === 'cinematic' && (
            <>
              <div className="cinematic-bars-top" aria-hidden="true" />
              <div className="cinematic-bars-bottom" aria-hidden="true" />
              <div className="cinematic-hud">
                <div />
                <div className="cinematic-caption-box">
                  <div className="cinematic-phase">{cinematicCaption.phase}</div>
                  <div className="cinematic-text">{cinematicCaption.text}</div>
                </div>
              </div>
              <div className="cinematic-skip-row">
                <button
                  type="button"
                  className="hud-btn"
                  onClick={() => setViewMode('world')}
                >
                  <SkipForward size={15} />
                  <span>Skip Intro</span>
                </button>
              </div>
            </>
          )}

          {/* MAIN VIRTUAL WORLD HUD */}
          {viewMode === 'world' && (
            <>
              {/* Guided Exploration Banner */}
              {tourActive && (
                <div className="tour-banner" role="region" aria-label="Guided Exploration Tour">
                  <div className="tour-banner-text">
                    <div className="tour-banner-label">
                      GUIDED EXPLORATION • STOP {tourIndex + 1} OF {ISLANDS.length}
                    </div>
                    <div>{ISLANDS[tourIndex]?.tourCaption}</div>
                  </div>
                  <div className="tour-controls">
                    <button
                      type="button"
                      className="hud-btn"
                      onClick={() => setTourPaused((p) => !p)}
                      aria-label={tourPaused ? 'Resume tour' : 'Pause tour'}
                    >
                      {tourPaused ? <Play size={14} /> : <Pause size={14} />}
                    </button>
                    <button
                      type="button"
                      className="hud-btn"
                      onClick={() => setTourIndex((prev) => (prev + 1) % ISLANDS.length)}
                      aria-label="Next island"
                    >
                      <FastForward size={14} />
                    </button>
                  </div>
                </div>
              )}

              {/* Holographic Island Inspector Drawer */}
              <AnimatePresence>
                {selectedIslandId && (
                  <IslandDrawer
                    islandId={selectedIslandId}
                    onClose={() => setSelectedIslandId(null)}
                    onSelectProject={(proj) => setActiveProject(proj)}
                  />
                )}
              </AnimatePresence>

              {/* AI Interactive Assistant */}
              <AIAssistant
                onWarpToIsland={(id) => handleWarpToIsland(id)}
                onSwitchRecruiter={() => setViewMode('recruiter')}
              />

              {/* Mobile / Touch Virtual Movement D-Pad */}
              {isTouchDevice && <TouchControls touchMoveRef={touchMoveRef} />}

              {/* Bottom Island Warp Dock & Controls Strip */}
              <div className="world-bottom-dock">
                <nav className="island-dock-bar" aria-label="Island Warp Shortcuts">
                  <button
                    type="button"
                    className={`dock-island-btn ${!selectedIslandId ? 'active' : ''}`}
                    onClick={() => handleWarpToIsland('nexus')}
                  >
                    <span className="dock-dot" />
                    <span>Nexus</span>
                  </button>
                  {ISLANDS.map((isl) => (
                    <button
                      key={isl.id}
                      type="button"
                      className={`dock-island-btn ${
                        selectedIslandId === isl.id ? 'active' : ''
                      }`}
                      style={{ '--island-color': isl.color }}
                      onClick={() => handleWarpToIsland(isl.id)}
                    >
                      <span className="dock-dot" />
                      <span>
                        {isl.number}. {isl.name}
                      </span>
                      <ChevronRight size={13} opacity={0.6} />
                    </button>
                  ))}
                </nav>

                <div className="controls-strip" aria-hidden="true">
                  <span>
                    <span className="kbd">W</span> <span className="kbd">A</span>{' '}
                    <span className="kbd">S</span> <span className="kbd">D</span> / Arrows: Walk
                  </span>
                  <span>
                    <span className="kbd">Space</span> Jump
                  </span>
                  <span>Mouse Drag: Orbit Camera</span>
                  <span>
                    <span className="kbd">1</span>–<span className="kbd">6</span> Quick Warp
                  </span>
                </div>
              </div>
            </>
          )}
        </SceneErrorBoundary>
      )}

      {/* Project Portal Detail Modal (available in both 3D World & Recruiter Mode) */}
      <AnimatePresence>
        {activeProject && (
          <ProjectModal
            project={activeProject}
            onClose={() => setActiveProject(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}


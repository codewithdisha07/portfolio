import React from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp } from 'lucide-react';

/**
 * On-screen touch directional pad for mobile/tablet 3D avatar movement.
 */
export default function TouchControls({ touchMoveRef }) {
  const setMove = (x, y) => {
    if (touchMoveRef.current) {
      touchMoveRef.current.x = x;
      touchMoveRef.current.y = y;
    }
  };

  const triggerJump = () => {
    if (touchMoveRef.current) {
      touchMoveRef.current.jump = true;
    }
  };

  return (
    <div className="touch-controls" aria-label="Touch Movement Controls">
      <div className="touch-row">
        <button
          type="button"
          className="touch-pad-btn"
          aria-label="Move Forward"
          onPointerDown={() => setMove(0, -1)}
          onPointerUp={() => setMove(0, 0)}
          onPointerLeave={() => setMove(0, 0)}
        >
          <ArrowUp size={18} />
        </button>
      </div>
      <div className="touch-row">
        <button
          type="button"
          className="touch-pad-btn"
          aria-label="Move Left"
          onPointerDown={() => setMove(-1, 0)}
          onPointerUp={() => setMove(0, 0)}
          onPointerLeave={() => setMove(0, 0)}
        >
          <ArrowLeft size={18} />
        </button>
        <button
          type="button"
          className="touch-pad-btn"
          aria-label="Jump"
          onPointerDown={triggerJump}
          style={{ fontSize: '0.7rem' }}
        >
          JUMP
        </button>
        <button
          type="button"
          className="touch-pad-btn"
          aria-label="Move Right"
          onPointerDown={() => setMove(1, 0)}
          onPointerUp={() => setMove(0, 0)}
          onPointerLeave={() => setMove(0, 0)}
        >
          <ArrowRight size={18} />
        </button>
      </div>
      <div className="touch-row">
        <button
          type="button"
          className="touch-pad-btn"
          aria-label="Move Backward"
          onPointerDown={() => setMove(0, 1)}
          onPointerUp={() => setMove(0, 0)}
          onPointerLeave={() => setMove(0, 0)}
        >
          <ArrowDown size={18} />
        </button>
      </div>
    </div>
  );
}


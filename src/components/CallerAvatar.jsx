import React, { useState } from 'react';

const CALLER_IMAGE_SRC = `${import.meta.env.BASE_URL}assets/images/scott.png`;

/**
 * Large circular caller photograph displayed consistently across welcome,
 * incoming-call, active-call, and call-ended screens. Falls back cleanly to a
 * monogram silhouette if the PNG has not been placed yet.
 */
export function CallerAvatar({ callState }) {
  const [hasImageError, setHasImageError] = useState(false);

  const isWelcome = callState === 'welcome';
  const isRinging = callState === 'incoming';
  const isActive = callState === 'active';
  const isFinished = callState === 'ended' || callState === 'declined';

  return (
    <div
      className={[
        'avatar-stage',
        isWelcome ? 'avatar-stage--welcome' : '',
        isRinging ? 'avatar-stage--ringing' : '',
        isActive ? 'avatar-stage--active' : '',
        isFinished ? 'avatar-stage--ended' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span className="avatar-pulse avatar-pulse--outer" aria-hidden="true" />
      <span className="avatar-pulse avatar-pulse--inner" aria-hidden="true" />
      <div className="avatar-ring">
        <div className="avatar-circle">
          {!hasImageError ? (
            <img
              src={CALLER_IMAGE_SRC}
              alt="Scott"
              className="avatar-img"
              onError={() => setHasImageError(true)}
            />
          ) : (
            <svg
              className="avatar-svg"
              viewBox="0 0 200 200"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="Scott"
            >
              <defs>
                <radialGradient id="fallbackBg" cx="50%" cy="38%" r="65%">
                  <stop offset="0%" stopColor="#262116" />
                  <stop offset="60%" stopColor="#101216" />
                  <stop offset="100%" stopColor="#060709" />
                </radialGradient>
                <linearGradient id="fallbackSil" x1="100" y1="60" x2="100" y2="195" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#F3D999" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#8C6B32" stopOpacity="0.4" />
                </linearGradient>
              </defs>
              <rect width="200" height="200" fill="url(#fallbackBg)" />
              <circle cx="100" cy="80" r="30" fill="url(#fallbackSil)" />
              <path
                d="M42 196C47 153 70 132 100 132C130 132 153 153 158 196H42Z"
                fill="url(#fallbackSil)"
              />
            </svg>
          )}
        </div>
      </div>
    </div>
  );
}

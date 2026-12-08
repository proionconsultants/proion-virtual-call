import React from 'react';

/**
 * Minimal top bar displaying small, elegant PROION branding.
 * No language selector or third-party branding.
 */
export function TopBar({ isWelcome = false }) {
  return (
    <header className={`top-bar ${isWelcome ? 'top-bar--welcome' : ''}`}>
      <div className="brand-lockup" aria-label="PROION MEP Consultants">
        <span className="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect
              x="1.5"
              y="1.5"
              width="25"
              height="25"
              rx="7"
              stroke="url(#proionRim)"
              strokeWidth="1.5"
            />
            <path
              d="M9.5 20V8.5H14.5C17.1 8.5 18.8 10 18.8 12.4C18.8 14.8 17.1 16.3 14.5 16.3H12.2V20H9.5ZM12.2 14.1H14.3C15.5 14.1 16.2 13.5 16.2 12.4C16.2 11.3 15.5 10.7 14.3 10.7H12.2V14.1Z"
              fill="url(#proionFill)"
            />
            <defs>
              <linearGradient id="proionRim" x1="2" y1="2" x2="26" y2="26" gradientUnits="userSpaceOnUse">
                <stop stopColor="#E6C373" stopOpacity="0.9" />
                <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.22" />
              </linearGradient>
              <linearGradient id="proionFill" x1="9.5" y1="8.5" x2="19" y2="20" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FFFDF7" />
                <stop offset="1" stopColor="#E6C373" />
              </linearGradient>
            </defs>
          </svg>
        </span>
        <div className="brand-text">
          <span className="brand-name">PROION</span>
          <span className="brand-sub">MEP CONSULTANTS</span>
        </div>
      </div>
    </header>
  );
}

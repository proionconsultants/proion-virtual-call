import React from 'react';

const BAR_COUNT = 18;

/**
 * Smooth animated equalizer/waveform displayed while the welcome message plays.
 */
export function Waveform() {
  return (
    <div className="waveform" role="img" aria-label="Audio playing equalizer">
      {Array.from({ length: BAR_COUNT }).map((_, index) => {
        const centerDistance = Math.abs(index - (BAR_COUNT - 1) / 2);
        const baseScale = Math.max(0.35, 1 - centerDistance * 0.065);
        return (
          <span
            key={index}
            className="waveform-bar"
            style={{
              '--bar-delay': `${(index % 6) * 0.11}s`,
              '--bar-duration': `${0.82 + (index % 4) * 0.14}s`,
              '--bar-max': baseScale,
            }}
          />
        );
      })}
    </div>
  );
}

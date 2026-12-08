import React from 'react';
import { Phone, PhoneOff } from 'lucide-react';

/**
 * Call action controls across incoming, active, ended, and declined states.
 */
export function CallControls({ callState, onAccept, onDecline, onEndCall, onCallAgain }) {
  if (callState === 'incoming') {
    return (
      <div className="controls-row" role="group" aria-label="Incoming call actions">
        <div className="action-slot">
          <button
            type="button"
            className="call-btn call-btn--decline"
            onClick={onDecline}
            aria-label="Decline call"
          >
            <PhoneOff className="call-icon" size={28} strokeWidth={2.1} aria-hidden="true" />
          </button>
          <span className="action-label">Decline</span>
        </div>

        <div className="action-slot">
          <button
            type="button"
            className="call-btn call-btn--accept"
            onClick={onAccept}
            aria-label="Accept call"
          >
            <Phone className="call-icon" size={28} strokeWidth={2.1} aria-hidden="true" />
          </button>
          <span className="action-label">Accept</span>
        </div>
      </div>
    );
  }

  if (callState === 'active') {
    return (
      <div className="controls-single">
        <div className="action-slot">
          <button
            type="button"
            className="call-btn call-btn--decline"
            onClick={onEndCall}
            aria-label="End call"
          >
            <PhoneOff className="call-icon" size={26} strokeWidth={2.1} aria-hidden="true" />
          </button>
          <span className="action-label">End Call</span>
        </div>
      </div>
    );
  }

  if (callState === 'ended' || callState === 'declined') {
    return (
      <div className="controls-single">
        <button type="button" className="call-again-btn" onClick={onCallAgain}>
          <Phone size={19} strokeWidth={2.2} aria-hidden="true" />
          <span>Call Again</span>
        </button>
      </div>
    );
  }

  return <div className="controls-placeholder" aria-hidden="true" />;
}

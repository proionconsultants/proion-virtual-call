import React, { useCallback, useEffect, useState } from 'react';
import { DEFAULT_LANGUAGE } from './config/audioConfig';
import { useCallAudio } from './hooks/useCallAudio';
import { CallerAvatar } from './components/CallerAvatar';
import { Waveform } from './components/Waveform';
import { CallControls } from './components/CallControls';

function formatTimer(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function App() {
  const [callState, setCallState] = useState('welcome'); // 'welcome' | 'incoming' | 'active' | 'ended' | 'declined'
  const [language, setLanguage] = useState(DEFAULT_LANGUAGE);

  const {
    elapsedSeconds,
    audioNotice,
    isRingtoneBlocked,
    startRingtone,
    stopRingtone,
    stopAllAudio,
    resetCallAudio,
    playWelcomeMessage,
  } = useCallAudio();

  useEffect(() => {
    return () => {
      stopAllAudio();
    };
  }, [stopAllAudio]);

  const handleBackgroundInteraction = useCallback(() => {
    if (callState === 'incoming' && isRingtoneBlocked) {
      startRingtone();
    }
  }, [callState, isRingtoneBlocked, startRingtone]);

  const handleStartWithLanguage = useCallback(
    (selectedLang) => {
      if (callState !== 'welcome') return;
      setLanguage(selectedLang);
      resetCallAudio();
      setCallState('incoming');
      startRingtone();
    },
    [callState, resetCallAudio, startRingtone]
  );

  const handleAccept = useCallback(() => {
    if (callState !== 'incoming') return;
    stopRingtone();
    setCallState('active');
    playWelcomeMessage(language, {
      onEnded: () => {
        setCallState('ended');
      },
    });
  }, [callState, language, playWelcomeMessage, stopRingtone]);

  const handleDecline = useCallback(() => {
    if (callState !== 'incoming') return;
    resetCallAudio();
    setCallState('declined');
  }, [callState, resetCallAudio]);

  const handleEndCall = useCallback(() => {
    if (callState !== 'active') return;
    stopAllAudio();
    setCallState('ended');
  }, [callState, stopAllAudio]);

  const handleCallAgain = useCallback(() => {
    if (callState !== 'ended' && callState !== 'declined') return;
    resetCallAudio();
    setCallState('incoming');
    startRingtone();
  }, [callState, resetCallAudio, startRingtone]);

  const statusText = {
    incoming: 'INCOMING CALL',
    active: 'CONNECTED',
    ended: 'CALL ENDED',
    declined: 'CALL DECLINED',
  }[callState];

  return (
    <main className="call-screen" onClick={handleBackgroundInteraction}>
      <div className="ambient-backdrop" aria-hidden="true">
        <div className={`ambient-orb ambient-orb--${callState}`} />
      </div>

      <div className="call-shell">
        {callState === 'welcome' ? (
          <>
            <section
              key="welcome"
              className="call-center call-center--welcome"
              aria-live="polite"
            >
              <CallerAvatar callState="welcome" />

              <h1 className="caller-name caller-name--welcome">Scott</h1>

              <p className="welcome-message">
                Welcome to Proion Consultants
              </p>
            </section>

            <footer className="welcome-footer">
              <div
                className="welcome-lang-actions"
                role="group"
                aria-label="Select preferred voice language"
              >
                <button
                  type="button"
                  className="welcome-btn welcome-btn--gold"
                  onClick={() => handleStartWithLanguage('hindi')}
                >
                  Hindi
                </button>
                <button
                  type="button"
                  className="welcome-btn welcome-btn--dark"
                  onClick={() => handleStartWithLanguage('english')}
                >
                  English
                </button>
              </div>
              <p className="sound-hint">Please keep your sound turned on.</p>
            </footer>
          </>
        ) : (
          <>
            <section
              key={callState === 'incoming' ? 'incoming' : 'call-flow'}
              className={`call-center call-center--${callState}`}
              aria-live="polite"
            >
              <div className={`call-status-row call-status-row--${callState}`}>
                {callState === 'active' && (
                  <span className="status-dot" aria-hidden="true" />
                )}
                <p className={`call-status call-status--${callState}`}>
                  {statusText}
                </p>
              </div>

              <CallerAvatar callState={callState} />

              <h1 className="caller-name caller-name--call">Scott</h1>

              {callState === 'active' && (
                <div className="active-panel">
                  <p className="call-timer" aria-label="Call duration">
                    {formatTimer(elapsedSeconds)}
                  </p>
                  <Waveform />
                  {audioNotice && (
                    <p className="audio-notice" role="status">
                      {audioNotice}
                    </p>
                  )}
                </div>
              )}

              {(callState === 'ended' || callState === 'declined') && (
                <div className="farewell-panel">
                  <p className="farewell-message">
                    Thank you for Visiting Proion
                  </p>
                </div>
              )}
            </section>

            <footer className="call-footer">
              <CallControls
                callState={callState}
                onAccept={handleAccept}
                onDecline={handleDecline}
                onEndCall={handleEndCall}
                onCallAgain={handleCallAgain}
              />
            </footer>
          </>
        )}
      </div>
    </main>
  );
}

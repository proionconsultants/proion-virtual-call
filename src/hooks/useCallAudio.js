import { useCallback, useEffect, useRef, useState } from 'react';
import { AUDIO_PATHS } from '../config/audioConfig';

/**
 * Manages incoming MP3 ringtone and single-playback welcome MP3 audio
 * using the HTML Audio API, preventing duplicate instances and ensuring
 * mobile browser (iOS Safari / Android Chrome) user-gesture compatibility.
 */
export function useCallAudio() {
  const welcomeAudioRef = useRef(null);
  const ringtoneAudioRef = useRef(null);
  const timerIntervalRef = useRef(null);
  const sessionIdRef = useRef(0);
  const ringSessionRef = useRef(0);
  const activePlayLockRef = useRef(false);

  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [audioNotice, setAudioNotice] = useState(null);
  const [isRingtoneBlocked, setIsRingtoneBlocked] = useState(false);

  const clearTimer = useCallback(() => {
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
  }, []);

  const resetTimer = useCallback(() => {
    clearTimer();
    setElapsedSeconds(0);
  }, [clearTimer]);

  const stopRingtone = useCallback(() => {
    ringSessionRef.current += 1;
    if (ringtoneAudioRef.current) {
      try {
        ringtoneAudioRef.current.pause();
        ringtoneAudioRef.current.currentTime = 0;
      } catch {
        // Ignore pause errors
      }
    }
    setIsRingtoneBlocked(false);
  }, []);

  const stopWelcomeAudio = useCallback(() => {
    clearTimer();
    activePlayLockRef.current = false;
    if (welcomeAudioRef.current) {
      try {
        welcomeAudioRef.current.pause();
        welcomeAudioRef.current.currentTime = 0;
      } catch {
        // Ignore pause errors
      }
    }
  }, [clearTimer]);

  const stopAllAudio = useCallback(() => {
    sessionIdRef.current += 1;
    stopRingtone();
    stopWelcomeAudio();
  }, [stopRingtone, stopWelcomeAudio]);

  const resetCallAudio = useCallback(() => {
    stopAllAudio();
    resetTimer();
    setAudioNotice(null);
  }, [resetTimer, stopAllAudio]);

  /**
   * Starts the MP3 incoming ringtone using a single reusable Audio instance.
   * Must be invoked inside a user gesture (e.g., language tap or Call Again)
   * so mobile browsers permit playback immediately.
   */
  const startRingtone = useCallback(() => {
    stopRingtone();
    if (!AUDIO_PATHS.ringtone) return;

    const currentRingSession = ringSessionRef.current;

    if (!ringtoneAudioRef.current) {
      ringtoneAudioRef.current = new Audio();
      ringtoneAudioRef.current.loop = true;
      ringtoneAudioRef.current.preload = 'auto';
    }

    const ringAudio = ringtoneAudioRef.current;
    ringAudio.loop = true;
    ringAudio.src = AUDIO_PATHS.ringtone;
    ringAudio.currentTime = 0;

    try {
      const playPromise = ringAudio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise
          .then(() => {
            if (ringSessionRef.current !== currentRingSession) {
              ringAudio.pause();
              ringAudio.currentTime = 0;
              return;
            }
            setIsRingtoneBlocked(false);
          })
          .catch((err) => {
            if (ringSessionRef.current !== currentRingSession) return;
            if (err && err.name === 'NotAllowedError') {
              setIsRingtoneBlocked(true);
            }
          });
      }
    } catch {
      setIsRingtoneBlocked(true);
    }
  }, [stopRingtone]);

  /**
   * Must be called synchronously inside the Accept click handler
   * so iOS Safari and Android Chrome allow audio playback immediately.
   */
  const playWelcomeMessage = useCallback(
    (language, { onEnded }) => {
      if (activePlayLockRef.current) {
        return;
      }

      stopAllAudio();
      activePlayLockRef.current = true;
      const currentSession = sessionIdRef.current;

      setElapsedSeconds(0);
      setAudioNotice(null);

      const audioSrc = AUDIO_PATHS[language] || AUDIO_PATHS.hindi;

      if (!welcomeAudioRef.current) {
        welcomeAudioRef.current = new Audio();
        welcomeAudioRef.current.preload = 'auto';
      }

      const audio = welcomeAudioRef.current;
      audio.loop = false;
      audio.src = audioSrc;
      audio.currentTime = 0;

      // Start call timer at 00:00 and advance in MM:SS while audio plays
      const startTime = Date.now();
      timerIntervalRef.current = setInterval(() => {
        if (sessionIdRef.current !== currentSession) return;
        if (!audio.paused && Number.isFinite(audio.currentTime) && audio.currentTime > 0) {
          setElapsedSeconds(Math.floor(audio.currentTime));
        } else {
          setElapsedSeconds(Math.floor((Date.now() - startTime) / 1000));
        }
      }, 250);

      audio.onended = () => {
        if (sessionIdRef.current !== currentSession) return;
        clearTimer();
        activePlayLockRef.current = false;
        onEnded?.();
      };

      audio.onerror = () => {
        if (sessionIdRef.current !== currentSession) return;
        clearTimer();
        activePlayLockRef.current = false;
        setAudioNotice('Unable to load welcome audio file.');
      };

      try {
        const playPromise = audio.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch((err) => {
            if (sessionIdRef.current !== currentSession) return;
            clearTimer();
            activePlayLockRef.current = false;
            if (err && err.name === 'NotAllowedError') {
              setAudioNotice('Audio playback was blocked by your browser.');
            } else {
              setAudioNotice('Unable to play welcome audio file.');
            }
          });
        }
      } catch {
        clearTimer();
        activePlayLockRef.current = false;
        setAudioNotice('Unable to initialize audio playback on this device.');
      }
    },
    [clearTimer, stopAllAudio]
  );

  useEffect(() => {
    return () => {
      stopAllAudio();
    };
  }, [stopAllAudio]);

  return {
    elapsedSeconds,
    audioNotice,
    isRingtoneBlocked,
    startRingtone,
    stopRingtone,
    stopAllAudio,
    resetCallAudio,
    playWelcomeMessage,
  };
}

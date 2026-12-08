const BASE_URL = import.meta.env.BASE_URL;

/**
 * Audio asset paths for the PROION virtual incoming-call experience.
 * Uses Vite's BASE_URL so all MP3 files resolve correctly under `/proion-virtual-call/`
 * on GitHub Pages as well as locally.
 */
export const AUDIO_PATHS = {
  hindi: `${BASE_URL}assets/audio/welcome_hindi.mp3`,
  english: `${BASE_URL}assets/audio/welcome_english.mp3`,
  ringtone: `${BASE_URL}assets/audio/incoming_ringtone.mp3`,
};

export const DEFAULT_LANGUAGE = 'hindi';

export const LANGUAGES = [
  { id: 'hindi', label: 'Hindi' },
  { id: 'english', label: 'English' },
];

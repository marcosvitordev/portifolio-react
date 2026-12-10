export const MUSIC_TITLE = 'Happy Nation';
export const MUSIC_ARTIST = 'Ace of Base';
export const MUSIC_EVENT = 'portfolio:music';

export const DEFAULT_MUSIC_AUDIO_URL = '/music/happy-nation.mp3';

export type MusicSource =
  | { kind: 'audio'; url: string }
  | { kind: 'spotify'; trackId: string }
  | { kind: 'link'; url: string };

export type MusicAction = 'toggle' | 'play' | 'pause' | 'open';

interface MusicEnv {
  VITE_MUSIC_AUDIO_URL?: string;
}

const isSafeAudioUrl = (value: string) => value.startsWith('/') || /^https:\/\//i.test(value);

/**
 * Usa um áudio alternativo configurado ou a faixa local licenciada do portfólio.
 */
export function resolveMusicSource(env: MusicEnv = import.meta.env): MusicSource {
  const audio = env.VITE_MUSIC_AUDIO_URL?.trim();
  if (audio && isSafeAudioUrl(audio)) return { kind: 'audio', url: audio };

  return { kind: 'audio', url: DEFAULT_MUSIC_AUDIO_URL };
}

export const musicSource = resolveMusicSource();

export const DEFAULT_VOLUME = 0.25;

export const clampVolume = (value: number) =>
  Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : DEFAULT_VOLUME;

export function dispatchMusicAction(action: MusicAction) {
  window.dispatchEvent(new CustomEvent<MusicAction>(MUSIC_EVENT, { detail: action }));
}

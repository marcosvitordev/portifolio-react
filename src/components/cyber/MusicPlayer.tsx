import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Music2,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  clampVolume,
  DEFAULT_VOLUME,
  MUSIC_ARTIST,
  MUSIC_EVENT,
  MUSIC_TITLE,
  musicSource,
  type MusicAction,
  type MusicSource,
} from '@/config/music';
import { STORAGE_KEYS } from '@/constants/site';

type PlayerStatus = 'idle' | 'playing' | 'paused' | 'blocked' | 'error';

const STATUS_LABEL: Record<PlayerStatus, string> = {
  idle: 'Silencioso',
  playing: 'Tocando',
  paused: 'Pausado',
  blocked: 'Clique para iniciar',
  error: 'Áudio indisponível',
};

function readVolume() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.musicVolume);
    return saved === null ? DEFAULT_VOLUME : clampVolume(Number(saved));
  } catch {
    return DEFAULT_VOLUME;
  }
}

function saveVolume(volume: number) {
  try {
    localStorage.setItem(STORAGE_KEYS.musicVolume, String(volume));
  } catch {
    /* sem armazenamento: o volume vale só para esta visita */
  }
}

interface MusicPlayerProps {
  source?: MusicSource;
}

/**
 * Tenta iniciar fontes de áudio e Spotify automaticamente; o navegador pode exigir
 * uma interação explícita. Os controles se adaptam à fonte configurada.
 */
export function MusicPlayer({ source = musicSource }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [status, setStatus] = useState<PlayerStatus>('idle');
  const [volume, setVolume] = useState(readVolume);
  const [muted, setMuted] = useState(false);
  const [embedOpen, setEmbedOpen] = useState(source.kind === 'spotify');
  const [collapsed, setCollapsed] = useState(true);

  const play = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return 'error';
    try {
      await audio.play();
      setStatus('playing');
      return 'playing';
    } catch (error) {
      const blocked = error instanceof Error && error.name === 'NotAllowedError';
      setStatus(blocked ? 'blocked' : 'error');
      return blocked ? 'blocked' : 'error';
    }
  }, []);

  const pause = useCallback(() => {
    audioRef.current?.pause();
    setStatus((current) => (current === 'playing' ? 'paused' : current));
  }, []);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) void play();
    else pause();
  }, [pause, play]);

  useEffect(() => {
    const handleAction = (event: Event) => {
      const action = (event as CustomEvent<MusicAction>).detail;
      if (source.kind === 'audio') {
        if (action === 'toggle') toggle();
        if (action === 'play') void play();
        if (action === 'pause') pause();
      } else if (source.kind === 'spotify' && (action === 'open' || action === 'toggle')) {
        setEmbedOpen((open) => !open);
      }
    };
    window.addEventListener(MUSIC_EVENT, handleAction);
    return () => window.removeEventListener(MUSIC_EVENT, handleAction);
  }, [pause, play, source.kind, toggle]);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = volume;
      audio.muted = muted;
    }
  }, [muted, volume, source.kind]);

  useEffect(() => {
    if (source.kind !== 'audio') return undefined;
    const autoplayTimer = window.setTimeout(() => void play(), 0);
    const removeInteractionListeners = () => {
      window.removeEventListener('pointerdown', startOnInteraction, true);
      window.removeEventListener('keydown', startOnInteraction, true);
    };
    const startOnInteraction = () => {
      const audio = audioRef.current;
      if (!audio) return;
      if (!audio.paused) {
        removeInteractionListeners();
        return;
      }
      void play().then((started) => {
        if (started !== 'blocked') removeInteractionListeners();
      });
    };
    window.addEventListener('pointerdown', startOnInteraction, true);
    window.addEventListener('keydown', startOnInteraction, true);
    return () => {
      window.clearTimeout(autoplayTimer);
      removeInteractionListeners();
    };
  }, [play, source.kind]);

  useEffect(() => {
    const audio = audioRef.current;
    return () => audio?.pause();
  }, []);

  const handleVolume = (value: number) => {
    const next = clampVolume(value);
    setVolume(next);
    setMuted(next === 0);
    saveVolume(next);
  };

  const trackLabel = `${MUSIC_TITLE} — ${MUSIC_ARTIST}`;

  return (
    <aside
      className={`music-player cyber-only${collapsed ? ' is-collapsed' : ''}`}
      aria-label="Player de música ambiente"
    >
      <button
        type="button"
        className="music-player-toggle"
        aria-expanded={!collapsed}
        aria-controls="music-player-content"
        aria-label={collapsed ? 'Abrir player de música' : 'Recolher player de música'}
        onClick={() => setCollapsed((current) => !current)}
      >
        {collapsed ? <ChevronLeft aria-hidden="true" /> : <ChevronRight aria-hidden="true" />}
      </button>

      <div className="music-player-content" id="music-player-content" aria-hidden={collapsed}>
        <span className={`music-eq${status === 'playing' ? ' is-playing' : ''}`} aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
        <div className="music-info">
          <Music2 aria-hidden="true" size={14} />
          <span className="music-track">{trackLabel}</span>
          <span className="music-status" role="status">
            {source.kind === 'audio'
              ? STATUS_LABEL[status]
              : source.kind === 'spotify'
                ? 'Spotify'
                : 'Clique para ouvir'}
          </span>
        </div>

        {source.kind === 'audio' ? (
          <>
            <audio
              ref={audioRef}
              src={source.url}
              autoPlay
              loop
              preload="auto"
              onEnded={() => setStatus('paused')}
              onError={() => setStatus('error')}
            />
            <div className="music-controls">
              <button
                type="button"
                className="music-button"
                onClick={toggle}
                aria-label={status === 'playing' ? 'Pausar música' : 'Reproduzir música'}
              >
                {status === 'playing' ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
              </button>
              <button
                type="button"
                className="music-button"
                onClick={() => setMuted((current) => !current)}
                aria-pressed={muted}
                aria-label={muted ? 'Ativar som' : 'Silenciar'}
              >
                {muted || volume === 0 ? (
                  <VolumeX aria-hidden="true" />
                ) : (
                  <Volume2 aria-hidden="true" />
                )}
              </button>
              <input
                type="range"
                className="music-volume"
                min={0}
                max={100}
                step={5}
                value={Math.round((muted ? 0 : volume) * 100)}
                onChange={(event) => handleVolume(Number(event.target.value) / 100)}
                aria-label="Volume da música"
              />
            </div>
          </>
        ) : null}

        {source.kind === 'spotify' ? (
          <>
            <button
              type="button"
              className="music-button music-button--text"
              onClick={() => setEmbedOpen((open) => !open)}
              aria-expanded={embedOpen}
            >
              {embedOpen ? 'Fechar player' : 'Abrir player do Spotify'}
            </button>
            {embedOpen ? (
              <iframe
                className="music-embed"
                title={`Spotify: ${trackLabel}`}
                src={`https://open.spotify.com/embed/track/${source.trackId}?autoplay=1`}
                height="80"
                loading="eager"
                allow="autoplay; encrypted-media"
              />
            ) : null}
          </>
        ) : null}

        {source.kind === 'link' ? (
          <a
            className="music-button music-button--text"
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Ouvir no Spotify <ExternalLink aria-hidden="true" size={13} />
          </a>
        ) : null}
      </div>
    </aside>
  );
}

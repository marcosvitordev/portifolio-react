import { useCallback, useEffect, useState } from 'react';
import { dispatchMusicAction, musicSource } from '@/config/music';
import { STORAGE_KEYS } from '@/constants/site';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useTheme } from '@/hooks/useTheme';

const BOOT_LINES = [
  'INITIALIZING PERSONAL SYSTEM...',
  'LOADING PORTFOLIO MODULES...',
  'SYSTEM READY',
];
const AUTO_DISMISS_MS = 1900;

function wasSeen() {
  try {
    return sessionStorage.getItem(STORAGE_KEYS.bootSeen) === '1';
  } catch {
    return false;
  }
}

function markSeen() {
  try {
    sessionStorage.setItem(STORAGE_KEYS.bootSeen, '1');
  } catch {
    /* sem sessionStorage: a abertura pode reaparecer, sem prejuízo */
  }
}

/**
 * Abertura opcional (uma vez por sessão). É um painel pulável que não bloqueia
 * o conteúdo nem o scroll, não coleta dados e respeita prefers-reduced-motion.
 */
export function BootOverlay() {
  const { theme } = useTheme();
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(() => !wasSeen());
  const canChooseSound = musicSource.kind === 'audio';
  const active = visible && theme === 'cyber' && !reduced;

  const dismiss = useCallback(() => setVisible(false), []);

  useEffect(() => {
    if (!active) return undefined;
    markSeen();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') dismiss();
    };
    window.addEventListener('keydown', onKey);
    const timer = canChooseSound ? undefined : window.setTimeout(dismiss, AUTO_DISMISS_MS);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.clearTimeout(timer);
    };
  }, [active, canChooseSound, dismiss]);

  if (!active) return null;

  return (
    <div className="boot-overlay" role="status" aria-label="Inicialização do portfólio">
      <ol className="boot-lines">
        {BOOT_LINES.map((text, index) => (
          <li key={text} style={{ animationDelay: `${index * 0.5}s` }}>
            {text}
          </li>
        ))}
      </ol>
      <div className="boot-actions">
        {canChooseSound ? (
          <>
            <button
              type="button"
              className="button button--small button--primary"
              onClick={() => {
                dispatchMusicAction('play');
                dismiss();
              }}
            >
              Entrar com som
            </button>
            <button
              type="button"
              className="button button--small button--secondary"
              onClick={dismiss}
            >
              Entrar sem som
            </button>
          </>
        ) : (
          <button
            type="button"
            className="button button--small button--secondary"
            onClick={dismiss}
          >
            Pular
          </button>
        )}
      </div>
    </div>
  );
}

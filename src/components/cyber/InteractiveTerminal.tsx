import { X } from 'lucide-react';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { dispatchMusicAction } from '@/config/music';
import { runCommand, type TerminalActions, type TerminalLine } from './terminalCommands';

interface InteractiveTerminalProps {
  onClose: () => void;
  actions?: TerminalActions;
}

interface HistoryEntry {
  command: string;
  lines: TerminalLine[];
}

const defaultActions: TerminalActions = {
  navigate: (sectionId) => {
    window.location.hash = `#${sectionId}`;
  },
  toggleMusic: () => dispatchMusicAction('toggle'),
};

const WELCOME: TerminalLine[] = [
  {
    text: 'Terminal do portfólio — simulação local, sem acesso a dados do dispositivo.',
    tone: 'muted',
  },
  { text: 'Digite help para ver os comandos. Escape fecha o terminal.', tone: 'muted' },
];

/** Terminal opcional e isolado. Executa apenas uma lista explícita de comandos (ver terminalCommands). */
export function InteractiveTerminal({
  onClose,
  actions = defaultActions,
}: InteractiveTerminalProps) {
  const [entries, setEntries] = useState<HistoryEntry[]>([]);
  const [value, setValue] = useState('');
  const [recall, setRecall] = useState<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const opener = useRef<Element | null>(
    typeof document === 'undefined' ? null : document.activeElement,
  );

  useEffect(() => {
    inputRef.current?.focus();
    const previous = opener.current;
    return () => {
      if (previous instanceof HTMLElement) previous.focus();
    };
  }, []);

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [entries]);

  const submit = () => {
    const command = value.trim();
    setValue('');
    setRecall(null);
    if (!command) return;
    const result = runCommand(command, actions);
    setEntries((current) => (result.clear ? [] : [...current, { command, lines: result.lines }]));
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.stopPropagation();
      onClose();
      return;
    }
    if (event.target !== inputRef.current) return;
    if (event.key === 'Enter') {
      event.preventDefault();
      submit();
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      event.preventDefault();
      const past = entries.map((entry) => entry.command);
      if (!past.length) return;
      const next =
        event.key === 'ArrowUp'
          ? Math.max(0, (recall ?? past.length) - 1)
          : recall === null
            ? null
            : recall + 1 >= past.length
              ? null
              : recall + 1;
      setRecall(next);
      setValue(next === null ? '' : (past[next] ?? ''));
    }
  };

  return (
    <div
      className="interactive-terminal"
      role="dialog"
      aria-label="Terminal interativo"
      aria-modal="false"
      onKeyDown={handleKeyDown}
    >
      <div className="interactive-terminal__bar">
        <span className="interactive-terminal__title">marcos@dev:~</span>
        <button
          type="button"
          className="interactive-terminal__close"
          onClick={onClose}
          aria-label="Fechar terminal"
        >
          <X aria-hidden="true" />
        </button>
      </div>

      <div className="interactive-terminal__log" ref={logRef} role="log" aria-live="polite">
        {WELCOME.map((item) => (
          <p key={item.text} className="tone-muted">
            {item.text}
          </p>
        ))}
        {entries.map((entry, index) => (
          <div key={`${entry.command}-${index}`}>
            <p className="terminal-command">
              <span aria-hidden="true">$ </span>
              {entry.command}
            </p>
            {entry.lines.map((output, lineIndex) => (
              <p key={`${output.text}-${lineIndex}`} className={`tone-${output.tone ?? 'default'}`}>
                {output.href ? (
                  <a href={output.href} target="_blank" rel="noopener noreferrer">
                    {output.text}
                  </a>
                ) : (
                  output.text
                )}
              </p>
            ))}
          </div>
        ))}
      </div>

      <label className="interactive-terminal__input">
        <span aria-hidden="true">$</span>
        <input
          ref={inputRef}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          aria-label="Comando do terminal"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          maxLength={60}
        />
      </label>
    </div>
  );
}

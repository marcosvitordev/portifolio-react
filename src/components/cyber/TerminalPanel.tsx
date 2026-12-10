import { SITE } from '@/constants/site';

interface TerminalPanelProps {
  role: string;
}

/** Painel decorativo estático `whoami`, apenas com dados reais do portfólio. */
export function TerminalPanel({ role }: TerminalPanelProps) {
  return (
    <div className="terminal-panel" role="group" aria-label="Resumo no estilo terminal">
      <div className="terminal-panel__bar" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <p className="terminal-panel__prompt">
        <span className="prompt-user">marcos@dev</span>
        <span className="prompt-sep">:~$</span> whoami
      </p>
      <dl className="terminal-panel__list">
        <div>
          <dt>nome</dt>
          <dd>Marcos Vitor</dd>
        </div>
        <div>
          <dt>cargo</dt>
          <dd>{role}</dd>
        </div>
        <div>
          <dt>local</dt>
          <dd>{SITE.location}</dd>
        </div>
        <div>
          <dt>status</dt>
          <dd>
            <span className="status-dot" aria-hidden="true" /> portfólio online
          </dd>
        </div>
      </dl>
      <svg
        className="terminal-panel__map"
        viewBox="0 0 120 40"
        aria-hidden="true"
        focusable="false"
      >
        {Array.from({ length: 6 }, (_, row) =>
          Array.from({ length: 24 }, (_, column) =>
            (row * 7 + column * 3) % 5 < 3 && column > 2 && column < 22 ? (
              <circle key={`${row}-${column}`} cx={column * 5 + 3} cy={row * 6 + 4} r="1.1" />
            ) : null,
          ),
        )}
      </svg>
    </div>
  );
}

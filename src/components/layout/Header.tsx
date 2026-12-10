import { Menu, SquareTerminal, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { navigationItems } from '@/data/navigation';
import { useScrollSpy } from '@/hooks/useScrollSpy';

interface HeaderProps {
  terminalOpen?: boolean;
  onToggleTerminal?: () => void;
}

export function Header({ terminalOpen = false, onToggleTerminal }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useScrollSpy(navigationItems.map((item) => item.sectionId));

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  return (
    <header className="site-header">
      <nav className="header-inner container" aria-label="Navegação principal">
        <a className="brand" href="#home" aria-label="Marcos Vitor — início">
          <span className="brand-prompt" aria-hidden="true">
            &gt;{' '}
          </span>
          Marcos Vitor.exe
        </a>

        <div className={`nav-panel${menuOpen ? ' is-open' : ''}`} id="main-navigation">
          <ul className="nav-list">
            {navigationItems.map((item) => {
              const isActive = activeSection === item.sectionId;
              return (
                <li key={item.sectionId}>
                  <a
                    className={isActive ? 'is-active' : undefined}
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        {menuOpen ? (
          <button
            type="button"
            className="nav-backdrop"
            onClick={() => setMenuOpen(false)}
            aria-label="Fechar menu"
          />
        ) : null}

        <div className="header-actions">
          <span className="header-status cyber-only" aria-hidden="true">
            <i /> online
          </span>
          {onToggleTerminal ? (
            <button
              type="button"
              className="icon-button terminal-toggle cyber-only"
              onClick={onToggleTerminal}
              aria-label={terminalOpen ? 'Fechar terminal interativo' : 'Abrir terminal interativo'}
              aria-expanded={terminalOpen}
              title="Terminal interativo"
            >
              <SquareTerminal aria-hidden="true" />
            </button>
          ) : null}
          <button
            type="button"
            className="icon-button menu-toggle"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </nav>
    </header>
  );
}

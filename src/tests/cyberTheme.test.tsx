import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BootOverlay } from '@/components/cyber/BootOverlay';
import { Header } from '@/components/layout/Header';
import { DEFAULT_THEME, getCurrentTheme, useTheme } from '@/hooks/useTheme';

describe('tema cyber', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    delete document.documentElement.dataset.theme;
  });

  it('mantém o tema cyber como único tema disponível', () => {
    expect(DEFAULT_THEME).toBe('cyber');
    expect(getCurrentTheme()).toBe('cyber');
    expect(useTheme().theme).toBe('cyber');
    render(<Header />);
    expect(screen.queryByRole('button', { name: /tema/i })).not.toBeInTheDocument();
  });

  it('o terminal só aparece no header quando o app fornece o controle', async () => {
    const user = userEvent.setup();
    const toggle = vi.fn();
    render(<Header onToggleTerminal={toggle} />);
    await user.click(screen.getByRole('button', { name: /abrir terminal interativo/i }));
    expect(toggle).toHaveBeenCalledOnce();
  });
});

describe('BootOverlay', () => {
  beforeEach(() => {
    sessionStorage.clear();
    document.documentElement.dataset.theme = 'cyber';
  });

  it('exibe as mensagens de boot, pode ser pulado e aparece uma vez por sessão', async () => {
    const user = userEvent.setup();
    const { unmount } = render(<BootOverlay />);

    expect(screen.getByText('INITIALIZING PERSONAL SYSTEM...')).toBeInTheDocument();
    expect(screen.getByText('LOADING PORTFOLIO MODULES...')).toBeInTheDocument();
    expect(screen.getByText('SYSTEM READY')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /entrar sem som/i }));
    expect(screen.queryByText('SYSTEM READY')).not.toBeInTheDocument();
    unmount();

    render(<BootOverlay />);
    expect(screen.queryByText('SYSTEM READY')).not.toBeInTheDocument();
  });
});

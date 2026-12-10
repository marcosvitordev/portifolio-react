import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Header } from '@/components/layout/Header';

describe('Header', () => {
  beforeEach(() => localStorage.clear());

  it('renderiza a navegação principal e controla o menu móvel', async () => {
    const user = userEvent.setup();
    render(<Header />);

    expect(screen.getByRole('navigation', { name: /navegação principal/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Projetos' })).toHaveAttribute('href', '#projects');

    const toggle = screen.getByRole('button', { name: /abrir menu/i });
    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');

    await user.click(screen.getByRole('link', { name: 'Contato' }));
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });
  it('mantém o tema cyber sem controles de alternância', () => {
    render(<Header />);
    expect(screen.queryByRole('button', { name: /tema/i })).not.toBeInTheDocument();
  });
});

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { InteractiveTerminal } from '@/components/cyber/InteractiveTerminal';
import type { TerminalActions } from '@/components/cyber/terminalCommands';

const actions: TerminalActions = {
  navigate: vi.fn(),
  toggleMusic: vi.fn(),
  musicSource: { kind: 'link', url: 'https://example.com' },
};

describe('InteractiveTerminal', () => {
  it('executa comandos com Enter, recupera histórico com setas e fecha com Escape', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<InteractiveTerminal onClose={onClose} actions={actions} />);

    const input = screen.getByRole('textbox', { name: /comando do terminal/i });
    expect(input).toHaveFocus();

    await user.type(input, 'whoami{Enter}');
    expect(screen.getByText('Marcos Vitor')).toBeInTheDocument();
    expect(input).toHaveValue('');

    await user.keyboard('{ArrowUp}');
    expect(input).toHaveValue('whoami');

    await user.clear(input);
    await user.type(input, 'projects{Enter}');
    expect(actions.navigate).toHaveBeenCalledWith('projects');

    await user.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('mostra erro legível para comando inválido e limpa a saída', async () => {
    const user = userEvent.setup();
    render(<InteractiveTerminal onClose={vi.fn()} actions={actions} />);
    const input = screen.getByRole('textbox', { name: /comando do terminal/i });

    await user.type(input, 'xyz{Enter}');
    expect(screen.getByText(/comando não encontrado: xyz/i)).toBeInTheDocument();

    await user.type(input, 'clear{Enter}');
    expect(screen.queryByText(/comando não encontrado/i)).not.toBeInTheDocument();
  });

  it('devolve o foco ao elemento que abriu o terminal', async () => {
    const user = userEvent.setup();
    const opener = document.createElement('button');
    document.body.append(opener);
    opener.focus();

    const { unmount } = render(<InteractiveTerminal onClose={vi.fn()} actions={actions} />);
    expect(opener).not.toHaveFocus();
    await user.keyboard('{Escape}');
    unmount();
    expect(opener).toHaveFocus();
    opener.remove();
  });
});

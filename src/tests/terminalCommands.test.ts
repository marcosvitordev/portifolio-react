import {
  runCommand,
  COMMAND_LIST,
  type TerminalActions,
} from '@/components/cyber/terminalCommands';
import { experiences } from '@/data/experience';
import { projects } from '@/data/projects';

const makeActions = (overrides: Partial<TerminalActions> = {}): TerminalActions => ({
  navigate: vi.fn(),
  toggleMusic: vi.fn(),
  musicSource: { kind: 'audio', url: '/audio.mp3' },
  ...overrides,
});

describe('terminalCommands', () => {
  it('lista todos os comandos documentados em help', () => {
    const { lines } = runCommand('help', makeActions());
    expect(lines).toHaveLength(COMMAND_LIST.length);
    for (const name of ['whoami', 'projects', 'music', 'clear']) {
      expect(lines.some((line) => line.text.startsWith(name))).toBe(true);
    }
  });

  it.each([
    ['about', 'about'],
    ['projects', 'projects'],
    ['skills', 'skills'],
    ['experience', 'experience'],
    ['education', 'education'],
    ['contact', 'contact'],
  ])('comando %s navega para a âncora real #%s', (command, sectionId) => {
    const actions = makeActions();
    runCommand(command, actions);
    expect(actions.navigate).toHaveBeenCalledWith(sectionId);
  });

  it('usa apenas dados reais do portfólio', () => {
    const projectLines = runCommand('projects', makeActions()).lines.map((line) => line.text);
    expect(projectLines.join('\n')).toContain(projects[0]?.title);
    const experienceLines = runCommand('experience', makeActions()).lines.map((line) => line.text);
    expect(experienceLines.join('\n')).toContain(experiences[0]?.role);
  });

  it('music só aciona o player quando há fonte de áudio; senão informa o link oficial', () => {
    const withAudio = makeActions();
    runCommand('music', withAudio);
    expect(withAudio.toggleMusic).toHaveBeenCalledOnce();

    const linkOnly = makeActions({ musicSource: { kind: 'link', url: 'https://example.com/x' } });
    const result = runCommand('music', linkOnly);
    expect(linkOnly.toggleMusic).not.toHaveBeenCalled();
    expect(result.lines.some((line) => line.href === 'https://example.com/x')).toBe(true);
  });

  it('clear limpa e comandos desconhecidos não executam nada', () => {
    const actions = makeActions();
    expect(runCommand('clear', actions).clear).toBe(true);
    const unknown = runCommand('rm -rf /', actions);
    expect(unknown.lines[0]?.tone).toBe('error');
    expect(actions.navigate).not.toHaveBeenCalled();
    expect(actions.toggleMusic).not.toHaveBeenCalled();
  });
});

import { musicSource, type MusicSource } from '@/config/music';
import { SITE } from '@/constants/site';
import { certifications, education } from '@/data/education';
import { experiences } from '@/data/experience';
import { projects } from '@/data/projects';
import { skills } from '@/data/skills';
import { contactChannels } from '@/data/socialLinks';

export interface TerminalLine {
  text: string;
  href?: string;
  tone?: 'default' | 'error' | 'muted';
}

export interface TerminalResult {
  lines: TerminalLine[];
  clear?: boolean;
}

/** Efeitos colaterais permitidos ao terminal: nada além disto é executável. */
export interface TerminalActions {
  navigate: (sectionId: string) => void;
  toggleMusic: () => void;
  musicSource?: MusicSource;
}

export const PROFESSIONAL_TITLE = 'Analista de Sistemas & Full Stack Developer';

const line = (text: string, extra: Partial<TerminalLine> = {}): TerminalLine => ({
  text,
  ...extra,
});

export const COMMAND_LIST = [
  ['help', 'lista os comandos disponíveis'],
  ['whoami', 'quem sou eu'],
  ['about', 'vai para a seção Sobre'],
  ['projects', 'lista os projetos e vai para a seção'],
  ['skills', 'lista as tecnologias e vai para a seção'],
  ['experience', 'lista as experiências e vai para a seção'],
  ['education', 'lista formação e cursos e vai para a seção'],
  ['contact', 'mostra os canais e vai para a seção'],
  ['music', 'liga/desliga a música (somente por ação sua)'],
  ['clear', 'limpa o terminal'],
] as const;

export function runCommand(rawInput: string, actions: TerminalActions): TerminalResult {
  const [name = ''] = rawInput.trim().toLowerCase().split(/\s+/);
  if (!name) return { lines: [] };

  switch (name) {
    case 'help':
      return {
        lines: COMMAND_LIST.map(([command, description]) =>
          line(`${command.padEnd(26)} ${description}`),
        ),
      };

    case 'whoami':
      return { lines: [line('Marcos Vitor'), line(PROFESSIONAL_TITLE), line(SITE.location)] };

    case 'clear':
      return { lines: [], clear: true };

    case 'about':
      actions.navigate('about');
      return {
        lines: [
          line('Analista de Sistemas e desenvolvedor full stack, em Sena Madureira (AC).'),
          line('Indo para a seção Sobre…', { tone: 'muted' }),
        ],
      };

    case 'projects':
      actions.navigate('projects');
      return {
        lines: [
          line(`${projects.length} projetos:`),
          ...projects.map((project) => line(`  • ${project.title}`)),
          line('Indo para a seção Projetos…', { tone: 'muted' }),
        ],
      };

    case 'skills': {
      const names = skills.map((skill) => skill.name).join(', ');
      actions.navigate('skills');
      return { lines: [line(names), line('Indo para a seção Tecnologias…', { tone: 'muted' })] };
    }

    case 'experience':
      actions.navigate('experience');
      return {
        lines: [
          ...experiences.map((item) =>
            line(`  • ${item.role} — ${item.organization} (${item.period})`),
          ),
          line('Indo para a seção Experiência…', { tone: 'muted' }),
        ],
      };

    case 'education':
      actions.navigate('education');
      return {
        lines: [
          ...education.map((item) => line(`  • ${item.course} — ${item.institution}`)),
          line(`${certifications.length} cursos e certificações.`),
          line('Indo para a seção Formação…', { tone: 'muted' }),
        ],
      };

    case 'contact':
      actions.navigate('contact');
      return {
        lines: [
          ...contactChannels.map((channel) =>
            line(`  ${channel.label}: ${channel.value}`, { href: channel.href }),
          ),
          line('Indo para a seção Contato…', { tone: 'muted' }),
        ],
      };

    case 'music': {
      const source = actions.musicSource ?? musicSource;
      if (source.kind === 'link') {
        return {
          lines: [
            line('Nenhuma fonte de áudio configurada neste site. Link oficial:'),
            line(source.url, { href: source.url }),
          ],
        };
      }
      actions.toggleMusic();
      return {
        lines: [
          line(
            source.kind === 'audio'
              ? 'Alternando reprodução (volume inicial baixo).'
              : 'Alternando o player do Spotify.',
          ),
        ],
      };
    }

    default:
      return { lines: [line(`comando não encontrado: ${name}. Digite help.`, { tone: 'error' })] };
  }
}

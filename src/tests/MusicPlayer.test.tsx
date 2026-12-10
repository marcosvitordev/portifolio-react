import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MusicPlayer } from '@/components/cyber/MusicPlayer';
import {
  DEFAULT_MUSIC_AUDIO_URL,
  DEFAULT_VOLUME,
  dispatchMusicAction,
  resolveMusicSource,
} from '@/config/music';

const playMock = vi.fn();
const pauseMock = vi.fn();

beforeEach(() => {
  localStorage.clear();
  playMock.mockReset().mockResolvedValue(undefined);
  pauseMock.mockReset();
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(function (
    this: HTMLMediaElement,
  ) {
    return playMock().then((result: unknown) => {
      Object.defineProperty(this, 'paused', { value: false, configurable: true });
      return result;
    });
  });
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(function (
    this: HTMLMediaElement,
  ) {
    Object.defineProperty(this, 'paused', { value: true, configurable: true });
    pauseMock();
  });
});

afterEach(() => vi.restoreAllMocks());

describe('resolveMusicSource', () => {
  it('prioriza áudio alternativo autorizado e usa o MP3 local por padrão', () => {
    expect(resolveMusicSource({ VITE_MUSIC_AUDIO_URL: 'https://cdn.example.com/a.mp3' }).kind).toBe(
      'audio',
    );
    expect(resolveMusicSource({})).toEqual({ kind: 'audio', url: DEFAULT_MUSIC_AUDIO_URL });
  });

  it('rejeita valores inseguros ou inválidos e usa a faixa local licenciada', () => {
    expect(resolveMusicSource({ VITE_MUSIC_AUDIO_URL: 'javascript:alert(1)' }).kind).toBe('audio');
    expect(resolveMusicSource({ VITE_MUSIC_AUDIO_URL: 'http://insecure.example/a.mp3' }).kind).toBe(
      'audio',
    );
  });
});

describe('MusicPlayer', () => {
  it('sem fonte de áudio mostra apenas o link oficial e não tem controles falsos', () => {
    render(<MusicPlayer source={{ kind: 'link', url: 'https://open.spotify.com/search/x' }} />);
    fireEvent.click(screen.getByRole('button', { name: /abrir player de música/i }));
    expect(screen.getByRole('link', { name: /ouvir no spotify/i })).toHaveAttribute(
      'href',
      'https://open.spotify.com/search/x',
    );
    expect(screen.queryByRole('button', { name: /reproduzir/i })).not.toBeInTheDocument();
    expect(playMock).not.toHaveBeenCalled();
  });

  it('tenta tocar automaticamente e persiste o volume ajustado', async () => {
    const user = userEvent.setup();
    render(<MusicPlayer source={{ kind: 'audio', url: '/faixa.mp3' }} />);

    expect(document.querySelector('audio')).toHaveAttribute('src', '/faixa.mp3');
    expect(document.querySelector('audio')).toHaveAttribute('autoplay');
    expect(screen.getByRole('button', { name: /abrir player de música/i })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
    expect(await screen.findByText(/tocando/i)).toBeInTheDocument();
    expect(playMock).toHaveBeenCalledOnce();

    await user.click(screen.getByRole('button', { name: /abrir player de música/i }));
    expect(await screen.findByRole('button', { name: /pausar música/i })).toBeInTheDocument();
    expect(playMock).toHaveBeenCalledOnce();
    const slider = screen.getByRole('slider', { name: /volume/i });
    expect(Number(slider.getAttribute('value'))).toBe(Math.round(DEFAULT_VOLUME * 100));

    await user.click(screen.getByRole('button', { name: /recolher player de música/i }));
    expect(screen.getByRole('button', { name: /abrir player de música/i })).toBeInTheDocument();
    expect(pauseMock).not.toHaveBeenCalled();

    await user.click(screen.getByRole('button', { name: /abrir player de música/i }));
    await user.click(screen.getByRole('button', { name: /pausar música/i }));
    expect(pauseMock).toHaveBeenCalled();

    fireEvent.change(slider, { target: { value: '40' } });
    expect(localStorage.getItem('marcos-portfolio-music-volume')).toBe('0.4');
  });

  it('informa falha de reprodução sem quebrar a página', async () => {
    playMock.mockRejectedValueOnce(new Error('NotAllowedError'));
    render(<MusicPlayer source={{ kind: 'audio', url: '/faixa.mp3' }} />);
    expect(await screen.findByText(/áudio indisponível/i)).toBeInTheDocument();
  });

  it('explica quando o navegador bloqueia a reprodução automática', async () => {
    const blocked = new Error('Autoplay blocked');
    blocked.name = 'NotAllowedError';
    playMock.mockRejectedValueOnce(blocked);
    render(<MusicPlayer source={{ kind: 'audio', url: '/faixa.mp3' }} />);
    expect(await screen.findByText(/clique para iniciar/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /abrir player de música/i }));
    expect(screen.getByRole('button', { name: /reproduzir música/i })).toBeInTheDocument();
  });

  it('tenta iniciar a música no primeiro gesto se o autoplay foi bloqueado', async () => {
    playMock.mockRejectedValueOnce(
      Object.assign(new Error('Autoplay blocked'), { name: 'NotAllowedError' }),
    );
    render(<MusicPlayer source={{ kind: 'audio', url: '/faixa.mp3' }} />);

    expect(await screen.findByText(/clique para iniciar/i)).toBeInTheDocument();
    playMock.mockResolvedValue(undefined);
    fireEvent.pointerDown(document.body);

    expect(await screen.findByText(/tocando/i)).toBeInTheDocument();
    expect(playMock).toHaveBeenCalledTimes(2);
  });

  it('abre o player do Spotify com tentativa de reprodução automática', () => {
    render(<MusicPlayer source={{ kind: 'spotify', trackId: 'a'.repeat(22) }} />);
    expect(screen.getByTitle(/spotify: happy nation/i)).toHaveAttribute(
      'src',
      `https://open.spotify.com/embed/track/${'a'.repeat(22)}?autoplay=1`,
    );
    expect(screen.getByTitle(/spotify: happy nation/i)).toHaveAttribute(
      'allow',
      'autoplay; encrypted-media',
    );
  });

  it('responde ao comando do terminal e muta/ativa o som', async () => {
    const user = userEvent.setup();
    render(<MusicPlayer source={{ kind: 'audio', url: '/faixa.mp3' }} />);
    await act(async () => dispatchMusicAction('toggle'));
    expect(playMock).toHaveBeenCalledOnce();

    fireEvent.click(screen.getByRole('button', { name: /abrir player de música/i }));
    const mute = screen.getByRole('button', { name: /silenciar/i });
    await user.click(mute);
    expect(screen.getByRole('button', { name: /ativar som/i })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });
});

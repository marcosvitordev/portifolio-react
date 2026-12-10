import {
  ArrowDown,
  Download,
  SquareTerminal,
  User,
  Monitor,
  Globe,
  MessageCircle,
} from 'lucide-react';
import resume from '@/assets/CV.pdf';
import profileImage from '@/assets/foto2.webp';
import { Icon } from '@/components/common/Icon';
import { CodeRain } from '@/components/cyber/CodeRain';
import { CyberBackdrop } from '@/components/cyber/CyberBackdrop';
import { HudPortrait } from '@/components/cyber/HudPortrait';
import { socialLinks } from '@/data/socialLinks';

export function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <CyberBackdrop variant="hero" />
      <CodeRain />

      <div className="hero-grid container">
        {/* Coluna esquerda: conteúdo */}
        <div className="hero-copy">
          <div className="hero-text">
            <p className="hero-intro">
              <span className="cyber-only" aria-hidden="true">
                //{' '}
              </span>
              PORTFOLIO
            </p>
            <h1 id="hero-title">
              Marcos <span className="accent-text">Vitor</span>
            </h1>
            <p className="hero-role">Desenvolvedor Full Stack</p>
            <p className="hero-lead">
              Desenvolvedor de software, entusiasta de tecnologia e segurança da informação, focado
              em criar soluções robustas, seguras e de alto impacto.
            </p>

            <div className="hero-actions">
              <a className="button button--primary" href="#projects">
                <SquareTerminal className="cyber-only" aria-hidden="true" /> Ver projetos
              </a>
              <a className="button button--secondary" href="#contact">
                <MessageCircle aria-hidden="true" /> Diga olá
              </a>
              <a className="text-link" href={resume} download="Curriculo-Marcos-Vitor.pdf">
                <Download size={17} aria-hidden="true" /> Currículo
              </a>
            </div>
          </div>

          <ul className="hero-social-icons" aria-label="Redes sociais">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  aria-label={link.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name={link.icon} size={16} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Coluna centro: imagem */}
        <div className="hero-visual">
          <div className="portrait-frame">
            <HudPortrait
              src={profileImage}
              alt="Marcos Vitor sorrindo"
              width={900}
              height={900}
              priority
            />
          </div>
        </div>

        {/* Coluna direita: painel de info */}
        <div className="hero-info-panel cyber-only">
          <div className="info-panel-header">
            <span className="prompt-user">marcos@dev</span>
            <span className="prompt-sep">:~$</span> whoami
          </div>
          <dl className="info-panel-list">
            <div>
              <dt>
                <User aria-hidden="true" size={14} />
              </dt>
              <dd>Marcos Vitor</dd>
            </div>
            <div>
              <dt>
                <Monitor aria-hidden="true" size={14} />
              </dt>
              <dd>Desenvolvedor Full Stack</dd>
            </div>
            <div>
              <dt>
                <Globe aria-hidden="true" size={14} />
              </dt>
              <dd>Ethical Hacker (Estudos) · Brasil</dd>
            </div>
            <div>
              <dt>status</dt>
              <dd>
                <span className="status-dot" aria-hidden="true" /> Online
              </dd>
            </div>
          </dl>
          <div className="info-panel-map">
            <svg viewBox="0 0 200 80" aria-hidden="true" focusable="false" fill="none">
              <path
                d="M10 20 Q40 5 70 20 T130 20 T190 20"
                stroke="#49ff91"
                strokeWidth="1"
                opacity="0.5"
              />
              <circle cx="30" cy="25" r="1.5" fill="#49ff91" opacity="0.8" />
              <circle cx="60" cy="18" r="1.5" fill="#49ff91" opacity="0.8" />
              <circle cx="90" cy="22" r="1.5" fill="#49ff91" opacity="0.8" />
              <circle cx="120" cy="15" r="1.5" fill="#49ff91" opacity="0.8" />
              <circle cx="150" cy="25" r="1.5" fill="#49ff91" opacity="0.8" />
              <circle cx="180" cy="20" r="1.5" fill="#49ff91" opacity="0.8" />
            </svg>
          </div>
        </div>
      </div>

      <a className="scroll-cue" href="#about">
        <span>Rolar para baixo</span>
        <ArrowDown aria-hidden="true" />
      </a>
    </section>
  );
}

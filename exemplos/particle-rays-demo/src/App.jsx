import { useRef, useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import ParticleRays from './components/ParticleRays';
import NeonGlyphs from './components/NeonGlyphs';
import './App.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PRINCIPLES = [
  {
    num: '01',
    title: 'Intenção antes de efeito',
    text: 'Toda animação responde a uma pergunta: o que a pessoa precisa entender agora? Movimento sem propósito só faz barulho.',
  },
  {
    num: '02',
    title: 'Tempo com caráter',
    text: 'Entradas desaceleram. Saídas são rápidas. Microinterações ficam abaixo de 300ms. O ritmo dá personalidade à interface.',
  },
  {
    num: '03',
    title: 'Camadas, não enfeite',
    text: 'Um elemento lidera, outros apoiam. Quando tudo se move igual, nada chama atenção — e a tela cansa.',
  },
];

const NOTES = [
  { label: 'Base', value: 'React + Vite' },
  { label: 'Fundos WebGL', value: 'ParticleRays + NeonGlyphs (React Bits)' },
  { label: 'Movimento', value: 'GSAP + ScrollTrigger' },
  { label: 'Acessibilidade', value: 'prefers-reduced-motion respeitado' },
];

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  useEffect(() => {
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setReduced(e.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

export default function App() {
  const root = useRef(null);
  const reduced = usePrefersReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);

  useGSAP(() => {
    // Hero entrance: layered, calm, with a clear lead (the headline).
    const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
    intro
      .from('.hero-eyebrow', { y: 16, autoAlpha: 0, duration: 0.8 })
      .from('.hero-line', { y: 60, autoAlpha: 0, duration: 1.1, stagger: 0.13 }, '-=0.45')
      .from('.hero-lead', { y: 20, autoAlpha: 0, duration: 0.9 }, '-=0.65')
      .from('.hero-actions', { y: 16, autoAlpha: 0, duration: 0.7 }, '-=0.55')
      .from('.hero-foot', { autoAlpha: 0, duration: 1 }, '-=0.35')
      .from('.scroll-cue', { autoAlpha: 0, y: -8, duration: 0.8 }, '-=0.6');

    // Scroll reveals: sections earn attention as they arrive.
    const reveals = gsap.utils.toArray('.reveal');
    reveals.forEach((el) => {
      gsap.to(el, {
        y: 0,
        autoAlpha: 1,
        duration: 0.9,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true,
        },
      });
    });

    const scales = gsap.utils.toArray('.reveal-scale');
    scales.forEach((el) => {
      gsap.to(el, {
        y: 0,
        scale: 1,
        autoAlpha: 1,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true,
        },
      });
    });

    // Gentle parallax for the hero wordmark/aside on large screens.
    gsap.to('.hero-aside-inner', {
      yPercent: 18,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });

    // Ambient scroll cue.
    gsap.to('.scroll-cue-line', {
      y: 18,
      autoAlpha: 0,
      duration: 1.6,
      ease: 'power2.in',
      repeat: -1,
    });
  }, { scope: root });

  const handleNav = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <div ref={root} className="site">
      <header className="nav">
        <a className="brand" href="#inicio" onClick={(e) => handleNav(e, 'inicio')} aria-label="Vetor Studio, início">
          <span className="brand-mark" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M12 3v14M7 8l5-5 5 5" stroke="currentColor" strokeWidth="1.2" />
              <circle cx="12" cy="19.5" r="1.2" fill="#D96C4F" />
            </svg>
          </span>
          <span className="brand-name">Vetor <span className="brand-light">Studio</span></span>
        </a>

        <button
          className={`menu-toggle ${menuOpen ? 'is-open' : ''}`}
          aria-expanded={menuOpen}
          aria-controls="nav-links"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span className="menu-toggle-line" />
          <span className="menu-toggle-line" />
          <span className="sr-only">{menuOpen ? 'Fechar menu' : 'Abrir menu'}</span>
        </button>

        <nav id="nav-links" className={`nav-links ${menuOpen ? 'is-open' : ''}`} aria-label="Principal">
          <a href="#principios" onClick={(e) => handleNav(e, 'principios')}>Princípios</a>
          <a href="#estudo" onClick={(e) => handleNav(e, 'estudo')}>O estudo</a>
          <a href="#lab" onClick={(e) => handleNav(e, 'lab')}>Laboratório</a>
          <a href="#contato" className="nav-pill" onClick={(e) => handleNav(e, 'contato')}>Conversa</a>
        </nav>
      </header>

      <main id="inicio">
        {/* HERO */}
        <section className="hero" aria-label="Apresentação">
          <div className="hero-bg" aria-hidden="true">
            <div className="hero-rays">
              <ParticleRays
                color="#d96c4f"
                particleColor="#f0cfc2"
                angle={0}
                spread={0.95}
                length={1.15}
                particleCount={reduced ? 0 : 12000}
                sparkle={reduced ? 0 : 0.9}
                rippleStrength={reduced ? 0 : 0.8}
                speed={reduced ? 0 : 0.75}
                intro={!reduced}
                introDuration={1.8}
              />
            </div>
            <div className="hero-vignette" />
            <div className="hero-grain" />
          </div>

          <div className="hero-inner container">
            <div className="hero-copy">
              <p className="eyebrow eyebrow-dark hero-eyebrow">
                <span>Estúdio de interface &middot; Brasil</span>
              </p>

              <h1 className="hero-title">
                <span className="hero-line-wrap"><span className="hero-line">Movimento</span></span>
                <span className="hero-line-wrap"><span className="hero-line">com <em className="serif italic hero-em">propósito.</em></span></span>
              </h1>

              <p className="hero-lead">
                A gente desenha interfaces que respiram. O movimento aqui não é enfeite:
                ele guia, explica e dá personalidade — no tempo certo.
              </p>

              <div className="hero-actions">
                <a className="btn-primary" href="#estudo" onClick={(e) => handleNav(e, 'estudo')}>
                  <span>Ver o estudo</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                </a>
                <a className="btn-ghost" href="#principios" onClick={(e) => handleNav(e, 'principios')}>
                  Nossos princípios
                </a>
              </div>
            </div>

            <div className="hero-aside" aria-hidden="true">
              <div className="hero-aside-inner">
                <p className="hero-aside-label">Estudo visual / 01</p>
                <p className="hero-aside-big serif">luz,<br />ritmo<br /><span className="hero-aside-accent">&amp; calma.</span></p>
              </div>
            </div>
          </div>

          <div className="hero-foot container">
            <div className="hero-foot-left">
              <span className="hero-foot-note">ParticleRays + GSAP</span>
              <span className="hero-foot-sep" aria-hidden="true" />
              <span className="hero-foot-note muted">feito para pessoas, não para impressionar</span>
            </div>
            <div className="scroll-cue" aria-hidden="true">
              <span className="scroll-cue-text">Role</span>
              <span className="scroll-cue-track"><span className="scroll-cue-line" /></span>
            </div>
          </div>
        </section>

        {/* MANIFESTO / PRINCIPLES */}
        <section className="manifesto section" id="principios" aria-labelledby="principios-title">
          <div className="container">
            <div className="section-head">
              <p className="section-label reveal">01 / Princípios</p>
              <div className="section-head-grid">
                <p className="eyebrow reveal">Como a gente pensa movimento</p>
                <h2 id="principios-title" className="manifesto-title reveal">
                  Bonito é pouco.<br />
                  <span className="serif italic ink-muted">Precisa fazer sentido.</span>
                </h2>
              </div>
            </div>

            <div className="principles">
              {PRINCIPLES.map((p) => (
                <article className="principle reveal" key={p.num}>
                  <div className="principle-top">
                    <span className="principle-num">{p.num}</span>
                    <span className="principle-line" aria-hidden="true" />
                  </div>
                  <h3 className="principle-title">{p.title}</h3>
                  <p className="principle-text">{p.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CASE STUDY */}
        <section className="study section" id="estudo" aria-labelledby="estudo-title">
          <div className="container study-grid">
            <div className="study-visual reveal-scale">
              <div className="study-frame">
                <div className="study-frame-bar">
                  <span className="dot" /><span className="dot" /><span className="dot" />
                  <span className="study-frame-name">partículas / luz</span>
                </div>
                <div className="study-canvas">
                  <ParticleRays
                    color="#d96c4f"
                    particleColor="#f2d9cf"
                    angle={-8}
                    spread={0.8}
                    length={1.1}
                    originX={0.35}
                    rayCount={10}
                    particleCount={reduced ? 0 : 9000}
                    sparkle={reduced ? 0 : 0.7}
                    rippleStrength={reduced ? 0 : 0.6}
                    speed={reduced ? 0 : 0.55}
                    intro={!reduced}
                  />
                  <div className="study-canvas-overlay">
                    <p className="study-canvas-caption serif">Uma fonte de luz.<br />Muitas partículas.</p>
                  </div>
                </div>
              </div>
              <p className="study-caption">
                <span className="study-caption-mark" aria-hidden="true" />
                O fundo reage ao ponteiro com cuidado — brilho sutil, não fogos de artifício.
              </p>
            </div>

            <div className="study-copy">
              <p className="section-label reveal">02 / O estudo</p>
              <p className="eyebrow reveal">O que tem por trás desta página</p>
              <h2 id="estudo-title" className="study-title reveal">
                Um componente vivo,<br />
                <span className="serif italic ink-muted">num layout que respira.</span>
              </h2>
              <p className="study-lead reveal">
                Este exemplo junta o <strong>ParticleRays</strong> do React Bits com princípios de
                motion design e animação de entrada/scroll feita em GSAP. A ideia: mostrar que
                dá para ter impacto sem cair no visual genérico de “landing de IA”.
              </p>

              <dl className="study-notes reveal">
                {NOTES.map((n) => (
                  <div className="study-note" key={n.label}>
                    <dt>{n.label}</dt>
                    <dd>{n.value}</dd>
                  </div>
                ))}
              </dl>

              <p className="study-small reveal">
                Dica: quem ativa “reduzir movimento” no sistema vê a página estática, sem perder conteúdo.
              </p>
            </div>
          </div>
        </section>

        {/* LAB / NEON GLYPHS */}
        <section className="lab section" id="lab" aria-labelledby="lab-title">
          <div className="container lab-grid">
            <div className="lab-copy">
              <p className="section-label reveal">03 / Laboratório</p>
              <p className="eyebrow reveal">Outro componente, outra atmosfera</p>
              <h2 id="lab-title" className="lab-title reveal">
                Código também<br />
                <span className="serif italic ink-muted">pode ter textura.</span>
              </h2>
              <p className="lab-lead reveal">
                Aqui entra o <strong>NeonGlyphs</strong>, também do React Bits: um campo de
                caracteres em WebGL com profundidade, brilho e reação ao ponteiro. Usei uma paleta
                mais quente para conversar com o resto do site, em vez de cair no neon genérico.
              </p>
              <ul className="lab-points reveal">
                <li><span className="lab-point-mark" aria-hidden="true" />Interativo no hover (com burst no clique)</li>
                <li><span className="lab-point-mark" aria-hidden="true" />Pausado para quem prefere menos movimento</li>
                <li><span className="lab-point-mark" aria-hidden="true" />Bom para heros, seções de produto ou fundo editorial</li>
              </ul>
            </div>
            <div className="lab-visual reveal-scale">
              <div className="lab-frame">
                <div className="lab-frame-bar">
                  <span className="dot" /><span className="dot" /><span className="dot" />
                  <span className="study-frame-name">glyphs / sinal</span>
                </div>
                <div className="lab-canvas">
                  <NeonGlyphs
                    colors={['#f2d9cf', '#d96c4f', '#f0a38a', '#b8a99a']}
                    characters="VETORSTUDIO{}<>/01"
                    fontFamily={'"DM Sans", system-ui, sans-serif'}
                    speed={reduced ? 0 : 0.12}
                    density={0.12}
                    glow={0.65}
                    flicker={reduced ? 0 : 0.25}
                    scramble={reduced ? 0 : 0.35}
                    trails={0.35}
                    brightness={0.9}
                    paused={reduced}
                    intro={!reduced}
                    mouseInteraction={!reduced}
                    burstOnClick={!reduced}
                  />
                  <div className="lab-canvas-overlay">
                    <p className="lab-overlay-tag">passe o mouse / clique</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA / FOOTER */}
        <section className="closing section" id="contato" aria-labelledby="contato-title">
          <div className="container closing-inner">
            <div className="closing-left">
              <p className="section-label reveal" style={{ color: '#8A847D' }}>04 / Contato</p>
              <h2 id="contato-title" className="closing-title reveal">
                Vamos tirar sua ideia
                <span className="closing-title-line serif italic">do lugar-comum?</span>
              </h2>
            </div>
            <div className="closing-right reveal">
              <p className="closing-text">
                Este é um exemplo feito para mostrar o nível de cuidado que aplico em interface,
                movimento e detalhe. Se você curtiu a direção, dá para levar isso para o seu projeto.
              </p>
              <div className="closing-actions">
                <a className="btn-primary btn-primary-light" href="mailto:ola@vetor.studio">
                  <span>ola@vetor.studio</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M7 17 17 7M7 7h10v10" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                </a>
                <span className="closing-note">respondo em português</span>
              </div>
            </div>
          </div>
          <footer className="footer container">
            <p className="footer-brand">Vetor Studio</p>
            <p className="footer-copy">Exemplo com ParticleRays + NeonGlyphs (React Bits) + GSAP. © 2026</p>
            <a className="footer-top" href="#inicio" onClick={(e) => handleNav(e, 'inicio')}>Voltar ao topo</a>
          </footer>
        </section>
      </main>
    </div>
  );
}

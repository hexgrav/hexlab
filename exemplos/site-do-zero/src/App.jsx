import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import DodgeField from './components/DodgeField.jsx';
import TiltedCard from './components/TiltedCard.jsx';
import ClickSpark from './components/ClickSpark.jsx';
import Magnet from './components/Magnet.jsx';
import BlurText from './components/BlurText.jsx';
import CircularText from './components/CircularText.jsx';
import SpotlightCard from './components/SpotlightCard.jsx';
import './App.css';

const DarkVeil = lazy(() => import('./components/DarkVeil.jsx'));
const Aurora = lazy(() => import('./components/Aurora.jsx'));
const ParticleRays = lazy(() => import('./components/ParticleRays.jsx'));
const NeonGlyphs = lazy(() => import('./components/NeonGlyphs.jsx'));

gsap.registerPlugin(ScrollTrigger, useGSAP);

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = (event) => setReduced(event.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  return reduced;
}

const SERVICES = [
  { tag: '// 01 · SOC', title: 'Monitoramento 24/7', body: 'Olhos em telemetria, alertas e comportamento anômalo o tempo todo. Sinal estranho vira investigação, não só um e-mail ignorado.' },
  { tag: '// 02 · OFENSIVA', title: 'Pentest & Red Team', body: 'Atacamos antes do atacante: simulações reais, cadeias de exploração e relatório direto ao ponto, sem teatro.' },
  { tag: '// 03 · RESPOSTA', title: 'Resposta a incidentes', body: 'Contenção rápida, preservação de evidências e comunicação clara. Minutos importam. A gente trata assim.' },
  { tag: '// 04 · NUVEM', title: 'Cloud & Identidade', body: 'Identidades, permissões e nuvem revisadas com lupa. A maioria das brechas mora em configuração esquecida.' },
];

const PHASES = [
  {
    tone: 'tone-a',
    tag: 'Antes',
    title: 'Prevenção',
    front: 'Superfície de ataque mapeada, acessos revisados e alertas ligados antes do problema nascer.',
    back: 'Checklist vivo: inventário, MFA, patching e simulação de ataque com relatório priorizado por risco real.',
  },
  {
    tone: 'tone-b',
    tag: 'Durante',
    title: 'Contenção',
    front: 'Incidente detectado: isolamos, preservamos evidências e cortamos o oxigênio do invasor.',
    back: 'Playbook executado com calma: contenção, erradicação, comunicação com liderança e clientes.',
  },
  {
    tone: 'tone-c',
    tag: 'Depois',
    title: 'Aprendizado',
    front: 'Causa raiz encontrada e buraco fechado. O relatório vira melhoria, não arquivo morto.',
    back: 'Lições aplicadas, controles ajustados e monitoramento reforçado exatamente onde doeu.',
  },
];

export default function App() {
  const rootRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const [caught, setCaught] = useState(false);

  useGSAP(
    () => {
      if (reducedMotion) return;
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.hero-load', { y: 34, autoAlpha: 0, duration: 0.9, stagger: 0.12 })
        .from('.hero-chip', { y: 16, autoAlpha: 0, duration: 0.5, stagger: 0.07 }, '-=0.45');
      gsap.utils.toArray('.reveal').forEach((el) => {
        gsap.from(el, {
          y: 36,
          autoAlpha: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 86%' },
        });
      });
    },
    { dependencies: [reducedMotion], scope: rootRef },
  );

  return (
    <div className="page" ref={rootRef}>
      <header className="site-header">
        <a className="brand" href="#topo" aria-label="Hexcorp Security, voltar ao topo">
          <span className="brand-mark" aria-hidden="true">⬡</span>
          <span className="brand-text">HEX<b>CORP</b><small>SECURITY</small></span>
        </a>
        <nav className="site-nav" aria-label="Navegação principal">
          <a href="#servicos">Serviços</a>
          <a href="#resposta">Resposta</a>
          <a href="#lab">Lab</a>
          <a href="#desafio">Desafio</a>
        </nav>
        <Magnet padding={80} magnetStrength={2.4} disabled={reducedMotion}>
          <a className="header-cta" href="#contato">Falar com especialista</a>
        </Magnet>
      </header>

      <main id="topo">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-bg" aria-hidden="true">
            <Suspense fallback={null}>
              <DarkVeil
                color="#0ea5b7"
                speed={reducedMotion ? 0 : 0.45}
                scale={1.1}
                brightness={0.85}
                glow={0.5}
                grain={0.04}
                mouseInteraction={!reducedMotion}
                intro={!reducedMotion}
                paused={reducedMotion}
                dpr={1.1}
              />
            </Suspense>
          </div>
          <div className="hero-glyphs" aria-hidden="true">
            <Suspense fallback={null}>
              <NeonGlyphs
                colors={['#67e8f9', '#a5f3fc', '#38bdf8']}
                characters="HEX07"
                cellSize={20}
                depth={10}
                tilt={22}
                speed={reducedMotion ? 0 : 0.09}
                density={0.12}
                trails={0.14}
                glow={0.55}
                flicker={0.12}
                scramble={0.03}
                brightness={0.7}
                fade={0.8}
                aberration={0.05}
                opacity={0.55}
                intro={!reducedMotion}
                mouseInteraction={!reducedMotion}
                burstOnClick={!reducedMotion}
                paused={reducedMotion}
                dpr={1}
              />
            </Suspense>
          </div>
          <div className="hero-inner">
            <p className="eyebrow hero-load"><span className="eyebrow-dot" /> {'//'} hexcorp security · defesa ativa</p>
            <h1 id="hero-title" className="hero-load">
              A ameaça não espera.
              <span className="hero-serif"> A gente também não.</span>
            </h1>
            <p className="hero-lead hero-load">
              Monitoramento contínuo, testes ofensivos e resposta a incidentes em um time só.
              Segurança sem teatro: risco visível, prioridade clara, próximo passo imediato.
            </p>
            <div className="hero-actions hero-load">
              <Magnet padding={90} magnetStrength={2.4} disabled={reducedMotion}>
                <a className="button button-primary" href="#contato">Pedir avaliação de segurança</a>
              </Magnet>
              <a className="button button-ghost" href="#servicos">Ver serviços</a>
            </div>
            <ul className="hero-chips" aria-label="Destaques operacionais">
              <li className="hero-chip"><strong>24/7</strong><span>monitoramento</span></li>
              <li className="hero-chip"><strong>&lt;15min</strong><span>primeira resposta*</span></li>
              <li className="hero-chip"><strong>360°</strong><span>superfície de ataque</span></li>
              <li className="hero-chip"><strong>1 time</strong><span>defesa + ataque</span></li>
            </ul>
            <p className="hero-note hero-load">*Meta operacional de conceito deste site demonstrativo.</p>
          </div>

          <aside className="hero-terminal hero-load" aria-label="Terminal demonstrativo de varredura">
            <div className="term-head"><span /><span /><span /><em>hexcorp — scan@lab</em></div>
            <pre>{`$ hexcorp scan --superficie\n[ok] ativos mapeados ............ 128\n[ok] MFA em contas críticas ..... ativo\n[!!] permissao antiga ........... revisar\n[ok] logs centralizados ......... 24/7\n$ status: protegido `}<span className="cursor" aria-hidden="true">▊</span></pre>
          </aside>

          <div className="hero-badge" aria-hidden="true">
            <CircularText text="HEXACORP·SECURITY ✦ DEFESA ✦ RESPOSTA ✦ " spinDuration={20} onHover="speedUp" size={126} fontSize={13} fontWeight={700} />
          </div>
          <p className="scroll-hint" aria-hidden="true">role ↓</p>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {Array.from({ length: 2 }).map((_, dup) => (
              <span key={dup} className="marquee-group">
                SOC 24/7 ⬡ PENTEST ⬡ RED TEAM ⬡ RESPOSTA A INCIDENTES ⬡ CLOUD SECURITY ⬡ ZERO TRUST ⬡&nbsp;
              </span>
            ))}
          </div>
        </div>

        <section className="section" id="servicos" aria-labelledby="services-title">
          <div className="section-inner">
            <p className="eyebrow reveal"><span className="eyebrow-dot" /> {'//'} serviços</p>
            <h2 id="services-title" className="reveal">Quatro frentes. <em>Um escudo só.</em></h2>
            <p className="section-lead reveal">
              Passe o mouse nos cartões: a luz segue o cursor, como um olhar de SOC sobre a sua operação.
            </p>
            <div className="services-grid reveal">
              {SERVICES.map((service) => (
                <SpotlightCard key={service.title} className="spot-card" theme="dark" spotlightColor="rgba(34, 211, 238, 0.22)" intensity={0.24}>
                  <small>{service.tag}</small>
                  <h3>{service.title}</h3>
                  <p>{service.body}</p>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </section>

        <section className="section response-section" id="resposta" aria-labelledby="response-title">
          <div className="aurora-band" aria-hidden="true">
            <Suspense fallback={null}>
              <Aurora
                colorStops={['#0ea5b7', '#2563eb', '#7c3aed', '#22d3ee']}
                amplitude={1.1}
                blend={0.5}
                speed={reducedMotion ? 0 : 0.6}
                height={0.5}
                glow={0.5}
                mouseInteraction={!reducedMotion}
                intro={!reducedMotion}
                paused={reducedMotion}
                dpr={1.1}
              />
            </Suspense>
          </div>
          <div className="section-inner">
            <p className="eyebrow reveal"><span className="eyebrow-dot" /> {'//'} ciclo de resposta</p>
            <BlurText
              text="Minutos importam em cada fase"
              className="blur-h2"
              delay={55}
              animateBy="words"
              direction="top"
              threshold={0.2}
              rootMargin="0px 0px -10% 0px"
            />
            <p className="section-lead reveal">
              Vire os cartões para ver o método: prevenir antes, conter durante e aprender depois.
            </p>
            <div className="cards-row reveal">
              {PHASES.map((phase) => (
                <TiltedCard
                  key={phase.tag}
                  imageWidth="300px"
                  imageHeight="215px"
                  containerWidth="300px"
                  containerHeight="250px"
                  showTooltip={false}
                  displayOverlayContent
                  overlayContent={(
                    <div className={`tc-face ${phase.tone}`}>
                      <small>{phase.tag}</small>
                      <h3>{phase.title}</h3>
                      <p>{phase.front}</p>
                      <span className="tc-hint">clique para virar ↻</span>
                    </div>
                  )}
                  backContent={(
                    <div className={`tc-face ${phase.tone} tc-back`}>
                      <small>Por dentro</small>
                      <p>{phase.back}</p>
                      <span className="tc-hint">clique para voltar ↺</span>
                    </div>
                  )}
                  radius={18}
                  floating={!reducedMotion}
                  intro={false}
                  glare={0.35}
                  gyroscope={false}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="section lab-section" id="lab" aria-labelledby="lab-title">
          <div className="lab-stage" aria-hidden="true">
            <Suspense fallback={null}>
              <ParticleRays
                color="#22d3ee"
                particleColor="#a5f3fc"
                intensity={0.85}
                spread={0.98}
                length={1}
                originX={0.5}
                angle={0}
                rayCount={14}
                particleCount={7000}
                particleSize={1}
                speed={reducedMotion ? 0 : 0.3}
                sparkle={0.5}
                hoverRadius={0.12}
                rippleStrength={0.34}
                rippleSpeed={0.7}
                intro={!reducedMotion}
                introDuration={2}
              />
            </Suspense>
          </div>
          <div className="section-inner lab-copy">
            <p className="eyebrow eyebrow-light reveal"><span className="eyebrow-dot" /> {'//'} lab hex</p>
            <h2 id="lab-title" className="reveal">Radar ligado. <em>Barulho desligado.</em></h2>
            <p className="section-lead reveal">
              Sinais fracos viram contexto, contexto vira decisão.
              O fundo se move; o que importa continua legível e direto.
            </p>
            <ul className="lab-list reveal">
              <li><b>Telemetria</b><span>endpoints, nuvem e identidade em um painel só</span></li>
              <li><b>Correlação</b><span>alertas isolados viram história completa</span></li>
              <li><b>Ação</b><span>prioridade por impacto, não por volume de alarme</span></li>
            </ul>
          </div>
        </section>

        <section className="section play-section" id="desafio" aria-labelledby="play-title">
          <div className="section-inner narrow">
            <p className="eyebrow reveal"><span className="eyebrow-dot" /> {'//'} desafio rápido</p>
            <h2 id="play-title" className="reveal">Tente pegar <em>o dado</em>.</h2>
            <p className="section-lead reveal">
              É assim que um atacante se sente diante de boa defesa: o alvo escapa, cansa e tenta de novo.
              No celular, toque para seguir o jogo.
            </p>
            <ClickSpark sparkColor="#22d3ee" sparkSize={10} sparkRadius={20} sparkCount={9} duration={550}>
              <div className="play-box reveal">
                <DodgeField
                  className="play-field"
                  fieldHeight={130}
                  reach={30}
                  radius={125}
                  patience={3}
                  fleeDuration={170}
                  returnDuration={680}
                  returnBounce={0.04}
                  axis="x"
                  inkColor="#04151c"
                  contrastColor="#22d3ee"
                  onCatch={() => setCaught(true)}
                >
                  {({ dodges: fieldDodges, gave, caught: fieldCaught }) => (
                    <button className="play-button" type="button">
                      {fieldCaught || caught ? '■ intruso bloqueado' : gave ? 'dados protegidos' : fieldDodges ? 'quase…' : '⬡ dados sensíveis'}
                    </button>
                  )}
                </DodgeField>
                <p className="play-status" aria-live="polite">
                  {caught
                    ? 'Você pegou. Na vida real, defesa boa faz o atacante desistir antes.'
                    : 'O botão escapa do cursor algumas vezes antes de cansar. Efeito DodgeField do kit, sem travar sua navegação.'}
                </p>
              </div>
            </ClickSpark>
          </div>
        </section>

        <section className="section contact-section" id="contato" aria-labelledby="contact-title">
          <div className="section-inner contact-inner reveal">
            <p className="eyebrow"><span className="eyebrow-dot" /> {'//'} próximo passo</p>
            <h2 id="contact-title">Vamos olhar sua <em>superfície de ataque</em>?</h2>
            <p>Uma conversa de 30 minutos já revela onde estão os riscos mais óbvios. Sem slides genéricos, sem susto fabricado.</p>
            <Magnet padding={90} magnetStrength={2.4} disabled={reducedMotion}>
              <a className="button button-primary" href="#topo">Começar a conversa ↑</a>
            </Magnet>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p className="footer-brand">⬡ HEX<b>CORP</b> <span>SECURITY</span></p>
        <p>Site conceito construído do zero a partir do menocare-ui-kit.</p>
        <p className="footer-note">Componentes React Bits sob MIT + Commons Clause: use em produtos, não redistribua como pacote.</p>
      </footer>
    </div>
  );
}

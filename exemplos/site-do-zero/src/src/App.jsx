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

const Silk = lazy(() => import('./components/Silk.jsx'));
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

const CARDS = [
  {
    tone: 'tone-a',
    tag: 'Backgrounds · 69',
    title: 'Fundos que sussurram',
    front: 'Silk, Aurora, DarkVeil… textura viva atrás do conteúdo, sem competir com o CTA.',
    back: 'Use 1 fundo por tela, contraste baixo e velocidade lenta. Categorias completas em docs/CATALOGO.md.',
  },
  {
    tone: 'tone-b',
    tag: 'Micro · 51',
    title: 'Detalhes que convidam',
    front: 'DodgeField, sparkles e microinterações curtas. Diversão pontual, nunca barreira.',
    back: 'Hover <100ms, press <150ms. Se a pessoa preferir menos movimento, respeite na hora.',
  },
  {
    tone: 'tone-c',
    tag: 'TextAnimations · 33',
    title: 'Texto com presença',
    front: 'SplitText, BlurText, DecryptedText. Um título-herói por tela já basta.',
    back: 'Entrada desacelera, saída acelera. Nada de animar todos os textos ao mesmo tempo.',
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
        <a className="brand" href="#topo" aria-label="Voltar ao topo">
          <span className="brand-mark">M</span>
          <span>kit<em>·</em>lab</span>
        </a>
        <nav className="site-nav" aria-label="Navegação principal">
          <a href="#kit">O kit</a>
          <a href="#laboratorio">Laboratório</a>
          <a href="#brincar">Brincar</a>
          <a href="#mais">Mais peças</a>
          <a href="#fontes">Fontes</a>
        </nav>
        <a className="header-cta" href="https://github.com/Menocare-Saude/menocare-ui-kit" target="_blank" rel="noreferrer">
          Ver o repo
        </a>
      </header>

      <main id="topo">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-silk" aria-hidden="true">
            <Suspense fallback={null}>
              <Silk
                color="#563679"
                sheenColor="#e4d9ee"
                speed={reducedMotion ? 0 : 0.55}
                scale={1.05}
                rotation={0.04}
                sheen={0.16}
                depth={0.25}
                glow={0.05}
                noiseIntensity={0.2}
                ripple={0.45}
                wave={0.4}
                mouseInteraction={!reducedMotion}
                interactionStrength={0.45}
                clickRipple={!reducedMotion}
                intro={!reducedMotion}
                dpr={1.25}
              />
            </Suspense>
          </div>
          <div className="hero-shade" aria-hidden="true" />
          <div className="hero-inner">
            <p className="eyebrow hero-load"><span className="eyebrow-dot" /> Feito do zero com o menocare-ui-kit</p>
            <h1 id="hero-title" className="hero-load">
              Um site que se move
              <span className="hero-serif"> com intenção.</span>
            </h1>
            <p className="hero-lead hero-load">
              Fundo de seda reage ao cursor, cartões viram ao clique e um botão foge de você.
              Tudo saiu das pastas do kit: componentes, skills de motion e demos reais.
            </p>
            <div className="hero-actions hero-load">
              <Magnet padding={90} magnetStrength={2.4} disabled={reducedMotion}>
                <a className="button button-primary" href="#kit">Explorar o kit</a>
              </Magnet>
              <a className="button button-ghost" href="#brincar">Ir direto ao jogo</a>
            </div>
            <ul className="hero-chips" aria-label="Números do kit">
              <li className="hero-chip"><strong>241</strong><span>componentes</span></li>
              <li className="hero-chip"><strong>4</strong><span>variantes</span></li>
              <li className="hero-chip"><strong>GSAP</strong><span>scroll + timeline</span></li>
              <li className="hero-chip"><strong>3D</strong><span>img2threejs</span></li>
            </ul>
          </div>
          <div className="hero-badge" aria-hidden="true">
            <CircularText
              text="MENOCARE·UI·KIT ✦ H7-KIT ✦ DO ZERO ✦ "
              spinDuration={20}
              onHover="speedUp"
              size={128}
              fontSize={13}
              fontWeight={700}
            />
          </div>
          <p className="scroll-hint" aria-hidden="true">role ↓</p>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {Array.from({ length: 2 }).map((_, dup) => (
              <span key={dup} className="marquee-group">
                Silk ✦ DodgeField ✦ ParticleRays ✦ NeonGlyphs ✦ TiltedCard ✦ GSAP ScrollTrigger ✦ DM Sans ✦ Instrument Serif ✦&nbsp;
              </span>
            ))}
          </div>
        </div>

        <section className="section" id="kit" aria-labelledby="kit-title">
          <div className="section-inner">
            <p className="eyebrow reveal"><span className="eyebrow-dot" /> biblioteca/componentes</p>
            <h2 id="kit-title" className="reveal">Clique nos cartões. Eles <em>viram</em>.</h2>
            <p className="section-lead reveal">
              Três categorias do React Bits dentro do kit, montadas como TiltedCard:
              frente bonita, verso útil. É assim que se escolhe componente sem empilhar efeito.
            </p>
            <div className="cards-row reveal">
              {CARDS.map((card) => (
                <TiltedCard
                  key={card.tag}
                  imageWidth="300px"
                  imageHeight="215px"
                  containerWidth="300px"
                  containerHeight="250px"
                  showTooltip={false}
                  displayOverlayContent
                  overlayContent={(
                    <div className={`tc-face ${card.tone}`}>
                      <small>{card.tag}</small>
                      <h3>{card.title}</h3>
                      <p>{card.front}</p>
                      <span className="tc-hint">clique para virar ↻</span>
                    </div>
                  )}
                  backContent={(
                    <div className={`tc-face ${card.tone} tc-back`}>
                      <small>Por dentro</small>
                      <p>{card.back}</p>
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

        <section className="section lab-section" id="laboratorio" aria-labelledby="lab-title">
          <div className="lab-stage" aria-hidden="true">
            <Suspense fallback={null}>
              <ParticleRays
                color="#a887c1"
                particleColor="#ead1cf"
                intensity={0.85}
                spread={0.98}
                length={1}
                originX={0.5}
                angle={0}
                rayCount={12}
                particleCount={7000}
                particleSize={1}
                speed={reducedMotion ? 0 : 0.3}
                sparkle={0.55}
                hoverRadius={0.12}
                rippleStrength={0.34}
                rippleSpeed={0.7}
                intro={!reducedMotion}
                introDuration={2}
              />
            </Suspense>
            <Suspense fallback={null}>
              <NeonGlyphs
                colors={['#e8daef', '#dfb4bc', '#b7a0cc']}
                characters="KITLAB"
                cellSize={19}
                depth={10}
                tilt={22}
                speed={reducedMotion ? 0 : 0.1}
                density={0.12}
                trails={0.14}
                glow={0.5}
                flicker={0.1}
                scramble={0.02}
                brightness={0.72}
                fade={0.78}
                aberration={0.04}
                opacity={0.7}
                intro={!reducedMotion}
                mouseInteraction={!reducedMotion}
                burstOnClick={!reducedMotion}
                paused={reducedMotion}
                dpr={1}
              />
            </Suspense>
          </div>
          <div className="section-inner lab-copy">
            <p className="eyebrow eyebrow-light reveal"><span className="eyebrow-dot" /> Laboratório</p>
            <h2 id="lab-title" className="reveal">Partículas atrás, <em>conteúdo</em> na frente.</h2>
            <p className="section-lead reveal">
              A camada de fundo é só atmosfera: raios e glifos em baixa presença.
              O texto continua legível e, com movimento reduzido ligado, tudo para.
            </p>
            <a className="text-link reveal" href="https://github.com/Menocare-Saude/menocare-ui-kit/blob/main/docs/FONTES-E-PREVIEW.md" target="_blank" rel="noreferrer">
              Ver previews e fontes no repo →
            </a>
          </div>
        </section>

        <section className="section play-section" id="brincar" aria-labelledby="play-title">
          <div className="section-inner narrow">
            <p className="eyebrow reveal"><span className="eyebrow-dot" /> Micro · DodgeField</p>
            <h2 id="play-title" className="reveal">Tente pegar <em>o botão</em>.</h2>
            <p className="section-lead reveal">
              Ele foge algumas vezes, cansa e desiste. No celular, toque para seguir o jogo.
            </p>
            <ClickSpark sparkColor="#E07A5F" sparkSize={10} sparkRadius={20} sparkCount={9} duration={550}>
            <div className="play-box reveal">
              <DodgeField
                className="play-field"
                fieldHeight={120}
                reach={30}
                radius={120}
                patience={3}
                fleeDuration={170}
                returnDuration={680}
                returnBounce={0.04}
                axis="x"
                inkColor="#402768"
                contrastColor="#ffffff"
                onCatch={() => setCaught(true)}
              >
                {({ dodges, gave, caught: fieldCaught }) => (
                  <button className="play-button" type="button">
                    {fieldCaught || caught ? 'Você me encontrou ✦' : gave ? 'Tá, pode vir' : dodges ? 'Quase lá…' : 'Me encontre'}
                  </button>
                )}
              </DodgeField>
              <p className="play-status" aria-live="polite">
                {caught ? 'Pegou! É assim que o kit transforma um clique em pequena história.' : 'O botão de verdade da página nunca foge. Este é só o playground.'}
              </p>
            </div>
            </ClickSpark>
          </div>
        </section>

        <section className="section mais-section" id="mais" aria-labelledby="mais-title">
          <div className="aurora-band" aria-hidden="true">
            <Suspense fallback={null}>
              <Aurora
                colorStops={['#64428c', '#C85D42', '#8a5aa8', '#E07A5F']}
                amplitude={1.15}
                blend={0.55}
                speed={reducedMotion ? 0 : 0.65}
                height={0.55}
                glow={0.5}
                mouseInteraction={!reducedMotion}
                intro={!reducedMotion}
                paused={reducedMotion}
                dpr={1.1}
              />
            </Suspense>
          </div>
          <div className="section-inner">
            <p className="eyebrow reveal"><span className="eyebrow-dot" /> Peças que ainda não tinham aparecido</p>
            <BlurText
              text="Aurora, brilho e texto que entra desfocado"
              className="blur-h2"
              delay={55}
              animateBy="words"
              direction="top"
              threshold={0.2}
              rootMargin="0px 0px -10% 0px"
            />
            <p className="section-lead reveal">
              Nesta rodada entraram Aurora (fundo), ClickSpark (clique no playground),
              Magnet (no botão principal do hero), CircularText (selo giratório) e SpotlightCard (abaixo).
              Mesma regra de sempre: um herói por vez.
            </p>
            <div className="mais-grid reveal">
              <SpotlightCard className="spot-card" theme="light" spotlightColor="rgba(100, 66, 140, 0.22)" intensity={0.22}>
                <small>Animations · Magnet</small>
                <h3>O botão vem até você</h3>
                <p>No hero, o CTA principal puxa levemente na direção do cursor. Passe perto e sinta.</p>
              </SpotlightCard>
              <SpotlightCard className="spot-card" theme="light" spotlightColor="rgba(200, 93, 66, 0.22)" intensity={0.22}>
                <small>Animations · ClickSpark</small>
                <h3>Clique vira faísca</h3>
                <p>No playground, cada clique solta um estalo curto. Feedback claro, sem poluir.</p>
              </SpotlightCard>
              <SpotlightCard className="spot-card" theme="light" spotlightColor="rgba(47, 125, 94, 0.2)" intensity={0.22}>
                <small>TextAnimations · CircularText</small>
                <h3>Selo que gira</h3>
                <p>O carimbo circular no hero usa CircularText. Passe o mouse e ele acelera.</p>
              </SpotlightCard>
            </div>
          </div>
        </section>

        <section className="section type-section" id="fontes" aria-labelledby="type-title">
          <div className="section-inner">
            <p className="eyebrow reveal"><span className="eyebrow-dot" /> Fontes do kit</p>
            <h2 id="type-title" className="reveal">Três vozes, <em>um sistema</em>.</h2>
            <div className="type-grid">
              <article className="type-card reveal">
                <small>DM Sans · títulos</small>
                <p className="type-dm">Claro, direto, sem pose.</p>
                <span>AaBbCc 0123456789</span>
              </article>
              <article className="type-card reveal">
                <small>Instrument Serif · destaque</small>
                <p className="type-serif">Elegância em uma palavra.</p>
                <span>AaBbCc 0123456789</span>
              </article>
              <article className="type-card reveal">
                <small>Inter · interface</small>
                <p className="type-inter">Legível em qualquer tamanho de tela.</p>
                <span>AaBbCc 0123456789</span>
              </article>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p><strong>site-do-zero</strong> · construído do zero a partir do <a href="https://github.com/Menocare-Saude/menocare-ui-kit" target="_blank" rel="noreferrer">menocare-ui-kit</a></p>
        <p className="footer-note">Componentes React Bits sob MIT + Commons Clause: use em produtos, não redistribua como pacote.</p>
      </footer>
    </div>
  );
}

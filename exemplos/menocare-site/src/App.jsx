import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import DodgeField from './components/DodgeField.jsx';
import './App.css';

const Silk = lazy(() => import('./components/Silk.jsx'));
const FluidGlass = lazy(() => import('./components/FluidGlass.jsx'));
const ParticleRays = lazy(() => import('./components/ParticleRays.jsx'));
const NeonGlyphs = lazy(() => import('./components/NeonGlyphs.jsx'));

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PRODUCTS = [
  {
    name: 'Original',
    detail: 'Laranja moro, vitaminas A e C e zinco',
    image: 'https://menocare.com.br/cdn/shop/t/31/assets/mc-pote-original.webp?v=109531676500971968671795381726',
    alt: 'Pote Menocare Original',
    href: 'https://menocare.com.br/products/menocare',
    tone: 'original',
  },
  {
    name: 'Intensa',
    detail: 'Sete ativos selecionados',
    image: '/images/intensa-product.png',
    alt: 'Pote Menocare Intensa',
    href: 'https://menocare.com.br/products/menocare-intensa?view=mc-intensa',
    tone: 'intensa',
  },
  {
    name: 'Íntima',
    detail: 'Cranberry, vitaminas A e C e zinco',
    image: 'https://menocare.com.br/cdn/shop/t/31/assets/mc-pote-intima.webp?v=109628235459762151081795381726',
    alt: 'Pote Menocare Íntima',
    href: 'https://menocare.com.br/products/menocare-intima?view=mc-intima',
    tone: 'intima',
  },
  {
    name: 'Serena',
    detail: 'L-triptofano e vitaminas B3 e B6',
    image: 'https://menocare.com.br/cdn/shop/t/31/assets/mc-pote-serena.webp?v=164086777995736263181795381726',
    alt: 'Pote Menocare Serena',
    href: 'https://menocare.com.br/products/menocare-serena?view=mc-serena',
    tone: 'serena',
  },
];

const PERKS = [
  { title: 'Frete grátis', detail: 'Acima de R$ 200', icon: 'delivery' },
  { title: 'Até 6x', detail: 'No cartão', icon: 'card' },
  { title: 'Garantia de 7 dias', detail: 'Compre com tranquilidade', icon: 'check' },
  { title: 'Atendimento próximo', detail: 'Tire suas dúvidas no WhatsApp', icon: 'chat' },
];

const QUESTIONS = [
  {
    question: 'A Menocare é um medicamento?',
    answer: 'Não. São suplementos alimentares em cápsulas e não substituem nenhum tratamento nem a orientação de médico ou nutricionista.',
  },
  {
    question: 'Qual linha escolher?',
    answer: 'Cada linha tem a sua fórmula e o seu pote: Original, Intensa, Íntima e Serena. Veja os ingredientes na página de cada produto e, se tiver dúvida, chame a gente no WhatsApp.',
  },
  {
    question: 'Vocês entregam para todo o Brasil?',
    answer: 'Sim. A entrega é para todo o Brasil, com frete grátis em compras acima de R$ 200.',
  },
  {
    question: 'Posso tomar mais de um produto?',
    answer: 'Converse com seu médico ou nutricionista antes de combinar suplementos e siga sempre a recomendação de uso da embalagem.',
  },
];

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

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
      <path d="M4 10h11m-4-4 4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PerkIcon({ type }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const paths = {
    delivery: <><path d="M2.5 5.5h10v8h-10z" /><path d="M12.5 8h3l2 2v3.5h-5z" /><circle cx="6" cy="15" r="1.5" /><circle cx="15" cy="15" r="1.5" /></>,
    card: <><rect x="2.5" y="4" width="15" height="12" rx="2" /><path d="M2.5 8h15M5.5 12.5h3" /></>,
    check: <><circle cx="10" cy="10" r="7.5" /><path d="m6.5 10 2.2 2.2 4.8-4.8" /></>,
    chat: <><path d="M3 4.5h14v10H9l-4 2v-2H3z" /><path d="M6.5 8h7M6.5 11h4" /></>,
  };
  return <svg viewBox="0 0 20 20" width="22" height="22" aria-hidden="true" {...common}>{paths[type]}</svg>;
}

function LazyEffect({ className, children }) {
  const mountRef = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const node = mountRef.current;
    if (!node) return undefined;
    if (!('IntersectionObserver' in window)) {
      setReady(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setReady(true);
      observer.disconnect();
    }, { rootMargin: '180px' });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={className} ref={mountRef}>
      {ready ? <Suspense fallback={null}>{children}</Suspense> : null}
    </div>
  );
}

export default function App() {
  const root = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dodgeCaught, setDodgeCaught] = useState(false);

  useGSAP(() => {
    if (reducedMotion) return;

    const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
    intro
      .from('.hero-copy > *', { y: 18, autoAlpha: 0, duration: 0.65, stagger: 0.09 })
      .from('.hero-art', { y: 14, autoAlpha: 0, duration: 0.75 }, '-=0.52');

    gsap.utils.toArray('.reveal-on-scroll', root.current).forEach((element) => {
      gsap.fromTo(element,
        { y: 16, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.65,
          ease: 'power2.out',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true },
        },
      );
    });
  }, { scope: root, dependencies: [reducedMotion], revertOnUpdate: true });

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell" ref={root}>
      <a className="skip-link" href="#main">Pular para o conteúdo</a>

      <div className="announcement" role="note">
        <span>Frete grátis acima de R$ 200</span>
        <span className="announcement-divider" aria-hidden="true">·</span>
        <span>Até 6x no cartão</span>
      </div>

      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#inicio" aria-label="Menocare, início" onClick={closeMenu}>
            <img src="https://menocare.com.br/cdn/shop/files/Inserir_um_titulo_4.png?v=1792672877&width=140" alt="Menocare" />
          </a>

          <button
            className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span /><span />
          </button>

          <nav id="primary-navigation" className={`navigation${menuOpen ? ' is-open' : ''}`} aria-label="Principal">
            <a href="#linhas" onClick={closeMenu}>Produtos</a>
            <a href="#historia" onClick={closeMenu}>Sobre nós</a>
            <a href="#duvidas" onClick={closeMenu}>Dúvidas</a>
            <a className="nav-cta" href="https://menocare.com.br/products/menocare">Conhecer a linha <ArrowIcon /></a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="inicio" aria-labelledby="hero-title">
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="eyebrow"><span className="eyebrow-dot" />Cuidado que acompanha você</p>
              <h1 id="hero-title">Uma nova fase,<br />um novo jeito de <span>se cuidar</span></h1>
              <p className="hero-lead">Suplementos alimentares em cápsulas, pensados para a sua rotina de cuidado.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#linhas">Conhecer a linha <ArrowIcon /></a>
                <a className="text-link" href="https://menocare.com.br/products/menocare-intensa?view=mc-intensa">Ver Intensa</a>
              </div>
              <p className="hero-caption">Sem julgamentos, sem pressa e com respeito pelo seu tempo.</p>
            </div>

            <div className="hero-art" aria-label="Destaque do suplemento Menocare Intensa">
              <div className="hero-silk" aria-hidden="true">
                <Suspense fallback={null}>
                  <Silk
                    color="#563679"
                    sheenColor="#e4d9ee"
                    speed={reducedMotion ? 0 : 0.55}
                    scale={1.05}
                    rotation={0.04}
                    sheen={0.14}
                    depth={0.25}
                    glow={0.04}
                    noiseIntensity={0.18}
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
              <div className="hero-art-label">Linha Intensa</div>
              <div className="hero-art-count">60 cápsulas</div>
              <img className="hero-product" src="/images/intensa-product.png" alt="Pote branco da linha Menocare Intensa" />
              <div className="hero-art-footer">
                <span>Intensa</span>
                <span>Sete ativos selecionados</span>
              </div>
            </div>
          </div>
        </section>

        <section className="perks" aria-label="Condições de compra e atendimento">
          <div className="perks-inner">
            {PERKS.map((perk) => (
              <div className="perk" key={perk.title}>
                <span className="perk-icon"><PerkIcon type={perk.icon} /></span>
                <span className="perk-copy"><strong>{perk.title}</strong><small>{perk.detail}</small></span>
              </div>
            ))}
          </div>
        </section>

        <section className="products-section section" id="linhas" aria-labelledby="products-title">
          <div className="section-heading reveal-on-scroll">
            <p className="eyebrow"><span className="eyebrow-dot" />Nossa linha</p>
            <div className="section-heading-row">
              <h2 id="products-title">Escolha o seu cuidado</h2>
              <p>Quatro linhas, uma cápsula por dia de cuidado. Cada uma com a sua cor e a sua fórmula.</p>
            </div>
          </div>

          <div className="product-grid">
            {PRODUCTS.map((product) => (
              <article className={`product-card product-card--${product.tone} reveal-on-scroll`} key={product.name}>
                <a className="product-card-link" href={product.href} aria-label={`Conhecer Menocare ${product.name}`}>
                  <div className="product-image-wrap">
                    <img src={product.image} alt={product.alt} loading="lazy" />
                  </div>
                  <div className="product-info">
                    <div className="product-name-row">
                      <h3>{product.name}</h3>
                      <span className="product-arrow" aria-hidden="true"><ArrowIcon /></span>
                    </div>
                    <p>{product.detail}</p>
                    <div className="product-price-row">
                      <strong>R$ 149,90</strong>
                      <span>ou até 6x de R$ 24,98</span>
                    </div>
                  </div>
                </a>
              </article>
            ))}
          </div>
          <p className="product-footnote">Consulte os ingredientes e as recomendações de uso na página de cada produto.</p>
        </section>

        <section className="ritual-section section" aria-labelledby="ritual-title">
          <div className="ritual-panel">
            <div className="ritual-copy reveal-on-scroll">
              <p className="eyebrow eyebrow-on-dark"><span className="eyebrow-dot" />No seu tempo</p>
              <h2 id="ritual-title">Cuidar de si também pode ser um ritual</h2>
              <p>Sem pressa e sem uma fórmula para todas. Conheça cada linha e encontre a que conversa com a sua rotina.</p>
              <a className="ritual-link" href="#historia">Conheça a história Menocare <ArrowIcon /></a>
            </div>

            <div className="ritual-stage" aria-label="Destaque visual interativo da linha Intensa">
              <LazyEffect className="ritual-rays-layer" aria-hidden="true">
                <ParticleRays
                  color="#a887c1"
                  particleColor="#ead1cf"
                  intensity={0.88}
                  spread={0.98}
                  length={1}
                  originX={0.5}
                  angle={0}
                  rayCount={12}
                  particleCount={7800}
                  particleSize={1}
                  speed={reducedMotion ? 0 : 0.32}
                  sparkle={0.58}
                  hoverRadius={0.12}
                  rippleStrength={0.36}
                  rippleSpeed={0.72}
                  intro={!reducedMotion}
                  introDuration={2.1}
                />
              </LazyEffect>
              <LazyEffect className="ritual-glyph-layer" aria-hidden="true">
                <NeonGlyphs
                  colors={['#e8daef', '#dfb4bc', '#b7a0cc']}
                  characters="MEN0CARE"
                  cellSize={19}
                  depth={10}
                  tilt={22}
                  speed={reducedMotion ? 0 : 0.1}
                  density={0.12}
                  trails={0.14}
                  glow={0.52}
                  flicker={0.1}
                  scramble={0.02}
                  brightness={0.75}
                  fade={0.78}
                  aberration={0.04}
                  opacity={0.74}
                  intro={!reducedMotion}
                  mouseInteraction={!reducedMotion}
                  burstOnClick={!reducedMotion}
                  paused={reducedMotion}
                  dpr={1}
                />
              </LazyEffect>
              <LazyEffect className="ritual-glass-layer">
                <FluidGlass
                  text=""
                  src="/images/intensa-product.png"
                  fit="contain"
                  shape="lens"
                  shapes={['lens', 'blob']}
                  size={260}
                  refraction={0.46}
                  dispersion={0.08}
                  reflection={0.55}
                  frost={0.22}
                  color="#f4edf7"
                  tint={0.18}
                  shadow={0.3}
                  elevation={0.18}
                  interaction="follow"
                  smoothness={0.8}
                  wobble={0.16}
                  spin={0.06}
                  idle={!reducedMotion}
                  morphOnClick={!reducedMotion}
                  intro={!reducedMotion}
                  maxDevicePixelRatio={1}
                >
                  <button className="ritual-glass-button" type="button" aria-label="Mudar o formato da lente de vidro">
                    Toque para mudar a forma
                  </button>
                </FluidGlass>
              </LazyEffect>
              <span className="ritual-product-caption">Linha Intensa · 60 cápsulas</span>
            </div>
          </div>
        </section>

        <section className="story-section section" id="historia" aria-labelledby="story-title">
          <div className="story-inner">
            <div className="story-photo reveal-on-scroll">
              <img src="https://menocare.com.br/cdn/shop/t/31/assets/mc-ld-w-orla.webp?v=98484606319620398021795381726" alt="Mulher sorrindo durante um momento ao ar livre" loading="lazy" />
              <span className="photo-caption">Uma nova fase, no seu tempo</span>
            </div>
            <div className="story-copy reveal-on-scroll">
              <p className="eyebrow"><span className="eyebrow-dot" />Nossa história</p>
              <h2 id="story-title">A mulher continua sendo quem é.</h2>
              <p className="story-lead">A vida de uma mulher é feita de transformações. Cada fase carrega suas descobertas, seus desafios e novas maneiras de enxergar a si mesma.</p>
              <p>Acreditamos que envelhecer é também florescer, e que o cuidado deve acompanhar cada mudança, respeitando a individualidade, o tempo e a história de cada mulher.</p>
              <div className="values-list">
                <div><strong>Acolhimento</strong><span>Uma comunicação sem julgamentos, que respeita o tempo de cada mulher.</span></div>
                <div><strong>Informação</strong><span>Conteúdo claro para decidir com mais segurança e autonomia.</span></div>
                <div><strong>Autocuidado</strong><span>Pequenos rituais que cabem na rotina, do seu jeito.</span></div>
              </div>
              <div className="story-interaction">
                <p className="story-interaction-title">Um convite para você</p>
                <DodgeField
                  className="story-dodge-field"
                  fieldHeight={88}
                  reach={26}
                  radius={112}
                  patience={3}
                  fleeDuration={170}
                  returnDuration={680}
                  returnBounce={0.04}
                  axis="x"
                  inkColor="#402768"
                  contrastColor="#ffffff"
                  onCatch={() => setDodgeCaught(true)}
                >
                  {({ dodges, gave, caught }) => (
                    <button className="story-dodge-button" type="button">
                      {caught || dodgeCaught ? 'Você me encontrou' : gave ? 'Pode vir' : dodges ? 'Quase lá' : 'Me encontre'}
                    </button>
                  )}
                </DodgeField>
                <p className="story-interaction-copy" aria-live="polite">
                  {dodgeCaught
                    ? 'Encontrou. Agora, descubra qual linha combina com você.'
                    : 'No computador, passe o cursor pela cápsula. No celular, toque para seguir.'}
                </p>
                <a className="story-interaction-link" href="#linhas">Explorar as linhas <ArrowIcon /></a>
              </div>
            </div>
          </div>
        </section>

        <section className="faq-section section" id="duvidas" aria-labelledby="faq-title">
          <div className="faq-inner">
            <div className="faq-heading reveal-on-scroll">
              <p className="eyebrow"><span className="eyebrow-dot" />Dúvidas</p>
              <h2 id="faq-title">Perguntas frequentes</h2>
              <a className="text-link" href="https://wa.me/5545998413782">Fale com a gente no WhatsApp <ArrowIcon /></a>
            </div>
            <div className="faq-list reveal-on-scroll">
              {QUESTIONS.map((item) => (
                <details className="faq-item" key={item.question}>
                  <summary>{item.question}<span aria-hidden="true">+</span></summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-top">
            <a className="footer-brand" href="#inicio">Menocare</a>
            <p>Uma nova fase, um novo jeito de se cuidar.</p>
            <a className="back-to-top" href="#inicio">Voltar ao topo ↑</a>
          </div>
          <div className="footer-bottom">
            <p>contato@usemenocare.com.br · (45) 99841-3782</p>
            <p>Suplemento alimentar. Este produto não é um medicamento. Não exceder a recomendação diária de consumo indicada na embalagem. Mantenha fora do alcance de crianças. Consulte um profissional de saúde antes de iniciar o uso.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

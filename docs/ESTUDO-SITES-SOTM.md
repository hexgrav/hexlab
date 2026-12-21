# Estudo: Awwwards Sites of the Month (lista)

Varredura automática (título/descrição/sinais de stack no HTML). Use como mapa do que estudar; confirme no DevTools do site.

| Site | Sinais de stack | Padrão para replicar |
|---|---|---|
| [Grids](https://grids.obys.agency/) | Next.js | Next.js |
| [Santioni Spirits](https://santionispirits.com/) | Lottie | motion vetorial |
| [Why Zero](https://why.zero.university/) | WebGL | cena 3D/WebGL |
| [ERA Residence](https://www.era-residence.com/) | Three.js/WebGL, Lenis, Barba, Next.js, Webflow | cena 3D/WebGL, scroll suave, transição de página, Next.js, base Webflow |
| [Lama Lama](https://lamalama.com/) | WebGL, Next.js | cena 3D/WebGL, Next.js |
| [Son Daven](https://sondaven.com/en) | Three.js/WebGL, Lenis, Barba, Next.js, Webflow | cena 3D/WebGL, scroll suave, transição de página, Next.js, base Webflow |
| [Floema](https://www.floema.com/en) | Nuxt | Vue/Nuxt |
| [Oryzo AI](https://oryzo.ai) | Three.js/WebGL | cena 3D/WebGL |
| [GQ AP Extraordinary Lab](https://www.gq.com/sponsored/story/the-extraordinary-lab) | Next.js | Next.js |
| [The Renaissance Edition](https://www.shopify.com/editions/winter2026) | Lenis, Next.js, Shopify, Spline | scroll suave, asset 3D Spline, Next.js, Shopify/editorial |
| [Bruno's Portfolio](https://bruno-simon.com) | Three.js/WebGL, WebGL, Next.js | cena 3D/WebGL, Next.js |
| [MindMarket](https://mindmarket.com/) | Lenis, Next.js | scroll suave, Next.js |
| [Lando Norris](https://landonorris.com/) | Lenis, Next.js, Webflow | scroll suave, Next.js, base Webflow |
| [Ponpon Mania](https://ponpon-mania.com/) | WebGL, React, Nuxt | cena 3D/WebGL, Vue/Nuxt, React |
| [Terminal Industries](https://terminal-industries.com) | Lenis, Next.js, Nuxt | scroll suave, Next.js, Vue/Nuxt |
| [Cartier Watches Wonders 2025](https://cartier-waw-0225.dev.60fps.fr/) | (sem sinal claro) | editorial/visual forte |
| [Tracing Art](https://www.getty.edu/tracingart/) | Lenis, React, Next.js, Nuxt | scroll suave, Next.js, Vue/Nuxt |
| [Montfort](https://mont-fort.com/) | Three.js/WebGL, WebGL, Next.js | cena 3D/WebGL, Next.js |
| [Anime.js](https://animejs.com) | Three.js/WebGL | cena 3D/WebGL |
| [Navigate](https://nvg8.io/) | (sem sinal claro) | editorial/visual forte |
| [Siena Film Foundation](https://siena.film) | Next.js, Webflow | Next.js, base Webflow |
| [Dropbox Brand](https://brand.dropbox.com/) | Lottie, Next.js, Webflow, Spline | motion vetorial, asset 3D Spline, Next.js, base Webflow |
| [Immersive Garden website](https://immersive-g.com/) | WebGL, Lenis, Lottie, React, Vue, Next.js | cena 3D/WebGL, scroll suave, motion vetorial, Next.js, Vue/Nuxt |
| [David Whyte Experience](https://davidwhyte.com/experience/) | Three.js/WebGL, Lenis | cena 3D/WebGL, scroll suave |
| [The Line Studio](https://thelinestudio.com/) | Lenis, React, Nuxt | scroll suave, Vue/Nuxt, React |
| [Kriss.ai](https://kriss.ai/) | WebGL | cena 3D/WebGL |
| [Watson](https://watson.la/) | Three.js/WebGL | cena 3D/WebGL |
| [Zentry](https://zentry.com/) | Three.js/WebGL, Lenis, React, Vue, Nuxt, Spline | cena 3D/WebGL, scroll suave, asset 3D Spline, Vue/Nuxt, React |
| [Igloo Inc](https://www.igloo.inc/) | (sem sinal claro) | editorial/visual forte |
| [Slosh Seltzer](https://sloshseltzer.com/) | (sem sinal claro) | editorial/visual forte |
| [Inkfish](https://inkfishnyc.com/) | Next.js, R3F | cena 3D/WebGL, Next.js |

## Padrões que se repetem (o que vale copiar como técnica)
- **WebGL/Three.js + scroll**: cena herói + movimento guiado por scroll (ERA, Montfort, Bruno Simon, Zentry, David Whyte, Oryzo).
- **Scroll suave (Lenis) + transições**: sensação premium mesmo sem 3D pesado (MindMarket, Terminal, Lando Norris, The Line Studio).
- **Loader + revelação**: entrada conta história antes do conteúdo (padrão Zero/Why Zero).
- **Tipografia gigante + grid editorial**: impacto sem depender de 3D (Floema, Shopify Editions, Dropbox Brand).
- **3D produto/objeto**: um objeto central bem feito (Bruno Simon, Zentry, Ponpon Mania).
- **Performance/a11y**: reduced-motion, lazy-load de cena, pixel ratio limitado, fallback mobile.

## Receita replicável (HexCorp/Menocare)
1. Hero 2D forte (tipografia + CTA).
2. Loader curto.
3. Uma cena Three.js (1 objeto/partículas) reagindo a mouse/scroll.
4. 2-3 seções de scroll-story (GSAP).
5. Prova + CTA. 6. Reduced-motion + mobile + build.
import './styles/index.css';

import { initLenisBridge } from './lib/lenisBridge.js';
import { ScrollTrigger } from './lib/motion.js';
import { initPetalScene } from './three/petalScene.js';
import { initHero } from './sections/hero.js';
import { initManifesto } from './sections/manifesto.js';
import { initMenu } from './sections/menu.js';
import { initChef } from './sections/chef.js';
import { initGallery } from './sections/gallery.js';
import { initReservations } from './sections/reservations.js';
import { initFooter } from './sections/footer.js';

initLenisBridge();

const canvas = document.querySelector('#petal-canvas');
if (canvas) initPetalScene(canvas);

initHero();
initManifesto();
initMenu();
initChef();
initGallery();
initReservations();
initFooter();

document.fonts.ready.then(() => ScrollTrigger.refresh());
window.addEventListener('load', () => ScrollTrigger.refresh());

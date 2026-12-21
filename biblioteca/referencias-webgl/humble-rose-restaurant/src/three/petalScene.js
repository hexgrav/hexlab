import * as THREE from 'three';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/motion.js';
import { createPetalGeometry, createPetalMaterial } from './petalGeometry.js';

const PETAL_COUNT = 70;

export function initPetalScene(canvas) {
  if (!canvas) return null;

  const reduced = prefersReducedMotion();

  const sceneWrap = canvas.parentElement;
  const getSize = () => {
    const rect = sceneWrap.getBoundingClientRect();
    return { width: rect.width, height: rect.height };
  };
  let { width, height } = getSize();

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0xfaf5ee, 5, 13);

  const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
  camera.position.set(0, 0, 6);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(width, height, false);
  renderer.setClearColor(0x000000, 0);

  scene.add(new THREE.AmbientLight(0xfaf5ee, 0.65));
  const dir = new THREE.DirectionalLight(0xc9a876, 0.9);
  dir.position.set(-3, 4, 4);
  scene.add(dir);

  const geometry = createPetalGeometry();
  const material = createPetalMaterial();
  const petals = new THREE.InstancedMesh(geometry, material, PETAL_COUNT);
  petals.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  scene.add(petals);

  const dummy = new THREE.Object3D();
  const data = [];

  for (let i = 0; i < PETAL_COUNT; i++) {
    data.push({
      x: (Math.random() - 0.5) * 12,
      y: Math.random() * 10 + 2,
      z: (Math.random() - 0.5) * 4 - 1,
      vy: 0.004 + Math.random() * 0.008,
      vx: (Math.random() - 0.5) * 0.003,
      rotX: Math.random() * Math.PI,
      rotY: Math.random() * Math.PI,
      rotZ: Math.random() * Math.PI,
      rotSpeed: (Math.random() - 0.5) * 0.015,
      scale: 0.35 + Math.random() * 0.55,
    });
  }

  function updateInstances(deltaT) {
    for (let i = 0; i < PETAL_COUNT; i++) {
      const p = data[i];
      if (!reduced) {
        p.y -= p.vy * deltaT;
        p.x += p.vx * deltaT;
        p.rotZ += p.rotSpeed * deltaT;
        if (p.y < -5) {
          p.y = 6 + Math.random() * 4;
          p.x = (Math.random() - 0.5) * 12;
        }
      }
      dummy.position.set(p.x, p.y, p.z);
      dummy.rotation.set(p.rotX, p.rotY, p.rotZ);
      dummy.scale.setScalar(p.scale);
      dummy.updateMatrix();
      petals.setMatrixAt(i, dummy.matrix);
    }
    petals.instanceMatrix.needsUpdate = true;
  }

  let lastTime = 0;
  const tickerCallback = (time) => {
    const t = time * 60;
    const delta = lastTime ? Math.min(3, t - lastTime) : 1;
    lastTime = t;
    updateInstances(delta);
    renderer.render(scene, camera);
  };

  if (reduced) {
    updateInstances(0);
    renderer.render(scene, camera);
  } else {
    gsap.ticker.add(tickerCallback);

    ScrollTrigger.create({
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
      onUpdate: (self) => {
        camera.position.z = 6 + self.progress * 3;
        petals.rotation.y = self.progress * 0.4;
        material.opacity = 0.92 - self.progress * 0.4;
      },
    });
  }

  const resizeObserver = new ResizeObserver(() => {
    const size = getSize();
    width = size.width;
    height = size.height;
    if (width === 0 || height === 0) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    ScrollTrigger.refresh();
  });
  resizeObserver.observe(sceneWrap);

  function destroy() {
    if (!reduced) gsap.ticker.remove(tickerCallback);
    resizeObserver.disconnect();
    scene.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach((m) => m.dispose());
      }
    });
    renderer.dispose();
  }

  window.addEventListener('beforeunload', destroy);

  return { scene, camera, renderer, destroy };
}

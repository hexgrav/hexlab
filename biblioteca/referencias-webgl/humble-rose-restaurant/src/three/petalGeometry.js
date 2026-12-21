import * as THREE from 'three';

export function createPetalGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(0.18, 0.08, 0.22, 0.28, 0.12, 0.5);
  shape.bezierCurveTo(0.06, 0.62, 0, 0.7, 0, 0.78);
  shape.bezierCurveTo(0, 0.7, -0.06, 0.62, -0.12, 0.5);
  shape.bezierCurveTo(-0.22, 0.28, -0.18, 0.08, 0, 0);

  const geo = new THREE.ShapeGeometry(shape, 12);
  geo.translate(0, -0.4, 0);
  geo.scale(1.4, 1.4, 1);
  return geo;
}

export function createPetalMaterial() {
  return new THREE.MeshStandardMaterial({
    color: 0xe8b4a8,
    roughness: 0.85,
    metalness: 0.0,
    transparent: true,
    opacity: 0.92,
    side: THREE.DoubleSide,
  });
}

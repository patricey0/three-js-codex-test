import * as THREE from 'three';

export interface LightingRig {
  sun: THREE.DirectionalLight;
  ambient: THREE.AmbientLight;
}

export function createLighting(scene: THREE.Scene): LightingRig {
  const ambient = new THREE.AmbientLight('#9aa7d1', 0.45);
  const sun = new THREE.DirectionalLight('#F4E8C1', 1.35);
  sun.position.set(28, 42, 14);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -35;
  sun.shadow.camera.right = 35;
  sun.shadow.camera.top = 35;
  sun.shadow.camera.bottom = -35;

  scene.add(ambient, sun);
  return { sun, ambient };
}

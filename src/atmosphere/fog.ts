import * as THREE from 'three';

export function createFog(): THREE.FogExp2 {
  return new THREE.FogExp2('#9B8EC4', 0.022);
}

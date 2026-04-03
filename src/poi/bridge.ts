import * as THREE from 'three';
import waterSource from '../shaders/water.glsl?raw';
import { getTerrainHeight } from '../terrain/ground';

export function createBridge(): { group: THREE.Group; update: (t: number) => void } {
  const group = new THREE.Group();
  const baseX = 7;
  const baseZ = 10;
  const baseY = getTerrainHeight(baseX, baseZ);

  const deck = new THREE.Mesh(
    new THREE.BoxGeometry(4, 0.3, 1.8),
    new THREE.MeshStandardMaterial({ color: '#7a4b2a', roughness: 0.9 }),
  );
  deck.position.set(baseX, baseY + 0.8, baseZ);
  deck.castShadow = true;

  const uniforms = {
    uTime: { value: 0 },
    uShallow: { value: new THREE.Color('#6EAEC6') },
    uDeep: { value: new THREE.Color('#275b7a') },
  };

  const water = new THREE.Mesh(
    new THREE.PlaneGeometry(7, 2.4, 1, 1),
    new THREE.ShaderMaterial({
      uniforms,
      vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `uniform float uTime; uniform vec3 uShallow; uniform vec3 uDeep; varying vec2 vUv; ${waterSource} void main(){ vec3 c = waterColor(vUv); gl_FragColor = vec4(c,0.95);} `,
      transparent: true,
    }),
  );
  water.rotation.x = -Math.PI / 2;
  water.position.set(baseX, baseY + 0.18, baseZ);

  group.add(water, deck);
  return { group, update: (t: number) => { uniforms.uTime.value = t * 0.001; } };
}

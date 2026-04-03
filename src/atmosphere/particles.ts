import * as THREE from 'three';

const COUNT = 380;

export function createParticles(): { points: THREE.Points; update: (time: number) => void } {
  const geo = new THREE.BufferGeometry();
  const positions = new Float32Array(COUNT * 3);
  const seeds = new Float32Array(COUNT);

  for (let i = 0; i < COUNT; i += 1) {
    positions[i * 3] = (Math.random() - 0.5) * 56;
    positions[i * 3 + 1] = 0.8 + Math.random() * 9;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 56;
    seeds[i] = Math.random() * Math.PI * 2;
  }

  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const mat = new THREE.PointsMaterial({
    color: '#F4E8C1',
    size: 0.12,
    transparent: true,
    opacity: 0.8,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const points = new THREE.Points(geo, mat);

  function update(time: number): void {
    const pos = geo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < COUNT; i += 1) {
      const baseY = positions[i * 3 + 1];
      pos.setY(i, baseY + Math.sin(time * 0.001 + seeds[i]) * 0.25);
      pos.setX(i, positions[i * 3] + Math.cos(time * 0.0007 + seeds[i]) * 0.06);
    }
    pos.needsUpdate = true;
  }

  return { points, update };
}

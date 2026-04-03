import * as THREE from 'three';
import { getTerrainHeight } from '../terrain/ground';

export function createPlayer(): { mesh: THREE.Mesh; moveTo: (p: THREE.Vector3) => void; update: (time: number) => void } {
  const mesh = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.35, 0.8, 4, 8),
    new THREE.MeshStandardMaterial({ color: '#e6e0f6', roughness: 0.6, metalness: 0.1 }),
  );
  let target = new THREE.Vector3(0, 0, 0);
  mesh.castShadow = true;

  const moveTo = (p: THREE.Vector3): void => {
    target = p.clone();
  };

  const update = (time: number): void => {
    const y = getTerrainHeight(mesh.position.x, mesh.position.z);
    mesh.position.y = y + 0.8 + Math.sin(time * 0.002) * 0.05;
    mesh.position.lerp(new THREE.Vector3(target.x, mesh.position.y, target.z), 0.02);
  };

  return { mesh, moveTo, update };
}

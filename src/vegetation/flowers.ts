import * as THREE from 'three';
import { WORLD_SIZE, getTerrainHeight } from '../terrain/ground';

export function createFlowers(): THREE.InstancedMesh {
  const count = 380;
  const geo = new THREE.SphereGeometry(0.08, 6, 4);
  const mat = new THREE.MeshStandardMaterial({ color: '#d7d2f6', emissive: '#444466', emissiveIntensity: 0.2 });
  const mesh = new THREE.InstancedMesh(geo, mat, count);
  const dummy = new THREE.Object3D();

  for (let i = 0; i < count; i += 1) {
    const x = (Math.random() - 0.5) * WORLD_SIZE * 0.88;
    const z = (Math.random() - 0.5) * WORLD_SIZE * 0.88;
    dummy.position.set(x, getTerrainHeight(x, z) + 0.04, z);
    dummy.scale.setScalar(0.5 + Math.random() * 0.8);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  }

  mesh.instanceMatrix.needsUpdate = true;
  return mesh;
}

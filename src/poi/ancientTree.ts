import * as THREE from 'three';
import { getTerrainHeight } from '../terrain/ground';

export function createAncientTree(): THREE.Group {
  const group = new THREE.Group();
  const x = 0;
  const z = 0;
  const y = getTerrainHeight(x, z);

  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(1.3, 1.9, 11, 12),
    new THREE.MeshStandardMaterial({ color: '#5b3d2e', roughness: 0.98 }),
  );
  trunk.position.set(x, y + 5.4, z);
  trunk.castShadow = true;

  const canopy = new THREE.Mesh(
    new THREE.IcosahedronGeometry(5.8, 1),
    new THREE.MeshStandardMaterial({ color: '#3c6c34', roughness: 0.88 }),
  );
  canopy.position.set(x, y + 12, z);
  canopy.castShadow = true;

  group.add(trunk, canopy);
  return group;
}

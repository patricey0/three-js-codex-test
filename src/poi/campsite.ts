import * as THREE from 'three';
import { getTerrainHeight } from '../terrain/ground';

export function createCampsite(): THREE.Group {
  const group = new THREE.Group();
  const x = -14;
  const z = -12;
  const y = getTerrainHeight(x, z);

  const tent = new THREE.Mesh(
    new THREE.ConeGeometry(1.5, 1.7, 4),
    new THREE.MeshStandardMaterial({ color: '#7c5e44', roughness: 0.95 }),
  );
  tent.position.set(x, y + 0.9, z);
  tent.rotation.y = Math.PI / 4;
  tent.castShadow = true;

  const rockGeo = new THREE.DodecahedronGeometry(0.25, 0);
  const rockMat = new THREE.MeshStandardMaterial({ color: '#7a736e', roughness: 1 });
  for (let i = 0; i < 8; i += 1) {
    const a = (i / 8) * Math.PI * 2;
    const rock = new THREE.Mesh(rockGeo, rockMat);
    rock.position.set(x + Math.cos(a) * 1.2, y + 0.1, z + Math.sin(a) * 1.2);
    rock.scale.setScalar(0.75 + Math.random() * 0.6);
    group.add(rock);
  }

  group.add(tent);
  return group;
}

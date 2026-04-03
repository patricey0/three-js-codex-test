import * as THREE from 'three';
import { generatePoissonSamples } from '../utils/poissonDisk';
import { WORLD_SIZE, getTerrainHeight } from '../terrain/ground';

interface TreeField {
  group: THREE.Group;
  foliage: THREE.InstancedMesh;
}

const OUTER_RING = WORLD_SIZE * 0.34;

export function createTrees(): TreeField {
  const group = new THREE.Group();
  const samples = generatePoissonSamples(WORLD_SIZE, WORLD_SIZE, 2.4, 24);
  const positions = samples
    .map((s) => new THREE.Vector2(s.x - WORLD_SIZE / 2, s.y - WORLD_SIZE / 2))
    .filter((p) => p.length() > OUTER_RING || Math.random() > 0.86);

  const trunkGeo = new THREE.CylinderGeometry(0.25, 0.38, 3.8, 8);
  const trunkMat = new THREE.MeshStandardMaterial({ color: '#5C4033', roughness: 0.95 });
  const trunkMesh = new THREE.InstancedMesh(trunkGeo, trunkMat, positions.length);

  const foliageGeo = new THREE.IcosahedronGeometry(1.5, 1);
  const foliageMat = new THREE.MeshStandardMaterial({ color: '#2D5A27', roughness: 0.86 });
  const foliageMesh = new THREE.InstancedMesh(foliageGeo, foliageMat, positions.length);

  trunkMesh.castShadow = true;
  foliageMesh.castShadow = true;

  const dummy = new THREE.Object3D();

  positions.forEach((pos, i) => {
    const h = getTerrainHeight(pos.x, pos.y);
    const scale = 0.8 + Math.random() * 1.65;
    dummy.position.set(pos.x, h + 1.8 * scale, pos.y);
    dummy.scale.set(1, scale, 1);
    dummy.rotation.set((Math.random() - 0.5) * 0.12, Math.random() * Math.PI, (Math.random() - 0.5) * 0.12);
    dummy.updateMatrix();
    trunkMesh.setMatrixAt(i, dummy.matrix);

    dummy.position.set(pos.x, h + 3.8 * scale, pos.y);
    dummy.scale.setScalar(scale * (1 + Math.random() * 0.2));
    dummy.rotation.set(Math.random(), Math.random(), Math.random());
    dummy.updateMatrix();
    foliageMesh.setMatrixAt(i, dummy.matrix);
  });

  trunkMesh.instanceMatrix.needsUpdate = true;
  foliageMesh.instanceMatrix.needsUpdate = true;

  group.add(trunkMesh, foliageMesh);
  return { group, foliage: foliageMesh };
}

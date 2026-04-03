import * as THREE from 'three';
import { fractalNoise2D } from '../utils/noise';

export const WORLD_SIZE = 60;
const GROUND_SEGMENTS = 160;
const HEIGHT_AMPLITUDE = 1.8;

export function getTerrainHeight(x: number, z: number): number {
  const base = fractalNoise2D(x * 0.045, z * 0.045, 5);
  const detail = fractalNoise2D(x * 0.13, z * 0.13, 3);
  return (base - 0.5) * HEIGHT_AMPLITUDE + (detail - 0.5) * 0.35;
}

export function createGround(): THREE.Mesh {
  const geometry = new THREE.PlaneGeometry(WORLD_SIZE, WORLD_SIZE, GROUND_SEGMENTS, GROUND_SEGMENTS);
  geometry.rotateX(-Math.PI / 2);

  const pos = geometry.attributes.position as THREE.BufferAttribute;
  const color = new Float32Array(pos.count * 3);

  for (let i = 0; i < pos.count; i += 1) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const h = getTerrainHeight(x, z);
    pos.setY(i, h);

    const moss = fractalNoise2D((x + 100) * 0.09, (z + 100) * 0.09, 4);
    const grassTone = new THREE.Color('#4A7C3F');
    const earthTone = new THREE.Color('#8B6914');
    const c = earthTone.clone().lerp(grassTone, moss * 0.8 + 0.2);
    color[i * 3] = c.r;
    color[i * 3 + 1] = c.g;
    color[i * 3 + 2] = c.b;
  }

  geometry.setAttribute('color', new THREE.BufferAttribute(color, 3));
  geometry.computeVertexNormals();

  const material = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.95,
    metalness: 0.02,
  });

  const mesh = new THREE.Mesh(geometry, material);
  mesh.receiveShadow = true;
  return mesh;
}

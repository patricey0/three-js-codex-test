import * as THREE from 'three';
import { getTerrainHeight } from './ground';

export interface PathData {
  mesh: THREE.Mesh;
  centerline: THREE.Vector3[];
}

const MAIN_PATH_POINTS = [
  new THREE.Vector3(-26, 0, 24),
  new THREE.Vector3(-12, 0, 14),
  new THREE.Vector3(0, 0, 3),
  new THREE.Vector3(10, 0, -10),
  new THREE.Vector3(24, 0, -24),
];

export function createPath(): PathData {
  const curve = new THREE.CatmullRomCurve3(MAIN_PATH_POINTS);
  const points = curve.getPoints(120).map((p) => p.setY(getTerrainHeight(p.x, p.z) + 0.05));

  const left: THREE.Vector3[] = [];
  const right: THREE.Vector3[] = [];
  const width = 2.4;

  for (let i = 0; i < points.length; i += 1) {
    const p = points[i];
    const next = points[Math.min(i + 1, points.length - 1)];
    const dir = new THREE.Vector3().subVectors(next, p).setY(0).normalize();
    const normal = new THREE.Vector3(-dir.z, 0, dir.x);
    left.push(p.clone().addScaledVector(normal, width));
    right.push(p.clone().addScaledVector(normal, -width));
  }

  const verts: number[] = [];
  const cols: number[] = [];
  const base = new THREE.Color('#A0522D');
  const edge = new THREE.Color('#8B6914');

  for (let i = 0; i < left.length - 1; i += 1) {
    const a = left[i];
    const b = right[i];
    const c = left[i + 1];
    const d = right[i + 1];

    const tri = [a, b, c, b, d, c];
    for (const v of tri) {
      verts.push(v.x, v.y, v.z);
      const t = Math.random() * 0.4;
      const color = base.clone().lerp(edge, t);
      cols.push(color.r, color.g, color.b);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  geo.computeVertexNormals();

  const mesh = new THREE.Mesh(
    geo,
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 0 }),
  );
  mesh.receiveShadow = true;

  return { mesh, centerline: points };
}

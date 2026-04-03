import * as THREE from 'three';
import windSource from '../shaders/wind.glsl?raw';
import { WORLD_SIZE, getTerrainHeight } from '../terrain/ground';

const GRASS_COUNT = 1600;

function windVertexShader(): string {
  return `
  uniform float uTime;
  uniform float uAmp;
  varying float vFade;
  ${windSource}
  void main() {
    vec3 transformed = position;
    vec4 worldPos = instanceMatrix * vec4(position, 1.0);
    applyWind(transformed, worldPos.xyz);
    vFade = uv.y;
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(transformed, 1.0);
  }`;
}

export function createGrass(): { mesh: THREE.InstancedMesh; uniforms: { uTime: { value: number } } } {
  const geo = new THREE.PlaneGeometry(0.2, 1.2, 1, 4);
  geo.translate(0, 0.6, 0);
  const uniforms = { uTime: { value: 0 }, uAmp: { value: 0.09 } };

  const mat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: windVertexShader(),
    fragmentShader: `
      varying float vFade;
      void main() {
        vec3 base = mix(vec3(0.23, 0.35, 0.16), vec3(0.37, 0.56, 0.29), vFade);
        gl_FragColor = vec4(base, 0.85);
      }
    `,
    transparent: true,
    side: THREE.DoubleSide,
  });

  const mesh = new THREE.InstancedMesh(geo, mat, GRASS_COUNT);
  const dummy = new THREE.Object3D();

  for (let i = 0; i < GRASS_COUNT; i += 1) {
    const x = (Math.random() - 0.5) * WORLD_SIZE;
    const z = (Math.random() - 0.5) * WORLD_SIZE;
    const y = getTerrainHeight(x, z);
    dummy.position.set(x, y, z);
    dummy.rotation.y = Math.random() * Math.PI;
    const s = 0.8 + Math.random() * 1.4;
    dummy.scale.setScalar(s);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  }

  mesh.instanceMatrix.needsUpdate = true;
  mesh.frustumCulled = true;
  return { mesh, uniforms: { uTime: uniforms.uTime } };
}

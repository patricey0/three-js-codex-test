import * as THREE from 'three';
import glowSource from '../shaders/glow.glsl?raw';
import { getTerrainHeight } from '../terrain/ground';

function runeStoneVertex(): string {
  return `varying vec3 vNormalW; varying vec3 vViewDir; void main(){ vec4 worldPos = modelMatrix * vec4(position,1.0); vNormalW = normalize(mat3(modelMatrix) * normal); vViewDir = normalize(cameraPosition - worldPos.xyz); gl_Position = projectionMatrix * viewMatrix * worldPos; }`;
}

function runeStoneFragment(): string {
  return `uniform float uTime; uniform vec3 uBase; uniform vec3 uGlow; varying vec3 vNormalW; varying vec3 vViewDir; ${glowSource} void main(){ float fres = pow(1.0 - max(dot(normalize(vNormalW), normalize(vViewDir)), 0.0), 2.0); vec3 col = glowColor(fres); gl_FragColor = vec4(col,1.0);} `;
}

export function createRuneStone(): { mesh: THREE.Mesh; update: (t: number) => void } {
  const geo = new THREE.DodecahedronGeometry(1.2, 0);
  const uniforms = {
    uTime: { value: 0 },
    uBase: { value: new THREE.Color('#6d6a84') },
    uGlow: { value: new THREE.Color('#c8b8ff') },
  };
  const mat = new THREE.ShaderMaterial({ uniforms, vertexShader: runeStoneVertex(), fragmentShader: runeStoneFragment() });
  const mesh = new THREE.Mesh(geo, mat);
  const x = 20;
  const z = -6;
  mesh.position.set(x, getTerrainHeight(x, z) + 1.5, z);
  mesh.castShadow = true;

  return { mesh, update: (t: number) => { uniforms.uTime.value = t * 0.001; } };
}

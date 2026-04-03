import * as THREE from 'three';
import { createGround, getTerrainHeight } from './terrain/ground';
import { createPath } from './terrain/path';
import { createTrees } from './vegetation/trees';
import { createGrass } from './vegetation/grass';
import { createFlowers } from './vegetation/flowers';
import { createFog } from './atmosphere/fog';
import { createLighting } from './atmosphere/lighting';
import { createParticles } from './atmosphere/particles';
import { createGodRays } from './atmosphere/godrays';
import { createRuneStone } from './poi/runeStone';
import { createCampsite } from './poi/campsite';
import { createBridge } from './poi/bridge';
import { createAncientTree } from './poi/ancientTree';
import { CameraController } from './camera/cameraController';
import { createPlayer } from './player/player';
import { createEffects } from './postprocessing/effects';

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error('Missing app container');

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(2, window.devicePixelRatio));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
app.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color('#c8b8d8');
scene.fog = createFog();

const camera = new THREE.PerspectiveCamera(35, window.innerWidth / window.innerHeight, 0.1, 180);
const cameraController = new CameraController(camera, renderer.domElement);

const ground = createGround();
const path = createPath();
const trees = createTrees();
const grass = createGrass();
const flowers = createFlowers();
const lighting = createLighting(scene);
const particles = createParticles();
const godRays = createGodRays();
const runeStone = createRuneStone();
const campsite = createCampsite();
const bridge = createBridge();
const ancientTree = createAncientTree();
const player = createPlayer();
player.mesh.position.set(0, getTerrainHeight(0, 0) + 0.9, 0);

const poi: THREE.Object3D[] = [runeStone.mesh, campsite, bridge.group, ancientTree];

scene.add(
  ground,
  path.mesh,
  trees.group,
  grass.mesh,
  flowers,
  particles.points,
  godRays.group,
  runeStone.mesh,
  campsite,
  bridge.group,
  ancientTree,
  player.mesh,
);

const lightBeacon = new THREE.PointLight('#e8d5a3', 1.2, 14);
lightBeacon.position.copy(runeStone.mesh.position).add(new THREE.Vector3(0, 2.3, 0));
scene.add(lightBeacon);

const composer = createEffects(renderer, scene, camera);

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let hovered: THREE.Object3D | null = null;

renderer.domElement.addEventListener('pointermove', (e) => {
  pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
});

renderer.domElement.addEventListener('click', () => {
  if (hovered) {
    const world = new THREE.Vector3();
    hovered.getWorldPosition(world);
    cameraController.focusOn(world);
    player.moveTo(world);
  }
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  composer.setSize(window.innerWidth, window.innerHeight);
});

function animate(time: number): void {
  requestAnimationFrame(animate);
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(poi, true);
  hovered = hits.length > 0 ? hits[0].object : null;

  poi.forEach((p) => {
    p.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (mesh.material && 'emissiveIntensity' in mesh.material) {
        (mesh.material as THREE.MeshStandardMaterial).emissiveIntensity = hovered && hovered === obj ? 0.35 : 0;
      }
    });
  });

  cameraController.update();
  grass.uniforms.uTime.value = time * 0.001;
  particles.update(time);
  godRays.update(camera);
  runeStone.update(time);
  bridge.update(time);
  player.update(time);

  const cycle = (Math.sin(time * 0.00005) + 1) * 0.5;
  lighting.sun.color.set('#F4E8C1').lerp(new THREE.Color('#E8D5A3'), cycle);
  composer.render();
}

animate(0);

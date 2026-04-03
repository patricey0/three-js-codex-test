import * as THREE from 'three';

const MOVE_SPEED = 0.35;
const DAMPING = 0.1;
const ZOOM_MIN = 18;
const ZOOM_MAX = 52;

export class CameraController {
  private readonly keys = new Set<string>();
  private readonly target = new THREE.Vector3(0, 2, 0);
  private readonly velocity = new THREE.Vector3();
  private readonly focusTarget = new THREE.Vector3();
  private focusLerp = 0;

  public constructor(private readonly camera: THREE.PerspectiveCamera, dom: HTMLElement) {
    this.camera.position.set(22, 24, 22);
    this.camera.lookAt(this.target);

    window.addEventListener('keydown', (e) => this.keys.add(e.key.toLowerCase()));
    window.addEventListener('keyup', (e) => this.keys.delete(e.key.toLowerCase()));
    dom.addEventListener('wheel', (e) => {
      const next = THREE.MathUtils.clamp(this.camera.position.y + e.deltaY * 0.02, ZOOM_MIN, ZOOM_MAX);
      this.camera.position.y = next;
    });
  }

  public focusOn(worldPos: THREE.Vector3): void {
    this.focusTarget.copy(worldPos);
    this.focusLerp = 0.001;
  }

  public update(): void {
    const dir = new THREE.Vector3();
    if (this.keys.has('z') || this.keys.has('w') || this.keys.has('arrowup')) dir.z -= 1;
    if (this.keys.has('s') || this.keys.has('arrowdown')) dir.z += 1;
    if (this.keys.has('q') || this.keys.has('a') || this.keys.has('arrowleft')) dir.x -= 1;
    if (this.keys.has('d') || this.keys.has('arrowright')) dir.x += 1;

    if (dir.lengthSq() > 0) dir.normalize().multiplyScalar(MOVE_SPEED);
    this.velocity.lerp(dir, DAMPING);
    this.target.add(this.velocity);

    if (this.focusLerp > 0) {
      this.focusLerp = Math.min(1, this.focusLerp + 0.02);
      this.target.lerp(this.focusTarget, this.focusLerp);
      if (this.focusLerp >= 1) this.focusLerp = 0;
    }

    this.camera.position.x = this.target.x + 22;
    this.camera.position.z = this.target.z + 22;
    this.camera.lookAt(this.target.x, this.target.y, this.target.z);
  }
}

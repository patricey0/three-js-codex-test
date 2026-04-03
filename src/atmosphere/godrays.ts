import * as THREE from 'three';

export function createGodRays(): { group: THREE.Group; update: (camera: THREE.Camera) => void } {
  const group = new THREE.Group();
  const geo = new THREE.PlaneGeometry(8, 28);
  const mat = new THREE.MeshBasicMaterial({
    color: '#E8D5A3',
    transparent: true,
    opacity: 0.08,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  for (let i = 0; i < 9; i += 1) {
    const ray = new THREE.Mesh(geo, mat.clone());
    ray.position.set((Math.random() - 0.5) * 26, 12 + Math.random() * 5, (Math.random() - 0.5) * 26);
    ray.rotation.z = (Math.random() - 0.5) * 0.3;
    group.add(ray);
  }

  const update = (camera: THREE.Camera): void => {
    group.children.forEach((child) => {
      child.lookAt(camera.position);
    });
  };

  return { group, update };
}

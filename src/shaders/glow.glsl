uniform float uTime;
uniform vec3 uBase;
uniform vec3 uGlow;

vec3 glowColor(float fresnel) {
  float pulse = 0.65 + 0.35 * sin(uTime * 1.2);
  return mix(uBase, uGlow, clamp(fresnel * pulse, 0.0, 1.0));
}

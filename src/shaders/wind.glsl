uniform float uTime;
uniform float uAmp;

void applyWind(inout vec3 transformed, vec3 worldPos) {
  float sway = sin(worldPos.x * 0.45 + uTime * 0.8) * cos(worldPos.z * 0.33 + uTime * 0.55);
  transformed.x += sway * uAmp;
  transformed.z += sway * uAmp * 0.5;
}

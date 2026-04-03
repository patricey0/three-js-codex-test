uniform float uTime;
uniform vec3 uShallow;
uniform vec3 uDeep;

vec3 waterColor(vec2 uv) {
  float wave = sin(uv.x * 20.0 + uTime * 1.8) * 0.5 + cos(uv.y * 14.0 - uTime * 1.2) * 0.5;
  float mixVal = smoothstep(-0.8, 0.8, wave);
  return mix(uShallow, uDeep, mixVal);
}

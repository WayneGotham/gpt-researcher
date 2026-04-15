/**
 * Vertex shader for the Bitcoin particle field.
 *
 * Attributes:
 *   color   — vec3, normalized RGB from category palette
 *   alpha   — float, current opacity (lerped each frame)
 *   size    — float, pixel size at reference camera distance
 *   delay   — float, spawn animation delay in ms
 *
 * Uniforms:
 *   uElapsed      — float, ms elapsed since scene mount
 *   uAnimDuration — float, duration of spawn animation in ms (800)
 *   uRefDist      — float, reference camera distance for size scaling (14)
 */
export const VERTEX_SHADER = /* glsl */ `
  attribute vec3  color;
  attribute float alpha;
  attribute float size;
  attribute float delay;

  uniform float uElapsed;
  uniform float uAnimDuration;
  uniform float uRefDist;

  varying vec3  vColor;
  varying float vAlpha;

  void main() {
    vColor = color;
    vAlpha = alpha;

    // Spawn animation ─ ease particles out from center to fibonacci position
    float t       = clamp((uElapsed - delay) / uAnimDuration, 0.0, 1.0);
    float eased   = t < 0.001 ? 0.0 : 1.0 - pow(2.0, -10.0 * t);
    vec3  pos     = position * eased;

    vec4 mvPosition   = modelViewMatrix * vec4(pos, 1.0);

    // Perspective-correct point size: appears 'size' pixels at uRefDist
    gl_PointSize = size * (uRefDist / -mvPosition.z);
    gl_Position  = projectionMatrix * mvPosition;
  }
`;

/**
 * Fragment shader — produces soft glowing circles.
 * Exact implementation from spec.
 */
export const FRAGMENT_SHADER = /* glsl */ `
  varying vec3  vColor;
  varying float vAlpha;

  void main() {
    vec2  uv   = gl_PointCoord - 0.5;
    float dist = length(uv);

    if (dist > 0.5) discard;

    float alpha = 1.0 - smoothstep(0.2, 0.5, dist);
    alpha *= vAlpha;

    float core       = 1.0 - smoothstep(0.0, 0.15, dist);
    vec3  finalColor = mix(vColor, vec3(1.0, 0.95, 0.8), core * 0.6);

    gl_FragColor = vec4(finalColor, alpha);
  }
`;

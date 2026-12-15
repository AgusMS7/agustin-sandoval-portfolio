"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import "./sphere.css";

type SphereProps = {
  className?: string;
  style?: CSSProperties;
  activity?: number;
  atmosphere?: number;
  color?: string;
  density?: number;
  depth?: number;
  dotSize?: number;
  glowColor?: string;
  intensity?: number;
  land?: number;
  light?: number;
  placement?: "center" | "bottom" | "right";
  shade?: number;
  size?: number;
  speed?: number;
  tilt?: number;
};

const hexToRgb = (hex: string): [number, number, number] => {
  const normalized = hex.replace("#", "");
  if (normalized.length !== 6) return [1, 1, 1];
  return [0, 2, 4].map((index) =>
    parseInt(normalized.slice(index, index + 2), 16) / 255,
  ) as [number, number, number];
};

export function Sphere({
  className = "",
  style,
  activity = 0,
  atmosphere = 0.35,
  color = "#878787",
  density = 0.85,
  depth = 0.24,
  dotSize = 1.2,
  glowColor = "#7FE6FE",
  intensity = 0.3,
  land = 1,
  light = -13,
  shade = 0.69,
  size = 1.3,
  speed = 1.4,
  tilt = 28,
}: SphereProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl2", {
      alpha: true,
      premultipliedAlpha: false,
      antialias: false,
    });
    if (!gl) return;

    const vertexShader = gl.createShader(gl.VERTEX_SHADER);
    const fragmentShader = gl.createShader(gl.FRAGMENT_SHADER);
    const program = gl.createProgram();
    if (!vertexShader || !fragmentShader || !program) return;

    gl.shaderSource(
      vertexShader,
      `#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`,
    );
    gl.compileShader(vertexShader);

    gl.shaderSource(
      fragmentShader,
      `#version 300 es
precision highp float;

uniform vec2 uResolution;
uniform float uTime;
uniform float uActivity;
uniform float uAtmosphere;
uniform vec3 uColor;
uniform vec3 uGlow;
uniform float uDensity;
uniform float uDepth;
uniform float uIntensity;
uniform float uLand;
uniform float uLight;
uniform float uShade;
uniform float uSize;
uniform float uSpeed;
uniform float uTilt;
uniform float uDotSize;
uniform float uPresence;
uniform vec2 uPointer;

out vec4 outColor;

const float PI = 3.14159265359;

mat3 rotateX(float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return mat3(1.0, 0.0, 0.0, 0.0, c, s, 0.0, -s, c);
}

mat3 rotateY(float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);
}

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float lattice(vec3 p, float stepSize, float dotRadius) {
  float latitude = asin(clamp(p.y, -1.0, 1.0));
  float longitude = atan(p.z, p.x);
  vec2 cell = vec2(longitude / stepSize, latitude / stepSize);
  vec2 local = fract(cell) - 0.5;
  float distanceToDot = length(local);
  return 1.0 - smoothstep(dotRadius, dotRadius + 0.10, distanceToDot);
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution) / min(uResolution.x, uResolution.y);
  float radius = 0.33 * uSize;
  float screenRadius = length(uv) / radius;

  float stepSize = mix(0.30, 0.04, clamp(uDensity / 1.4, 0.0, 1.0));
  float dotRadius = 0.10 + uDotSize * 0.09;
  float spin = uTime * uSpeed * 0.12 + uPointer.x * uPresence * 0.18;
  mat3 rotation = rotateX(radians(uTilt)) * rotateY(spin);

  vec3 lightDirection = normalize(vec3(
    cos(radians(uLight)),
    sin(radians(uLight)),
    0.75
  ));

  float dots = 0.0;

  if (screenRadius <= 1.0) {
    float z = sqrt(max(0.0, 1.0 - screenRadius * screenRadius));
    vec2 disc = uv / radius;

    vec3 nearPoint = rotation * vec3(disc, z);
    vec3 farPoint = rotation * vec3(disc, -z);

    float nearLight = clamp(dot(nearPoint, lightDirection) * 0.5 + 0.5, 0.0, 1.0);
    float farLight = clamp(dot(farPoint, lightDirection) * 0.5 + 0.5, 0.0, 1.0);
    float nearShade = 1.0 - uShade * (1.0 - nearLight);
    float farShade = 1.0 - uShade * (1.0 - farLight);

    float nearDots = lattice(nearPoint, stepSize, dotRadius) * nearShade;
    float farDots = lattice(farPoint, stepSize, dotRadius) * farShade * uDepth;

    float active = step(0.999, uLand) * 0.0 + (1.0 - step(0.999, uLand));
    float flicker = hash(floor(vec2(nearPoint.y * 30.0, atan(nearPoint.z, nearPoint.x) * 12.0)));
    nearDots += active * step(0.985, flicker) * uActivity * 0.8;

    dots = clamp(nearDots + farDots, 0.0, 1.0) * uIntensity;
  }

  float rim = exp(-pow((screenRadius - 1.0) * 6.0, 2.0)) * uAtmosphere;
  float pointerGlow = exp(-dot(uv - uPointer, uv - uPointer) * 12.0) * uPresence * 0.12;

  vec3 color = uColor * dots + uGlow * (rim * 0.35 + pointerGlow);
  float alpha = clamp(dots * 0.9 + rim * 0.22 + pointerGlow, 0.0, 1.0);

  outColor = vec4(color, alpha);
}
`,
    );
    gl.compileShader(fragmentShader);

    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    const uniforms = {
      resolution: gl.getUniformLocation(program, "uResolution"),
      time: gl.getUniformLocation(program, "uTime"),
      activity: gl.getUniformLocation(program, "uActivity"),
      atmosphere: gl.getUniformLocation(program, "uAtmosphere"),
      color: gl.getUniformLocation(program, "uColor"),
      glow: gl.getUniformLocation(program, "uGlow"),
      density: gl.getUniformLocation(program, "uDensity"),
      depth: gl.getUniformLocation(program, "uDepth"),
      intensity: gl.getUniformLocation(program, "uIntensity"),
      land: gl.getUniformLocation(program, "uLand"),
      light: gl.getUniformLocation(program, "uLight"),
      shade: gl.getUniformLocation(program, "uShade"),
      size: gl.getUniformLocation(program, "uSize"),
      speed: gl.getUniformLocation(program, "uSpeed"),
      tilt: gl.getUniformLocation(program, "uTilt"),
      dotSize: gl.getUniformLocation(program, "uDotSize"),
      presence: gl.getUniformLocation(program, "uPresence"),
      pointer: gl.getUniformLocation(program, "uPointer"),
    };

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    );
    const position = gl.getAttribLocation(program, "aPosition");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const baseColor = hexToRgb(color);
    const glow = hexToRgb(glowColor);
    const pointer = { x: 0, y: 0, presence: 0 };
    let frame = 0;
    let visible = true;
    let start = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
    };

    const draw = (now: number) => {
      const rect = canvas.getBoundingClientRect();
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(program);

      gl.uniform2f(uniforms.resolution, rect.width, rect.height);
      gl.uniform1f(uniforms.time, reduced ? 0 : (now - start) / 1000);
      gl.uniform1f(uniforms.activity, activity);
      gl.uniform1f(uniforms.atmosphere, atmosphere);
      gl.uniform3f(uniforms.color, baseColor[0], baseColor[1], baseColor[2]);
      gl.uniform3f(uniforms.glow, glow[0], glow[1], glow[2]);
      gl.uniform1f(uniforms.density, density);
      gl.uniform1f(uniforms.depth, depth);
      gl.uniform1f(uniforms.intensity, intensity);
      gl.uniform1f(uniforms.land, land);
      gl.uniform1f(uniforms.light, light);
      gl.uniform1f(uniforms.shade, shade);
      gl.uniform1f(uniforms.size, size);
      gl.uniform1f(uniforms.speed, speed);
      gl.uniform1f(uniforms.tilt, tilt);
      gl.uniform1f(uniforms.dotSize, dotSize);
      gl.uniform1f(uniforms.presence, pointer.presence);
      gl.uniform2f(uniforms.pointer, pointer.x, pointer.y);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (!reduced && visible) frame = requestAnimationFrame(draw);
    };

    const onMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = (event.clientX - rect.left - rect.width / 2) / Math.min(rect.width, rect.height);
      pointer.y = -(event.clientY - rect.top - rect.height / 2) / Math.min(rect.width, rect.height);
      pointer.presence = 1;
    };

    const onLeave = () => {
      pointer.presence = 0;
    };

    const resizeObserver = new ResizeObserver(() => {
      resize();
      draw(performance.now());
    });
    resizeObserver.observe(canvas);

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      if (visible && !frame && !reduced) {
        start = performance.now();
        frame = requestAnimationFrame(draw);
      }
    });
    visibilityObserver.observe(canvas);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerout", onLeave);

    resize();
    draw(performance.now());

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerout", onLeave);
      gl.deleteBuffer(buffer);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
      gl.deleteProgram(program);
    };
  }, [
    activity,
    atmosphere,
    color,
    density,
    depth,
    dotSize,
    glowColor,
    intensity,
    land,
    light,
    shade,
    size,
    speed,
    tilt,
  ]);

  return (
    <div ref={rootRef} className={`sphere-root ${className}`.trim()} style={style}>
      <canvas ref={canvasRef} className="sphere-canvas" aria-hidden="true" />
    </div>
  );
}

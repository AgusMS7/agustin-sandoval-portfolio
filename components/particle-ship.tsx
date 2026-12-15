"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import styles from "./particle-ship.module.css";
import { MOTION_QUERY, REDUCED_MOTION_QUERY } from "./motion-config";

export type ParticleShipProps = {
  size?: number | string;
  angle?: number;
  outlineColor?: string;
  fillColor?: string;
  particleColor?: string;
  particleCount?: number;
  particleSize?: number;
  particleSizeRatio?: number;
  gravity?: number;
  speed?: number;
  spread?: number;
  lifetime?: number;
  startOffset?: { x: number; y: number };
  startFactor?: number;
  active?: boolean;
  className?: string;
  iconSrc?: string;
};

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
};

type Geometry = {
  width: number;
  height: number;
  dpr: number;
  shipSize: number;
  centerX: number;
  centerY: number;
  startX: number;
  startY: number;
  tailX: number;
  tailY: number;
  speed: number;
  gravity: number;
  particleSize: number;
  offsetX: number;
  offsetY: number;
  startFactor: number;
};

const DEFAULT_ICON = "/icons/navigation-outline.svg";

export function ParticleShip({
  size,
  angle = 45,
  outlineColor,
  fillColor,
  particleColor,
  particleCount = 30,
  particleSize,
  particleSizeRatio = 0.1,
  gravity = 0.8,
  speed = 0.7,
  spread = 38,
  lifetime = 0.9,
  startOffset,
  startFactor = 0.3,
  active,
  className,
  iconSrc = DEFAULT_ICON,
}: ParticleShipProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const geometryRef = useRef<Geometry | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const frameRef = useRef<number | null>(null);
  const fadeTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );

  const [sceneActive, setSceneActive] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  const offsetX = startOffset?.x ?? 0;
  const offsetY = startOffset?.y ?? 0;
  const running = active ?? sceneActive;

  useEffect(() => {
    const motion = window.matchMedia(MOTION_QUERY);
    const sync = () => {
      const state = document.querySelector(".hero-stage")?.getAttribute(
        "data-state",
      );
      const inHistory = state === "history" || state === "timeline";
      setSceneActive(motion.matches && inHistory);
    };
    const onVisibility = (event: Event) => {
      const detail = (event as CustomEvent<{ visible?: boolean }>).detail;
      setSceneActive(motion.matches && Boolean(detail?.visible));
    };

    sync();
    window.addEventListener("history:visibility", onVisibility);
    window.addEventListener("resize", sync);
    motion.addEventListener("change", sync);
    return () => {
      window.removeEventListener("history:visibility", onVisibility);
      window.removeEventListener("resize", sync);
      motion.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    const query = window.matchMedia(REDUCED_MOTION_QUERY);
    const sync = () => setReduceMotion(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  const updateGeometry = useCallback(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;

    const rect = root.getBoundingClientRect();
    const shipSize = Math.max(1, Math.min(rect.width, rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pad = Math.ceil(shipSize * 2.2);
    const canvasWidth = rect.width + pad * 2;
    const canvasHeight = rect.height + pad * 2;

    canvas.style.left = `${-pad}px`;
    canvas.style.top = `${-pad}px`;
    canvas.style.width = `${canvasWidth}px`;
    canvas.style.height = `${canvasHeight}px`;
    canvas.width = Math.round(canvasWidth * dpr);
    canvas.height = Math.round(canvasHeight * dpr);

    const centerX = pad + rect.width / 2;
    const centerY = pad + rect.height / 2;
    const radians = (angle * Math.PI) / 180;
    const tailX = -Math.sin(radians);
    const tailY = Math.cos(radians);

    geometryRef.current = {
      width: canvasWidth,
      height: canvasHeight,
      dpr,
      shipSize,
      centerX,
      centerY,
      startX: centerX + tailX * shipSize * startFactor + offsetX,
      startY: centerY + tailY * shipSize * startFactor + offsetY,
      tailX,
      tailY,
      speed: speed * shipSize,
      gravity: gravity * shipSize,
      particleSize: particleSize ?? shipSize * particleSizeRatio,
      offsetX,
      offsetY,
      startFactor,
    };
  }, [
    angle,
    gravity,
    offsetX,
    offsetY,
    particleSize,
    particleSizeRatio,
    speed,
    startFactor,
  ]);

  useEffect(() => {
    updateGeometry();
    const root = rootRef.current;
    if (!root || typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(updateGeometry);
    observer.observe(root);
    window.addEventListener("resize", updateGeometry);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateGeometry);
    };
  }, [updateGeometry]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const clear = () => {
      particlesRef.current = [];
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.clearRect(0, 0, canvas.width, canvas.height);
    };

    if (!running || reduceMotion) {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
      if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);
      if (reduceMotion) {
        clear();
        canvas.style.opacity = "1";
      } else {
        canvas.style.opacity = "0";
        fadeTimerRef.current = setTimeout(() => {
          clear();
          canvas.style.opacity = "1";
        }, 320);
      }
      return;
    }

    if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);
    canvas.style.opacity = "1";

    const spawn = (geometry: Geometry) => {
      const baseAngle = Math.atan2(geometry.tailY, geometry.tailX);
      const variance = (Math.random() * 2 - 1) * ((spread * Math.PI) / 180);
      const direction = baseAngle + variance;
      const velocity = geometry.speed * (0.7 + Math.random() * 0.6);
      const life = lifetime * (0.7 + Math.random() * 0.6);
      const jitter = geometry.particleSize * 0.6;

      particlesRef.current.push({
        x:
          geometry.startX +
          (Math.random() * 2 - 1) * jitter,
        y:
          geometry.startY +
          (Math.random() * 2 - 1) * jitter,
        vx: Math.cos(direction) * velocity,
        vy: Math.sin(direction) * velocity,
        life,
        maxLife: life,
        size: geometry.particleSize * (0.65 + Math.random() * 0.7),
      });
    };

    let previous = performance.now();
    let accumulator = 0;

    const tick = (now: number) => {
      const delta = Math.min(0.05, Math.max(0, (now - previous) / 1000));
      previous = now;
      const geometry = geometryRef.current;

      if (!geometry) {
        frameRef.current = requestAnimationFrame(tick);
        return;
      }

      const rootStyle = getComputedStyle(rootRef.current ?? canvas);
      const parsedAngle = Number.parseFloat(
        rootStyle.getPropertyValue("--ship-angle"),
      );
      const radians =
        (Number.isFinite(parsedAngle) ? parsedAngle : angle) * Math.PI / 180;
      geometry.tailX = -Math.sin(radians);
      geometry.tailY = Math.cos(radians);
      geometry.startX =
        geometry.centerX +
        geometry.tailX * geometry.shipSize * geometry.startFactor +
        geometry.offsetX;
      geometry.startY =
        geometry.centerY +
        geometry.tailY * geometry.shipSize * geometry.startFactor +
        geometry.offsetY;

      accumulator += delta * (particleCount / lifetime);
      while (accumulator >= 1) {
        spawn(geometry);
        accumulator -= 1;
      }

      const alive: Particle[] = [];
      for (const particle of particlesRef.current) {
        particle.vy += geometry.gravity * delta;
        particle.x += particle.vx * delta;
        particle.y += particle.vy * delta;
        particle.life -= delta;
        if (particle.life > 0) alive.push(particle);
      }
      particlesRef.current = alive;

      context.setTransform(geometry.dpr, 0, 0, geometry.dpr, 0, 0);
      context.clearRect(0, 0, geometry.width, geometry.height);

      const color =
        particleColor ||
        rootStyle.getPropertyValue("--accent").trim() ||
        "#7ee7ff";
      context.fillStyle = color;

      for (const particle of particlesRef.current) {
        const progress = Math.max(0, Math.min(1, particle.life / particle.maxLife));
        const size = Math.max(0.5, particle.size * (0.4 + progress * 0.6));
        context.globalAlpha = progress * 0.9;
        context.fillRect(
          particle.x - size / 2,
          particle.y - size / 2,
          size,
          size,
        );
      }
      context.globalAlpha = 1;

      frameRef.current = requestAnimationFrame(tick);
    };

    frameRef.current = requestAnimationFrame(tick);
    return () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    };
  }, [angle, lifetime, particleColor, particleCount, reduceMotion, running, spread]);

  useEffect(
    () => () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);
    },
    [],
  );

  const rootStyle = {
    ...(size !== undefined
      ? {
          width: typeof size === "number" ? `${size}px` : size,
          height: typeof size === "number" ? `${size}px` : size,
        }
      : {}),
    "--ship-outline": outlineColor,
    "--ship-fill": fillColor,
    "--ship-angle": `${angle}deg`,
  } as CSSProperties;

  const iconStyle = {
    maskImage: `url("${iconSrc}")`,
    WebkitMaskImage: `url("${iconSrc}")`,
  } as CSSProperties;

  return (
    <div
      ref={rootRef}
      className={[styles.root, className].filter(Boolean).join(" ")}
      style={rootStyle}
      aria-hidden="true"
      data-particle-ship=""
      data-active={running ? "true" : "false"}
    >
      <canvas ref={canvasRef} className={styles.canvas} />
      <span
        className={styles.ship}
        data-ship=""
        data-active={running ? "true" : "false"}
      >
        <span className={styles.backdrop}>
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path
              fill="currentColor"
              d="m5.962 19.5l-.462-.423L12 4.462l6.5 14.615l-.462.423L12 16.923z"
            />
          </svg>
        </span>
        <span className={styles.icon} style={iconStyle} />
      </span>
    </div>
  );
}

export default ParticleShip;

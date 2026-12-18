"use client";

import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";
import { MOTION_QUERY, REDUCED_MOTION_QUERY } from "@/components/motion-config";
import { useTranslations } from "next-intl";

type ProofItem = {
  value: string;
  label: string;
};

type ProofStatsProps = {
  items: ProofItem[];
};

type ParsedValue = {
  prefix: string;
  target: number;
  suffix: string;
  pad: number;
};

export function parseValue(value: string): ParsedValue {
  const match = value.match(/^([^\d]*)(\d+)(.*)$/);
  if (!match) return { prefix: "", target: 0, suffix: value, pad: 0 };

  const [, prefix, digits, suffix] = match;
  return { prefix, target: Number(digits), suffix, pad: digits.length };
}

export function formatValue(parsed: ParsedValue, progress: number) {
  const value = Math.round(parsed.target * progress);
  const digits = parsed.pad
    ? String(value).padStart(parsed.pad, "0")
    : String(value);

  return `${parsed.prefix}${digits}${parsed.suffix}`;
}

type MarqueeProps = {
  label: string;
  className?: string;
  containerRef?: RefObject<HTMLDivElement | null>;
  renderGroup: (index: number) => ReactNode;
};

export function Marquee({
  label,
  className = "",
  containerRef: externalRef,
  renderGroup,
}: MarqueeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const [copies, setCopies] = useState(2);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const group = groupRef.current;
    if (!container || !group) return;

    const measure = () => {
      const groupWidth = group.getBoundingClientRect().width;
      const viewportWidth = container.getBoundingClientRect().width;
      if (!groupWidth || !viewportWidth) return;
      setCopies((Math.ceil(viewportWidth / groupWidth) + 1) * 2);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    observer.observe(group);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`proof-band ${className}`.trim()}
      ref={(node) => {
        containerRef.current = node;
        if (externalRef) externalRef.current = node;
      }}
      role="group"
      aria-label={label}
    >
      <div className="proof-band__track">
        {Array.from({ length: copies }, (_, index) => (
          <div
            className="proof-band__group"
            key={index}
            ref={index === 0 ? groupRef : undefined}
            aria-hidden={index > 0 ? true : undefined}
          >
            {renderGroup(index)}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProofStats({ items }: ProofStatsProps) {
  const t = useTranslations("proof");
  const [display, setDisplay] = useState(() =>
    items.map((item) => formatValue(parseValue(item.value), 0)),
  );
  // Reduced motion y mobile sin pin: valores finales directos. Desktop con
  // motion: el pin dispara el conteo (intro:visibility). En mobile no hay
  // conteo: la banda se desplaza y contar ahí es ruido.
  const [reducedMotion, setReducedMotion] = useState(false);
  const [staticValues, setStaticValues] = useState(false);
  const frameRef = useRef<number | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const parsedItems = useMemo(
    () => items.map((item) => parseValue(item.value)),
    [items],
  );

  useEffect(() => {
    const motion = window.matchMedia(MOTION_QUERY);
    const reduced = window.matchMedia(REDUCED_MOTION_QUERY);
    const sync = () => {
      setReducedMotion(reduced.matches);
      setStaticValues(reduced.matches || !motion.matches);
    };
    sync();
    motion.addEventListener?.("change", sync);
    reduced.addEventListener?.("change", sync);
    return () => {
      motion.removeEventListener?.("change", sync);
      reduced.removeEventListener?.("change", sync);
    };
  }, []);


  useEffect(() => {
    const countUp = () => {
      if (window.matchMedia(REDUCED_MOTION_QUERY).matches) {
        setDisplay(items.map((item) => item.value));
        return;
      }

      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      setDisplay(parsedItems.map((parsed) => formatValue(parsed, 0)));
      const start = performance.now();
      const duration = 1200;

      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplay(parsedItems.map((parsed) => formatValue(parsed, eased)));
        if (progress < 1) frameRef.current = requestAnimationFrame(tick);
      };

      frameRef.current = requestAnimationFrame(tick);
    };

    const reset = () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      setDisplay(parsedItems.map((parsed) => formatValue(parsed, 0)));
    };

    const onVisibility = (event: Event) => {
      const detail = (event as CustomEvent<{ visible?: boolean }>).detail;
      if (detail?.visible) countUp();
      else if (detail && detail.visible === false) reset();
    };

    window.addEventListener("intro:visibility", onVisibility);
    return () => {
      window.removeEventListener("intro:visibility", onVisibility);
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [items, parsedItems]);

  // Sin efecto de entrada en mobile: los valores ya vienen finales
  // (staticValues) y la banda se desplaza sola si desborda.

  const shown =
    reducedMotion || staticValues
      ? items.map((item) => item.value)
      : display;

  // Una sola línea: si la fila entra, queda estática; si desborda, se
  // desplaza tipo banda adentro (mismo mecanismo que el INSERT).
  const trackRef = useRef<HTMLDivElement>(null);
  const [shift, setShift] = useState(0);
  useLayoutEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track) return;
    const measure = () => {
      const overflow = track.scrollWidth - root.clientWidth;
      setShift(overflow > 4 ? Math.round(overflow) : 0);
    };
    measure();
    document.fonts?.ready.then(measure).catch(() => undefined);
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={rootRef}
      className="proof-stats"
      role="group"
      aria-label={t("aria")}
      tabIndex={0}
    >
      <div
        ref={trackRef}
        className={`proof-stats__track${shift > 0 ? " proof-stats__track--band" : ""}`}
        style={
          shift > 0
            ? ({
                "--band-shift": `${shift}px`,
                animationDuration: `${Math.max(3.5, shift / 45)}s`,
              } as CSSProperties)
            : undefined
        }
      >
        {items.map((item, index) => (
          <div
            className="proof-stats__item"
            key={item.label}
            aria-label={`${item.value} ${item.label}`}
          >
            <b className="proof-stats__value" aria-hidden="true">
              {shown[index]}
            </b>
            <span className="proof-stats__label">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import { MOTION_QUERY, REDUCED_MOTION_QUERY } from "@/components/motion-config";

type ProofItem = {
  value: string;
  label: string;
};

type ProofBandProps = {
  items: ProofItem[];
};

type ParsedValue = {
  prefix: string;
  target: number;
  suffix: string;
  pad: number;
};

function parseValue(value: string): ParsedValue {
  const match = value.match(/^([^\d]*)(\d+)(.*)$/);
  if (!match) return { prefix: "", target: 0, suffix: value, pad: 0 };

  const [, prefix, digits, suffix] = match;
  return { prefix, target: Number(digits), suffix, pad: digits.length };
}

function formatValue(parsed: ParsedValue, progress: number) {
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

export function ProofBand({ items }: ProofBandProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);
  const lastVisibleRef = useRef<boolean | null>(null);
  const observedOnceRef = useRef(false);
  const lastTriggerRef = useRef(0);
  const [display, setDisplay] = useState(() => items.map((item) => item.value));

  const parsedItems = useMemo(
    () => items.map((item) => parseValue(item.value)),
    [items],
  );

  const countUp = useCallback(() => {
    if (window.matchMedia(REDUCED_MOTION_QUERY).matches) {
      setDisplay(items.map((item) => item.value));
      return;
    }

    if (frameRef.current) cancelAnimationFrame(frameRef.current);

    const start = performance.now();
    const duration = 1200;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setDisplay(
        parsedItems.map((parsed) => formatValue(parsed, eased)),
      );

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(tick);
      }
    };

    frameRef.current = requestAnimationFrame(tick);
  }, [items, parsedItems]);

  const triggerCount = useCallback(() => {
    const now = Date.now();
    if (now - lastTriggerRef.current < 200) return;
    lastTriggerRef.current = now;
    countUp();
  }, [countUp]);

  useEffect(() => {
    const onVisibilityChange = () => triggerCount();
    window.addEventListener("intro:visibility", onVisibilityChange);

    const container = containerRef.current;
    const observer =
      container && "IntersectionObserver" in window
        ? new IntersectionObserver(
            ([entry]) => {
              if (!observedOnceRef.current) {
                observedOnceRef.current = true;
                lastVisibleRef.current = entry.isIntersecting;
                return;
              }

              if (entry.isIntersecting === lastVisibleRef.current) return;
              lastVisibleRef.current = entry.isIntersecting;
              triggerCount();
            },
            { threshold: 0.15 },
          )
        : null;

    if (container && observer) observer.observe(container);

    return () => {
      window.removeEventListener("intro:visibility", onVisibilityChange);
      observer?.disconnect();
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [triggerCount]);

  return (
    <Marquee
      label="Pruebas verificadas"
      containerRef={containerRef}
      renderGroup={(index) =>
        items.map((item, itemIndex) => (
          <span
            className="proof-band__item"
            key={item.label}
            data-next-text={index === 0 ? true : undefined}
          >
            <b className="proof-band__value">{display[itemIndex]}</b>
            <span className="proof-band__label">{item.label}</span>
          </span>
        ))
      }
    />
  );
}

export function ProofStats({ items }: ProofBandProps) {
  const [display, setDisplay] = useState(() =>
    items.map((item) => formatValue(parseValue(item.value), 0)),
  );
  // Sin motion (reduced motion o mobile) no hay pin que dispare el conteo:
  // los números se muestran en su valor final, como pide el contrato.
  const [staticMode, setStaticMode] = useState(false);
  const frameRef = useRef<number | null>(null);
  const parsedItems = useMemo(
    () => items.map((item) => parseValue(item.value)),
    [items],
  );

  useEffect(() => {
    const query = window.matchMedia(MOTION_QUERY);
    const sync = () => setStaticMode(!query.matches);
    sync();
    query.addEventListener?.("change", sync);
    return () => query.removeEventListener?.("change", sync);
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

  const shown = staticMode
    ? items.map((item) => item.value)
    : display;

  return (
    <div className="proof-stats" role="group" aria-label="Pruebas verificadas">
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
  );
}

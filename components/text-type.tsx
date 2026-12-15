"use client";

import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type HTMLAttributes,
} from "react";
import { REDUCED_MOTION_QUERY } from "@/components/motion-config";
import "./text-type.css";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

type TextTypeProps = HTMLAttributes<HTMLElement> & {
  text: string | string[];
  as?: ElementType;
  typingSpeed?: number;
  initialDelay?: number;
  pauseDuration?: number;
  loop?: boolean;
  className?: string;
  showCursor?: boolean;
  cursorStyle?: "character" | "bar" | "block" | "underscore";
  cursorCharacter?: string;
  cursorColor?: string;
  cursorClassName?: string;
  cursorBlinkDuration?: number;
  prefix?: string;
  prefixColor?: string;
  accentText?: string;
};

const graphemes = (value: string): string[] => {
  if (typeof Intl !== "undefined" && Intl.Segmenter) {
    return Array.from(
      new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(value),
      (part) => part.segment,
    );
  }
  return Array.from(value);
};

const TextType = ({
  text,
  as: Component = "div",
  typingSpeed = 50,
  initialDelay = 0,
  pauseDuration = 2000,
  loop = true,
  className = "",
  showCursor = true,
  cursorStyle = "character",
  cursorCharacter = "|",
  cursorColor = "currentColor",
  cursorClassName = "",
  cursorBlinkDuration = 0.5,
  prefix = "",
  prefixColor = "currentColor",
  accentText = "",
  ...props
}: TextTypeProps) => {
  const [textIndex, setTextIndex] = useState(0);
  const [count, setCount] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);
  const containerRef = useRef<HTMLElement | null>(null);
  const caretRef = useRef<HTMLSpanElement | null>(null);
  const cursorRef = useRef<HTMLSpanElement | null>(null);

  const textKey = Array.isArray(text) ? text.join("\u0000") : String(text ?? "");
  const textArray = useMemo(() => textKey.split("\u0000"), [textKey]);
  const index = textArray.length ? textIndex % textArray.length : 0;
  const currentText = textArray[index] ?? "";
  const chars = useMemo(() => graphemes(currentText), [currentText]);
  const shown = reduceMotion
    ? chars.length
    : Math.min(count, chars.length);

  useEffect(() => {
    const query = window.matchMedia(REDUCED_MOTION_QUERY);
    const update = () => setReduceMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reduceMotion) return;

    let timeout: ReturnType<typeof setTimeout> | undefined;

    if (shown < chars.length) {
      timeout = setTimeout(
        () => setCount(shown + 1),
        shown === 0 ? initialDelay : typingSpeed,
      );
    } else if (loop || index < textArray.length - 1) {
      timeout = setTimeout(() => {
        if (index < textArray.length - 1) setTextIndex(index + 1);
        setCount(0);
      }, pauseDuration);
    }

    return () => clearTimeout(timeout);
  }, [
    chars.length,
    index,
    initialDelay,
    loop,
    pauseDuration,
    reduceMotion,
    shown,
    textArray.length,
    typingSpeed,
  ]);

  // El cursor sigue al caret sin animación: el parpadeo vive en CSS.
  useIsomorphicLayoutEffect(() => {
    const caret = caretRef.current;
    const cursor = cursorRef.current;
    if (!caret || !cursor) return;
    cursor.style.transform = `translate(${caret.offsetLeft}px, ${caret.offsetTop}px)`;
  });

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => {
      const caret = caretRef.current;
      const cursor = cursorRef.current;
      if (caret && cursor) {
        cursor.style.transform = `translate(${caret.offsetLeft}px, ${caret.offsetTop}px)`;
      }
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const accentStart = accentText ? currentText.indexOf(accentText) : -1;
  const visible = chars.slice(0, shown).map((char, position) => {
    const isAccent =
      accentStart >= 0 &&
      position >= accentStart &&
      position < accentStart + accentText.length;
    return (
      <span
        className={isAccent ? "text-type__char text-type__char--accent" : "text-type__char"}
        key={position}
      >
        {char}
      </span>
    );
  });

  const cursorStyleValue = {
    ...(cursorColor !== "currentColor" ? { color: cursorColor } : {}),
    "--cursor-blink": `${cursorBlinkDuration}s`,
  } as CSSProperties;

  const Tag = Component as "span";

  return (
    <Tag
      ref={containerRef}
      className={`text-type ${className}`.trim()}
      {...props}
    >
      <span className="text-type__sr">{prefix + textArray.join(" ")}</span>
      <span className="text-type__content" aria-hidden="true">
        {prefix ? (
          <span className="text-type__prefix" style={{ color: prefixColor }}>
            {prefix}
          </span>
        ) : null}
        <span>{visible}</span>
        <span className="text-type__caret" ref={caretRef}>
          {"\u200B"}
        </span>
      </span>
      {showCursor && (
        <span
          ref={cursorRef}
          aria-hidden="true"
          className={`text-type__cursor text-type__cursor--${cursorStyle} ${cursorClassName}`.trim()}
          style={cursorStyleValue}
        >
          <span className="text-type__blink">
            {cursorStyle === "character" ? (
              cursorCharacter
            ) : (
              <span className="text-type__shape" />
            )}
          </span>
        </span>
      )}
    </Tag>
  );
};

export default TextType;

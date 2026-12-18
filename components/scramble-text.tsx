"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { REDUCED_MOTION_QUERY } from "@/components/motion-config";

const GLYPHS = "abcdefghijklmnopqrstuvwxyz0123456789#%&*+-/<>[]{}";
const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

type ScrambleTextProps = {
  text: string;
  className?: string;
  duration?: number;
  delay?: number;
};

export function ScrambleText({
  text,
  className = "",
  duration = 900,
  delay = 0,
}: ScrambleTextProps) {
  const visualRef = useRef<HTMLSpanElement>(null);

  useIsomorphicLayoutEffect(() => {
    const node = visualRef.current;
    if (!node) return;

    const reduceMotion = window.matchMedia(REDUCED_MOTION_QUERY).matches;

    if (reduceMotion) {
      node.textContent = text;
      return;
    }

    const characters = text.split("");
    let cleanupStart: (() => void) | undefined;
    let observer: MutationObserver | undefined;

    const startScramble = () => {
      let frame = 0;
      let timeout = 0;
      let start = 0;
      let lastPaint = 0;

      node.textContent = characters
        .map((character) => {
          if (character === " ") return " ";
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join("");

      const paint = (now: number) => {
        if (!start) start = now;

        const progress = Math.min((now - start) / duration, 1);
        const revealed = Math.floor(progress * characters.length);

        if (now - lastPaint >= 40 || progress === 1) {
          lastPaint = now;
          node.textContent = characters
            .map((character, index) => {
              if (character === " ") return " ";
              if (index < revealed) return character;
              return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
            })
            .join("");
        }

        if (progress < 1) {
          frame = requestAnimationFrame(paint);
        } else {
          node.textContent = text;
        }
      };

      timeout = window.setTimeout(() => {
        frame = requestAnimationFrame(paint);
      }, delay);

      return () => {
        window.clearTimeout(timeout);
        cancelAnimationFrame(frame);
        node.textContent = text;
      };
    };

    if (document.body.classList.contains("app-ready")) {
      cleanupStart = startScramble();
    } else {
      // La entrada del hero espera a que la pantalla de carga desaparezca
      // del todo: el scramble arranca recién con app-ready.
      observer = new MutationObserver(() => {
        if (!document.body.classList.contains("app-ready")) return;
        observer?.disconnect();
        cleanupStart = startScramble();
      });
      observer.observe(document.body, {
        attributes: true,
        attributeFilter: ["class"],
      });
    }

    return () => {
      observer?.disconnect();
      cleanupStart?.();
      node.textContent = text;
    };
  }, [delay, duration, text]);

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span ref={visualRef} aria-hidden="true">
        {text}
      </span>
    </span>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { sections } from '@/content/navigation';

export function useActiveSection() {
  const [active, setActive] = useState('');

  useEffect(() => {
    let frame = 0;
    const stage = document.querySelector<HTMLElement>('.hero-stage');

    const update = () => {
      // Estado único del stage (ver hero-scroll.tsx): el link activo sale del
      // mismo estado que el snap, no de clases paralelas.
      const state = stage?.dataset.state ?? "";
      if (state === "about" || state === "revealed") {
        setActive("sobre-mi");
        return;
      }
      if (state === "history" || state === "timeline") {
        setActive("experiencia");
        return;
      }

      const viewportTop = 0;
      const viewportBottom = window.innerHeight;
      let current = "";
      let bestVisible = 0;

      for (const section of sections) {
        if (section.id === "proyectos") {
          const inProjects = state === "intro" || state === "projects";
          if (inProjects) current = "proyectos";
          continue;
        }

        const element = document.getElementById(section.id);
        if (!element) continue;

        const rect = element.getBoundingClientRect();
        const visible =
          Math.min(rect.bottom, viewportBottom) -
          Math.max(rect.top, viewportTop);

        if (visible > bestVisible) {
          bestVisible = visible;
          current = section.id;
        }
      }

      setActive(current);
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    // El estado del stage cambia con la animación, no solo con el scroll: al
    // navegar por anclas el scroll puede terminar antes que el scrub y el link
    // activo quedaría desfasado.
    const observer = new MutationObserver(onScroll);
    if (stage) {
      observer.observe(stage, {
        attributes: true,
        attributeFilter: ["data-state"],
      });
    }

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return active;
}

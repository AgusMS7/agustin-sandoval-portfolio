'use client';

import { useEffect, useState } from 'react';
import { sections } from '@/content/navigation';

export function useActiveSection() {
  const [active, setActive] = useState('');

  useEffect(() => {
    let frame = 0;
    const stage = document.querySelector<HTMLElement>('.hero-stage');

    const update = () => {
      if (stage?.classList.contains('is-about')) {
        setActive('sobre-mi');
        return;
      }
      if (
        stage?.classList.contains('is-history') ||
        stage?.classList.contains('is-timeline')
      ) {
        setActive('experiencia');
        return;
      }

      const viewportTop = 0;
      const viewportBottom = window.innerHeight;
      let current = '';
      let bestVisible = 0;

      for (const section of sections) {
        if (section.id === 'proyectos') {
          const inProjects =
            stage?.classList.contains('is-next') ||
            stage?.classList.contains('is-projects');
          if (inProjects) current = 'proyectos';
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

    // Los estados del stage (is-about, is-timeline, etc.) cambian con la
    // animación, no solo con el scroll: al navegar por anclas el scroll puede
    // terminar antes que el scrub y el link activo quedaría desfasado.
    const observer = new MutationObserver(onScroll);
    if (stage) {
      observer.observe(stage, { attributes: true, attributeFilter: ['class'] });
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

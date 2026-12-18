'use client';

import { useEffect, useState } from 'react';
import { headerHeight } from '@/components/motion-config';

/**
 * Zona abierta de la página → botón del nav activo.
 *
 * Dentro del pin (desktop con motion) manda el estado único del stage
 * (ver hero-scroll.tsx): cada estado ES una zona. Al terminar el pin
 * («revealed») o sin pin (mobile/reduced), manda la línea de lectura:
 * la última zona cuyo inicio ya la cruzó. Así «Contacto» se activa al
 * llegar a su capítulo y «Sobre mí» no queda pegado tras el pin.
 */
export function useActiveSection() {
  const [active, setActive] = useState('');

  useEffect(() => {
    let frame = 0;
    const stage = document.querySelector<HTMLElement>('.hero-stage');

    const update = () => {
      const state = stage?.dataset.state ?? '';

      if (state === 'hero') {
        setActive('');
        return;
      }
      if (state === 'intro' || state === 'projects') {
        setActive('proyectos');
        return;
      }
      if (state === 'history' || state === 'timeline' || state === 'outro') {
        setActive('experiencia');
        return;
      }
      if (state === 'about') {
        setActive('sobre-mi');
        return;
      }

      // «revealed» (ya pasó el pin) o sin estado (mobile/reduced, escenas
      // en flujo): la zona activa es la última cuyo inicio quedó bajo el
      // header. En mobile la preview de Sobre mí abre la zona; tras el pin
      // manda la sección de contenido, que es lo que se está leyendo.
      const line = headerHeight() + 24;
      const zones = [
        ['proyectos', '#proyectos'],
        ['experiencia', '#experiencia'],
        ['sobre-mi', state === 'revealed' ? '#sobre-mi' : '#sobre-mi-preview'],
        ['contacto', '#contacto'],
      ] as const;

      let current = '';
      for (const [id, selector] of zones) {
        const element = document.querySelector<HTMLElement>(selector);
        if (element && element.getBoundingClientRect().top <= line) {
          current = id;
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
        attributeFilter: ['data-state'],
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

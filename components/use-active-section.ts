'use client';

import { useEffect, useState } from 'react';
import { MOTION_QUERY, headerHeight } from '@/components/motion-config';

/**
 * Zona abierta de la página → botón del nav activo.
 *
 * Desktop con pin (`MOTION_QUERY`): manda el estado único del stage
 * (ver hero-scroll.tsx). Tras el pin («revealed») manda el capítulo de
 * contacto: Sobre mí hasta completar el formado («Contame…») y Contacto
 * desde esa vista en adelante (`data-contact-state`, ver
 * contact-chapter.tsx).
 *
 * Mobile o reduced motion (sin pin): el stage queda en `data-state="hero"`
 * fijo, así que manda la línea de lectura (`header + 24px`): activo es la
 * última zona cuyo inicio ya la cruzó o ya llegó a su posición de
 * aterrizaje (el `scroll-margin-top` de su ancla). Sin histéresis: la misma
 * regla vale bajando y subiendo.
 */
export function useActiveSection() {
  const [active, setActive] = useState('');

  useEffect(() => {
    let frame = 0;
    const stage = document.querySelector<HTMLElement>('.hero-stage');
    const motion = window.matchMedia(MOTION_QUERY);

    const update = () => {
      if (motion.matches) {
        const state = stage?.dataset.state ?? '';

        if (state === 'hero') {
          setActive('');
        } else if (state === 'intro' || state === 'projects') {
          setActive('proyectos');
        } else if (
          state === 'history' ||
          state === 'timeline' ||
          state === 'outro'
        ) {
          setActive('experiencia');
        } else if (state === 'about') {
          setActive('sobre-mi');
        } else if (state === 'revealed') {
          const chapter = document.querySelector<HTMLElement>(
            '.contact-chapter',
          );
          setActive(
            chapter?.dataset.contactState === 'contact'
              ? 'contacto'
              : 'sobre-mi',
          );
        } else {
          setActive('');
        }
        return;
      }

      // Piso del documento: el capítulo de contacto puede quedar sin
      // recorrido para cruzar la línea (su alto es menor que el viewport
      // restante: al fondo su top descansa ~16px bajo la línea). Sin este
      // caso, «Contacto» nunca se activaría en esos viewports.
      const doc = document.documentElement;
      if (
        window.scrollY + window.innerHeight >= doc.scrollHeight - 2 &&
        document.querySelector('#contacto')
      ) {
        setActive('contacto');
        return;
      }

      const line = headerHeight() + 24;
      const zones = [
        ['proyectos', '#proyectos'],
        ['experiencia', '#experiencia'],
        ['sobre-mi', '#sobre-mi-preview'],
        ['contacto', '#contacto'],
      ] as const;

      let current = '';
      for (const [id, selector] of zones) {
        const element = document.querySelector<HTMLElement>(selector);
        if (!element) continue;
        // Umbral por zona: la línea de lectura o la posición de aterrizaje
        // del ancla, lo que ocurra primero. Sin esto, las zonas que aterrizan
        // bajo la línea (Sobre mí y Contacto, a 116px) nunca se activan en
        // la posición a la que lleva su botón.
        const landingTop =
          Number.parseFloat(getComputedStyle(element).scrollMarginTop) || 0;
        // +1px de tolerancia por el resto subpíxel del aterrizaje (WebKit
        // puede dejar la zona en 116,4px frente a un umbral de 116px).
        const threshold = Math.max(line, landingTop) + 1;
        if (element.getBoundingClientRect().top <= threshold) {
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
    // Al cruzar el breakpoint de motion cambia la fuente de la zona.
    motion.addEventListener('change', onScroll);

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
    // En revealed, el paso Sobre mí → Contacto lo marca el capítulo de
    // contacto al completar el formado, sin cambiar el estado del stage.
    const chapter = document.querySelector<HTMLElement>('.contact-chapter');
    if (chapter) {
      observer.observe(chapter, {
        attributes: true,
        attributeFilter: ['data-contact-state'],
      });
    }

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      motion.removeEventListener('change', onScroll);
    };
  }, []);

  return active;
}

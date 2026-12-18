'use client';

import { useEffect, useRef, useState } from 'react';
import { MOTION_QUERY, REDUCED_MOTION_QUERY } from '@/components/motion-config';
import TextType from './text-type';
import { useTranslations } from 'next-intl';

export function IntroHeading() {
  const t = useTranslations('intro');
  const [active, setActive] = useState(false);
  const [run, setRun] = useState(0);
  // Reduced motion: título completo y estático. Desktop con motion: el
  // typewriter lo maneja el pin del hero (evento intro:visibility). Mobile
  // sin pin: el typewriter se dispara cuando la intro entra en pantalla.
  const [reducedMotion, setReducedMotion] = useState(false);
  const [desktopMotion, setDesktopMotion] = useState(false);
  const startedRef = useRef(false);

  useEffect(() => {
    const motion = window.matchMedia(MOTION_QUERY);
    const reduced = window.matchMedia(REDUCED_MOTION_QUERY);
    const sync = () => {
      setReducedMotion(reduced.matches);
      setDesktopMotion(motion.matches);
    };
    sync();
    motion.addEventListener?.('change', sync);
    reduced.addEventListener?.('change', sync);
    return () => {
      motion.removeEventListener?.('change', sync);
      reduced.removeEventListener?.('change', sync);
    };
  }, []);

  useEffect(() => {
    if (reducedMotion || desktopMotion) return;
    const target = document.querySelector('.intro-copy');
    if (!target) return;
    // Reentrada: cada vez que la intro vuelve a verse, el typewriter
    // arranca de nuevo; al salir del todo, se reinicia.
    let inside = false;
    const stopInside = () => {
      inside = false;
      if (startedRef.current) {
        startedRef.current = false;
        setActive(false);
      }
    };
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.intersectionRatio >= 0.35) {
          if (!inside) {
            inside = true;
            if (!startedRef.current) {
              startedRef.current = true;
              setRun((value) => value + 1);
              setActive(true);
            }
          }
        } else if (
          entry.boundingClientRect.bottom < -40 ||
          entry.boundingClientRect.top > window.innerHeight + 40
        ) {
          stopInside();
        }
      },
      { threshold: [0, 0.35] },
    );
    observer.observe(target);

    // El IO no vuelve a disparar ya fuera de pantalla: la descarga bien
    // fuera (40px de margen) también se chequea en scroll.
    let ticking = false;
    const checkOut = () => {
      ticking = false;
      const rect = target.getBoundingClientRect();
      if (rect.bottom < -40 || rect.top > window.innerHeight + 40) {
        stopInside();
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(checkOut);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [reducedMotion, desktopMotion]);

  useEffect(() => {
    const start = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      setRun((value) => value + 1);
      setActive(true);
    };
    const stop = () => {
      if (!startedRef.current) return;
      startedRef.current = false;
      setActive(false);
    };

    const onVisibility = (event: Event) => {
      const detail = (event as CustomEvent<{ visible?: boolean }>).detail;
      if (detail?.visible) start();
      else if (detail && detail.visible === false) {
        // La proof (arriba) sale antes que el heading: no apagar el título
        // mientras la intro todavía se está leyendo en pantalla. En
        // desktop el pin manda con su propio evento, sin esta guarda.
        const desktop = window.matchMedia(MOTION_QUERY).matches;
        const rect = document
          .querySelector('.intro-copy')
          ?.getBoundingClientRect();
        if (
          desktop ||
          !rect ||
          rect.bottom < -40 ||
          rect.top > window.innerHeight + 40
        ) {
          stop();
        }
      }
    };

    window.addEventListener('intro:visibility', onVisibility);
    return () =>
      window.removeEventListener('intro:visibility', onVisibility);
  }, []);

  if (reducedMotion) {
    return (
      <span className="intro-heading__fallback">
        {t('title').split(t('accent'))[0]}<em>{t('accent')}</em>
      </span>
    );
  }

  if (!active) {
    return (
      <>
        <span className="text-type__sr">{t('title')}</span>
        <span aria-hidden="true" />
      </>
    );
  }

  return (
    <TextType
      key={run}
      text={[t('title')]}
      as="span"
      typingSpeed={30}
      pauseDuration={3200}
      loop={false}
      showCursor
      cursorStyle="bar"
      cursorBlinkDuration={0.55}
      cursorCharacter="_"
      cursorColor="currentColor"
      prefixColor="currentColor"
      prefix=""
      accentText={t('accent')}
    />
  );
}

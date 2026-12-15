'use client';

import { useEffect, useRef, useState } from 'react';
import TextType from './text-type';

export function IntroHeading() {
  const [active, setActive] = useState(false);
  const [run, setRun] = useState(0);
  const startedRef = useRef(false);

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
      else if (detail && detail.visible === false) stop();
    };

    window.addEventListener('intro:visibility', onVisibility);
    return () =>
      window.removeEventListener('intro:visibility', onVisibility);
  }, []);

  if (!active) {
    return (
      <>
        <span className="text-type__sr">Te presento mis proyectos.</span>
        <span aria-hidden="true" />
      </>
    );
  }

  return (
    <TextType
      key={run}
      text={['Te presento mis proyectos.']}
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
      accentText="mis proyectos."
    />
  );
}

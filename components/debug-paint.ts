/**
 * Pintado de las cajas de debug (`?debug=1`) de las dos regiones de scroll.
 *
 * Throttle con borde de salida: un paint que cae dentro de la ventana se
 * repinta una sola vez al vencer el plazo, con los valores vigentes en ese
 * momento. Sin el borde de salida, el último paint de un tween de snap se
 * pierde y, como en reposo nadie vuelve a pintar, la caja queda con el
 * progreso de hasta un intervalo antes del asentamiento (`progress` distinto
 * de `settled` y el start derivado, falso). `paint(true)` fuerza la escritura
 * inmediata y cancela el repintado pendiente. `dispose` limpia el timer.
 */
export type DebugPainter = {
  paint: (force?: boolean) => void;
  dispose: () => void;
};

export function createDebugPainter(
  write: () => void,
  waitMs = 100,
): DebugPainter {
  let lastPaint = 0;
  let timer: ReturnType<typeof setTimeout> | undefined;

  const run = () => {
    lastPaint = performance.now();
    write();
  };

  const paint = (force = false) => {
    const remaining = waitMs - (performance.now() - lastPaint);
    if (force || remaining <= 0) {
      if (timer) {
        clearTimeout(timer);
        timer = undefined;
      }
      run();
      return;
    }
    timer ??= setTimeout(() => {
      timer = undefined;
      run();
    }, remaining);
  };

  const dispose = () => {
    if (timer) clearTimeout(timer);
    timer = undefined;
  };

  return { paint, dispose };
}

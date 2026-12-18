import {
  LOGO_CYCLE_MS,
  REDUCED_MOTION_QUERY,
} from "@/components/motion-config";
import { logoAnimHtml } from "@/components/logo-anim";

/**
 * Cortina cyan de entrada al caso, disparada desde el botón «Ver caso».
 *
 * El primer barrido arranca en el clic, antes de que la navegación monte
 * el caso: mientras la página carga, la pantalla queda en cyan pleno
 * (`.is-covering`); cuando el caso adopta la cortina y su carga está
 * lista, corre el barrido de salida. Las dos animaciones se ejecutan
 * siempre y la carga va en el medio. Las reglas viven en globals.css
 * porque el home las necesita antes de cargar el chunk del caso.
 *
 * Estados en `data-case-curtain`: `enter` (recién disparada) → `adopted`
 * (CaseView es dueño) → `leaving` (saliendo).
 */

export const CASE_CURTAIN_SELECTOR = "[data-case-curtain]";
/** Espejo de `.is-leaving`: al vencer, la cortina ya salió del viewport. */
export const CASE_LEAVE_MS = 750;

const FAILSAFE_MS = 6000;
/** Marca de "vuelvo con barrido": sobrevive a una navegación de documento
 *  completo para que la home recree la cortina de salida al montar. */
export const CASE_EXIT_FLAG = "as-case-exit-sweep";

let curtainLogoSeq = 0;

/** Logo negro centrado sobre la cortina: aparece con el barrido y su ciclo
 *  (LOGO_CYCLE_MS) es el piso de permanencia antes de abrir. */
function injectCurtainLogo(curtain: HTMLElement) {
  curtain.innerHTML = `<span class="case__curtain-logo">${logoAnimHtml(
    "black",
    `as-curtain-logo-${++curtainLogoSeq}`,
  )}</span>`;
}

export function findCaseCurtain(): HTMLElement | null {
  return document.querySelector<HTMLElement>(CASE_CURTAIN_SELECTOR);
}

/**
 * Crea la cortina en el body y arranca el barrido de entrada de inmediato.
 * Devuelve la cortina creada (o la que ya estaba en camino); con
 * `prefers-reduced-motion` no crea nada y devuelve `null`.
 */
export function startCaseCurtain(): HTMLElement | null {
  if (typeof window === "undefined") return null;
  if (window.matchMedia(REDUCED_MOTION_QUERY).matches) return null;

  const existing = findCaseCurtain();
  if (existing && existing.dataset.caseCurtain !== "leaving") return existing;
  existing?.remove();

  const curtain = document.createElement("span");
  curtain.className = "case__curtain";
  curtain.dataset.caseCurtain = "enter";
  curtain.dataset.startedAt = String(performance.now());
  injectCurtainLogo(curtain);
  curtain.setAttribute("aria-hidden", "true");
  document.body.appendChild(curtain);
  // Sin este reflow, el navegador nunca pinta el estado fuera de pantalla
  // y la transición no tiene desde dónde correr.
  void curtain.offsetWidth;
  requestAnimationFrame(() => curtain.classList.add("is-covering"));

  // Failsafe: si la navegación nunca monta el caso, la pantalla no puede
  // quedar tapada. Si el caso ya la adoptó, él es el dueño de la salida.
  window.setTimeout(() => {
    if (curtain.dataset.caseCurtain === "enter") leaveCaseCurtain(curtain);
  }, FAILSAFE_MS);

  return curtain;
}

/** Barrido de salida: retira el cyan y borra el nodo al terminar. */
export function leaveCaseCurtain(curtain: HTMLElement | null | undefined): void {
  if (!curtain || curtain.dataset.caseCurtain === "leaving") return;
  curtain.dataset.caseCurtain = "leaving";
  curtain.classList.remove("is-covering");
  curtain.classList.add("is-leaving");
  window.setTimeout(() => curtain.remove(), CASE_LEAVE_MS + 50);
}

/**
 * Barrido de vuelta para la página completa: la cortina barre desde la
 * izquierda, cubre, recién ahí se navega y, cuando el caso ya no está en
 * el DOM, se retira hacia la derecha. Devuelve `false` con
 * `prefers-reduced-motion` (el llamador navega directo).
 */
export function playCaseExitSweep(navigate: () => void): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia(REDUCED_MOTION_QUERY).matches) return false;
  if (findCaseCurtain()?.dataset.caseCurtain === "exit") return true;

  const curtain = document.createElement("span");
  curtain.className = "case__curtain";
  curtain.dataset.caseCurtain = "exit";
  curtain.dataset.startedAt = String(performance.now());
  injectCurtainLogo(curtain);
  curtain.setAttribute("aria-hidden", "true");
  document.body.appendChild(curtain);
  void curtain.offsetWidth;
  requestAnimationFrame(() => curtain.classList.add("is-closing"));

  window.setTimeout(() => {
    try {
      sessionStorage.setItem(CASE_EXIT_FLAG, "1");
    } catch {
      // Sin storage (modo privado): queda el camino suave, sin recreación.
    }
    navigate();
    let revealed = false;
    const reveal = () => {
      if (revealed) return;
      revealed = true;
      observer.disconnect();
      try {
        sessionStorage.removeItem(CASE_EXIT_FLAG);
      } catch {
        // Ídem arriba.
      }
      // Micro pausa en cyan pleno (entrada y salida se leen como dos
      // barridos distintos) y mínimo un ciclo completo del logo.
      const elapsed =
        performance.now() - Number(curtain.dataset.startedAt ?? 0);
      const wait = Math.max(140, LOGO_CYCLE_MS - elapsed);
      window.setTimeout(() => {
        curtain.classList.remove("is-closing");
        curtain.classList.add("is-leaving");
        window.setTimeout(() => curtain.remove(), 800);
      }, wait);
    };
    const observer = new MutationObserver(() => {
      if (!document.querySelector(".case")) reveal();
    });
    observer.observe(document.body, { childList: true, subtree: true });
    // Failsafe: nunca dejar la pantalla tapada si la navegación no ocurre.
    window.setTimeout(reveal, 2000);
  }, 480);
  return true;
}

import { notFound } from "next/navigation";

/**
 * Catch-all dentro del segmento de idioma: cualquier subruta sin página
 * propia termina acá y `notFound()` renderiza `[locale]/not-found` dentro
 * del layout (fuentes y tokens del sistema Q incluidos), en vez del
 * not-found global sin layout (sin fuentes ni `lang`).
 */
export default function CatchAllPage() {
  notFound();
}

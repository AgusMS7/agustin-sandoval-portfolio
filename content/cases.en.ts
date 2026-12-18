import type { CaseStudy } from "./cases";

/**
 * Casos traducidos al inglés. `getCaseStudy(slug, "en")` busca acá primero;
 * mientras un caso no esté traducido, cae al español (pendiente del hito 7).
 */
export const caseStudiesEn: Partial<Record<string, CaseStudy>> = {};

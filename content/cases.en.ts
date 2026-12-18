import type { CaseStudy } from "./cases";
import { groasisEn } from "./cases/groasis.en";
import { sabrosoEn } from "./cases/sabroso.en";
import { symphoniacEn } from "./cases/symphoniac.en";
import { vestoriaEn } from "./cases/vestoria.en";

/**
 * Casos traducidos al inglés (hito 7). `getCaseStudy(slug, "en")` resuelve
 * acá; si un slug no está, cae al estudio en español.
 */
export const caseStudiesEn: Partial<Record<string, CaseStudy>> = {
  groasis: groasisEn,
  vestoria: vestoriaEn,
  symphoniac: symphoniacEn,
  sabroso: sabrosoEn,
};

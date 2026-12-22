import {
  DownloadLogo,
  GithubLogo,
  LinkedinLogo,
  MailLogo,
} from "@/components/footer-icons";
import { ActionButton } from "@/components/ui/action-button";
import { site } from "@/content/site";
import { getTranslations } from "next-intl/server";
import styles from "./site-footer.module.css";

const CVS = [
  {
    lang: "ES",
    flag: styles.cvEs,
    flagSvg: null,
    // Slug estable de la URL; el nombre visible de descarga va aparte.
    slug: "agustin-sandoval-cv-es.pdf",
    downloadName: "Agustín Sandoval CV Full Stack (Es).pdf",
  },
  {
    lang: "EN",
    flag: styles.cvEn,
    // Inline con preserveAspectRatio="none": se estira a todo el alto de
    // su mitad en todos los navegadores (sin bandas del fondo asomando).
    flagSvg: (
      <svg
        viewBox="0 0 19 10"
        preserveAspectRatio="none"
        focusable="false"
        aria-hidden="true"
      >
        <path fill="#fff" d="M0 0h19v10H0z" />
        <g fill="#b22234">
          <path d="M0 0h19v1H0zM0 2h19v1H0zM0 4h19v1H0zM0 6h19v1H0zM0 8h19v1H0z" />
        </g>
        <path fill="#3c3b6e" d="M0 0h7.6v5H0z" />
      </svg>
    ),
    slug: "agustin-sandoval-cv-en.pdf",
    downloadName: "Agustín Sandoval CV Full Stack (En).pdf",
  },
] as const;

export async function SiteFooter() {
  const t = await getTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.inner}`}>
        <span className={styles.backdrop} aria-hidden="true" />
        <div className={styles.identity}>
          <p className={styles.name}>Agustín Sandoval</p>
          <p className={styles.role}>Full-Stack Developer</p>
          <p className={styles.meta}>Mendoza, AR · GMT-3</p>
          <p className={styles.meta}>
            © {year} ·{" "}
            <a
              className={styles.license}
              href="https://github.com/AgusMS7/agustin-sandoval-portfolio/blob/main/LICENSE"
              target="_blank"
              rel="noreferrer noopener"
            >
              {t("mitLicense")}
            </a>
          </p>
        </div>

        <nav className={styles.actions} aria-label={t("contactLinksAria")}>
          <ActionButton
            label="Email"
            ariaLabel="Email"
            icon={<MailLogo />}
            tone="accent"
            href={`mailto:${site.email}`}
          />

          {/* CV: mismo botón, pero al hacer hover se parte en dos banderas
              clickeables, sin texto. */}
          <ActionButton
            label="CV"
            icon={<DownloadLogo />}
            tone="accent"
            as="div"
            className={styles.cv}
          >
            {CVS.map((cv) => (
              <a
                key={cv.lang}
                className={`${styles.cvHalf} ${cv.flag}`}
                href={`/cv/${cv.slug}`}
                download={cv.downloadName}
                aria-label={cv.lang === "ES" ? t("cvEsAria") : t("cvEnAria")}
              >
                {cv.flagSvg}
              </a>
            ))}
            <span className={styles.cvLabel} aria-hidden="true">
              CV
            </span>
          </ActionButton>

          <ActionButton
            label="GitHub"
            ariaLabel="GitHub"
            icon={<GithubLogo />}
            tone="ink"
            href={site.github}
            external
          />

          <ActionButton
            label="LinkedIn"
            ariaLabel="LinkedIn"
            icon={<LinkedinLogo />}
            tone="brand"
            href={site.linkedin}
            external
          />
        </nav>
      </div>
    </footer>
  );
}

import {
  DownloadLogo,
  GithubLogo,
  LinkedinLogo,
  MailLogo,
} from "@/components/footer-icons";
import { ActionButton } from "@/components/ui/action-button";
import { site } from "@/content/site";
import styles from "./site-footer.module.css";

const CVS = [
  {
    lang: "ES",
    flag: styles.cvEs,
    // Slug estable de la URL; el nombre visible de descarga va aparte.
    slug: "agustin-sandoval-cv-es.pdf",
    downloadName: "Agustín Sandoval CV (Es).pdf",
  },
  {
    lang: "EN",
    flag: styles.cvEn,
    slug: "agustin-sandoval-cv-en.pdf",
    downloadName: "Agustín Sandoval CV (En).pdf",
  },
] as const;

export function SiteFooter() {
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
              href="https://opensource.org/license/mit"
              target="_blank"
              rel="noreferrer noopener"
            >
              Licencia MIT
            </a>
          </p>
        </div>

        <nav className={styles.actions} aria-label="Links de contacto">
          <ActionButton
            label="Email"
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
                aria-label={`Descargar CV en ${cv.lang === "ES" ? "español" : "inglés"}`}
              />
            ))}
          </ActionButton>

          <ActionButton
            label="GitHub"
            icon={<GithubLogo />}
            tone="ink"
            href={site.github}
            external
          />

          <ActionButton
            label="LinkedIn"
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

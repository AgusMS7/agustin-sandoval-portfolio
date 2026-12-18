"use client";

import NextLink from "next/link";
import { Link as LocaleLink } from "@/i18n/navigation";
import { ArrowDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Icon } from "@/components/icon";
import { MOTION_QUERY } from "@/components/motion-config";
import { useActiveSection } from "@/components/use-active-section";
import { LanguageDropdown } from "@/components/language-dropdown";
import { sections } from "@/content/navigation";
import { site } from "@/content/site";
import { scrollToY } from "@/lib/scroll";

export function SiteHeader() {
  const t = useTranslations("nav");
  const active = useActiveSection();
  const labelFor = (id: string) =>
    id === "proyectos"
      ? t("projects")
      : id === "experiencia"
        ? t("experience")
        : id === "sobre-mi"
          ? t("about")
          : t("contact");
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const path = window.location.pathname;
    const isHome = path === "/" || path === "/es" || path === "/en";
    if (!isHome) {
      const frame = requestAnimationFrame(() => setCompact(true));
      return () => cancelAnimationFrame(frame);
    }

    let lastY = window.scrollY;

    const updateCompact = () => {
      const y = window.scrollY;
      const goingDown = y >= lastY;

      if (goingDown && y > 40) setCompact(true);
      if (!goingDown && y < 20) setCompact(false);

      lastY = y;
    };

    updateCompact();
    window.addEventListener("scroll", updateCompact, { passive: true });

    return () => window.removeEventListener("scroll", updateCompact);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 721px)");
    const onChange = () => {
      if (desktop.matches) setOpen(false);
    };

    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  const primarySections = sections.filter((section) => section.id !== "contacto");
  // La marca vuelve al hero (progreso 0). En desktop con pin lo resuelve el
  // handler global del hero en captura (antes de que este onClick corra):
  // acá solo se cierra el panel, sin repetir el salto. Sin pin
  // (mobile/reduced) este click lleva la vista a 0. Fuera de la home, el
  // href="/" navega normalmente.
  const handleBrand = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    const path = window.location.pathname;
    if (path !== "/" && path !== "/es" && path !== "/en") return;
    setOpen(false);
    if (event.defaultPrevented || window.matchMedia(MOTION_QUERY).matches) {
      return;
    }
    event.preventDefault();
    scrollToY(0, { instant: true });
  };

  // Destino de scroll guionado por sección: el header no conoce las paradas,
  // solo el nombre del destino; cada región resuelve la suya.
  const targetFor = (id: string) =>
    id === "proyectos"
      ? "projects"
      : id === "experiencia"
        ? "experience"
        : id === "sobre-mi"
          ? "about"
          : id === "contacto"
            ? "contact"
            : undefined;

  return (
    <header className={`nav${compact ? " is-compact" : ""}`}>
      <div className="wrap nav-inner">
        <div className="brand-group">
          <LocaleLink
            className="brand"
            href="/"
            data-target-section="hero"
            aria-label={t("homeAria", { name: site.name })}
            onClick={handleBrand}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="brand-logo"
              src="/brand/logo.svg"
              alt=""
              width={32}
              height={28}
              aria-hidden="true"
            />
            <span className="brand-name">
              {site.name}
            </span>
          </LocaleLink>
          <span className="brand-meta mono-label muted" data-header-info>
            Full-stack developer · Mendoza, AR
          </span>
        </div>

        <div className="nav-actions">
          {/* Links y selector de idioma comparten celda: se alternan en el
              mismo lugar sin dejar hueco ni mover a Contacto. */}
          <div className="nav-swap">
            <div className="nav-desktop">
              <nav className="nav-links" aria-label={t("mainAria")} data-header-links>
                {primarySections.map((section) => (
                  <NextLink
                    key={section.id}
                    className={`nav-link${active === section.id ? " is-active" : ""}`}
                    href={section.href}
                    data-target-section={targetFor(section.id)}
                    aria-current={active === section.id ? "location" : undefined}
                  >
                    {labelFor(section.id)}
                  </NextLink>
                ))}
              </nav>
            </div>

            <LanguageDropdown />
          </div>

          <NextLink
            className={`nav-contact cta-wipe${active === "contacto" ? " is-active" : ""}`}
            href="#contacto"
            data-target-section="contact"
            data-header-contact
            aria-current={active === "contacto" ? "location" : undefined}
          >
            <span className="cta-wipe__fill" aria-hidden="true" />
            <span className="cta-wipe__content">
              {t("contact")}
              <span className="cta-arrow" aria-hidden="true">
                <Icon icon={ArrowDown} size={18} strokeWidth={1.5} />
              </span>
            </span>
          </NextLink>

          <button
            ref={toggleRef}
            className={`nav-toggle${open ? " is-open" : ""}`}
            data-header-toggle
            type="button"
            aria-expanded={open}
            aria-controls="nav-panel"
            aria-label={open ? t("closeIndex") : t("openIndex")}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="nav-toggle-bars" aria-hidden="true">
              <span className="nav-toggle-bar" />
              <span className="nav-toggle-bar" />
              <span className="nav-toggle-bar" />
            </span>
          </button>
        </div>
      </div>

      <div className="nav-panel" id="nav-panel" hidden={!open}>
        <div className="wrap nav-panel-inner">
          <span className="nav-panel-label">{t("sections")}</span>

          {primarySections.map((section) => (
            <NextLink
              key={section.id}
              className={`nav-panel-link${active === section.id ? " is-active" : ""}`}
              href={section.href}
              data-target-section={targetFor(section.id)}
              aria-current={active === section.id ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {labelFor(section.id)}
              <span className="nav-panel-arrow" aria-hidden="true">
                <Icon icon={ArrowDown} size={16} />
              </span>
            </NextLink>
          ))}

          <NextLink
            className={`nav-contact nav-panel-contact${active === "contacto" ? " is-active" : ""}`}
            href="#contacto"
            data-target-section="contact"
            aria-current={active === "contacto" ? "location" : undefined}
            onClick={() => setOpen(false)}
          >
            <span className="nav-panel-contact-label">{t("contact")}</span>
            <span className="nav-panel-contact-block" aria-hidden="true">
              <Icon icon={ArrowDown} size={18} strokeWidth={1.5} />
            </span>
          </NextLink>
        </div>
      </div>
    </header>
  );
}

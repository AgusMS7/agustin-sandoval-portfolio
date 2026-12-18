"use client";

import { ChevronDown } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState } from "react";
import { LOCALES, type Locale } from "@/i18n/routing";
import styles from "./language-dropdown.module.css";

function Flag({ locale }: { locale: Locale }) {
  if (locale === "es") {
    return (
      <>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={styles.flag}
          src="/icons/flag-ar.svg"
          alt=""
          width={24}
          height={16}
          aria-hidden="true"
        />
      </>
    );
  }
  return (
    <svg
      className={styles.flag}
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
  );
}

/**
 * Selector de idioma del hero (hito 7): único lugar del sitio con switch de
 * idioma. Disclosure con links reales a la misma página en el otro locale.
 */
export function LanguageDropdown() {
  const locale = useLocale() as Locale;
  const t = useTranslations("language");
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (
        rootRef.current &&
        !rootRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  const [pendingLocale, setPendingLocale] = useState<Locale | null>(null);

  useEffect(() => {
    if (!pendingLocale) return;
    document.cookie = `NEXT_LOCALE=${pendingLocale}; path=/; max-age=31536000; samesite=lax`;
  }, [pendingLocale]);

  const remember = (next: Locale) => {
    setPendingLocale(next);
  };

  return (
    <div ref={rootRef} className={styles.root}>
      <button
        ref={buttonRef}
        type="button"
        className={styles.button}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={t("current", {
          language: locale === "es" ? t("es") : t("en"),
        })}
        onClick={() => setOpen((value) => !value)}
      >
        <Flag locale={locale} />
        <span aria-hidden="true">{locale.toUpperCase()}</span>
        <ChevronDown size={14} aria-hidden="true" />
      </button>

      <ul id={panelId} className={styles.panel} hidden={!open}>
        {LOCALES.map((option) => (
          <li key={option}>
            <a
              className={styles.option}
              href={option === "es" ? "/es" : "/en"}
              hrefLang={option}
              lang={option}
              aria-current={option === locale ? "true" : undefined}
              onClick={() => remember(option)}
            >
              <Flag locale={option} />
              <span>{option === "es" ? t("es") : t("en")}</span>
              {option === locale ? (
                <span className={styles.marker} aria-hidden="true" />
              ) : null}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

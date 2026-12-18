"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/i18n/routing";
import "./globals.css";

/**
 * 404 global: las rutas sin match no caen en `[locale]/not-found` (ese cubre
 * el `notFound()` de páginas), así que este archivo atiende todo lo demás.
 * Cliente a propósito: leer headers/getLocale acá volvía dinámicas todas las
 * rutas. El locale se deriva del pathname ya montado; el prerender es ES.
 */
const copy: Record<Locale, { error: string; aria: string; message: string; back: string }> = {
  es: {
    error: "Error",
    aria: "Página no encontrada",
    message: "La dirección que buscás no existe en este sitio o cambió de lugar.",
    back: "Volver al inicio",
  },
  en: {
    error: "Error",
    aria: "Page not found",
    message: "The address you are looking for does not exist on this site or has moved.",
    back: "Back to home",
  },
};

export default function GlobalNotFound() {
  const pathname = usePathname();
  const locale: Locale =
    pathname?.split("/").filter(Boolean)[0] === "en" ? "en" : "es";

  const t = copy[locale];

  return (
    <main
      id="contenido"
      style={{
        display: "grid",
        placeItems: "center",
        minHeight: "100svh",
        padding: "96px 0 80px",
        backgroundColor: "var(--paper, #0b0c0e)",
        color: "var(--ink, #f2f2ef)",
      }}
    >
      <div className="wrap" style={{ textAlign: "center" }}>
        <p
          className="mono-label"
          style={{ color: "var(--muted)", marginBottom: 8 }}
        >
          {t.error}
        </p>
        <h1
          aria-label={t.aria}
          style={{
            fontSize: "clamp(7rem, 26vw, 15rem)",
            fontWeight: 600,
            letterSpacing: "-0.06em",
            lineHeight: 0.88,
          }}
        >
          <span aria-hidden="true">
            404<span style={{ color: "var(--accent)" }}>.</span>
          </span>
        </h1>
        <div
          aria-hidden="true"
          style={{
            width: 72,
            height: 1,
            background: "var(--accent)",
            margin: "36px auto 0",
          }}
        />
        <p
          style={{
            color: "var(--muted)",
            fontSize: "var(--fs-body)",
            lineHeight: 1.62,
            margin: "28px auto 0",
            maxWidth: "44ch",
          }}
        >
          {t.message}
        </p>
        <Link
          href={locale === "en" ? "/en" : "/es"}
          style={{
            display: "inline-flex",
            minHeight: 44,
            alignItems: "center",
            marginTop: 36,
            color: "var(--accent)",
            fontFamily: "var(--font-ibm-plex-mono), monospace",
            fontSize: "var(--fs-button)",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            textDecoration: "underline",
            textUnderlineOffset: 4,
          }}
        >
          {t.back}
        </Link>
      </div>
    </main>
  );
}

import { headers } from "next/headers";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";

/**
 * 404 global: las rutas sin match no caen en `[locale]/not-found` (ese cubre
 * el `notFound()` de páginas), así que este archivo atiende todo lo demás.
 * El locale sale del primer segmento de la URL (x-next-url); sin prefijo
 * válido se usa español.
 */
export default async function GlobalNotFound() {
  const headersList = await headers();
  const pathname = headersList.get("x-next-url") ?? "";
  const firstSegment = pathname.split("/").filter(Boolean)[0];
  const locale: Locale = firstSegment === "en" ? "en" : "es";
  const t = await getTranslations({ locale, namespace: "notFound" });

  return (
    <main
      id="contenido"
      style={{
        display: "grid",
        placeItems: "center",
        minHeight: "100svh",
        padding: "96px 0 80px",
      }}
    >
      <div className="wrap" style={{ textAlign: "center" }}>
        <p
          className="mono-label"
          style={{ color: "var(--muted)", marginBottom: 8 }}
        >
          {t("error")}
        </p>
        <h1
          aria-label={t("aria")}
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
          {t("message")}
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
          {t("back")}
        </Link>
      </div>
    </main>
  );
}

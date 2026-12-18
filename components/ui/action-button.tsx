import type { ReactNode } from "react";
import styles from "./action-button.module.css";

type ActionTone = "accent" | "ink" | "brand" | "wip" | "muted";

const TONE_CLASS: Record<ActionTone, string> = {
  accent: styles.toneAccent,
  ink: styles.toneInk,
  brand: styles.toneBrand,
  wip: styles.toneWip,
  muted: styles.toneMuted,
};

type ActionButtonProps = {
  label: string;
  /** Nombre accesible cuando el label visible se oculta (footer mobile). */
  ariaLabel?: string;
  /** Aclaración secundaria al lado del label (ej. "(Próximamente)"). */
  hint?: string;
  icon: ReactNode;
  tone?: ActionTone;
  href?: string;
  external?: boolean;
  download?: string;
  disabled?: boolean;
  fullWidth?: boolean;
  /** Contenedor cuando no es link ni botón (ej. CV con dos banderas). */
  as?: "div";
  className?: string;
  children?: ReactNode;
};

/**
 * Botón de acción del sistema Q, extraído del footer. Sin radios, con el
 * ícono como bloque de color a la derecha que se expande en hover/focus.
 */
export function ActionButton({
  label,
  ariaLabel,
  hint,
  icon,
  tone = "accent",
  href,
  external = false,
  download,
  disabled = false,
  fullWidth = false,
  as,
  className,
  children,
}: ActionButtonProps) {
  const classes = [
    styles.action,
    TONE_CLASS[tone],
    fullWidth ? styles.full : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      <span className={styles.text} data-action-text>
        {label}
        {hint ? <span className={styles.hint}>{" "}{hint}</span> : null}
      </span>
      <span className={styles.icon} aria-hidden="true">
        {icon}
      </span>
      {children}
    </>
  );

  if (href) {
    return (
      <a
        className={classes}
        aria-label={ariaLabel}
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer noopener" : undefined}
        download={download}
      >
        {content}
      </a>
    );
  }

  if (as === "div") {
    return <div className={classes}>{content}</div>;
  }

  return (
    <button
      type="button"
      className={classes}
      aria-label={ariaLabel}
      disabled={disabled}
      aria-disabled={disabled || undefined}
    >
      {content}
    </button>
  );
}

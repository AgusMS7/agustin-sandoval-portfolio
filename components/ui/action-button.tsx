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

type ActionButtonBaseProps = {
  label: string;
  /** Nombre accesible cuando el label visible se oculta (footer mobile). */
  ariaLabel?: string;
  icon: ReactNode;
  tone?: ActionTone;
  fullWidth?: boolean;
  className?: string;
  children?: ReactNode;
};

/**
 * Botón de acción del sistema Q, extraído del footer. Sin radios, con el
 * ícono como bloque de color a la derecha que se expande en hover/focus.
 * Todo ActionButton navega: o es un link (`href`) o es un contenedor
 * (`as="div"`, ej. el CV con dos banderas). No hay variante botón inerte.
 */
export type ActionButtonProps = ActionButtonBaseProps &
  (
    | { href: string; external?: boolean; as?: undefined }
    | { href?: undefined; external?: undefined; as: "div" }
  );

export function ActionButton(props: ActionButtonProps) {
  const {
    label,
    ariaLabel,
    icon,
    tone = "accent",
    fullWidth = false,
    className,
    children,
  } = props;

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
      </span>
      <span className={styles.icon} aria-hidden="true">
        {icon}
      </span>
      {children}
    </>
  );

  if (props.as === "div") {
    return <div className={classes}>{content}</div>;
  }

  return (
    <a
      className={classes}
      aria-label={ariaLabel}
      href={props.href}
      target={props.external ? "_blank" : undefined}
      rel={props.external ? "noreferrer noopener" : undefined}
    >
      {content}
    </a>
  );
}

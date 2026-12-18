"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type KeyboardEvent,
  type RefObject,
} from "react";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import { site } from "@/content/site";
import styles from "./contact-terminal.module.css";

type FieldName = "nombre" | "email" | "asunto" | "mensaje";
type Status = "idle" | "sending" | "sent" | "error";

type FieldConfig = {
  name: FieldName;
  // Tipo esperado para la validación propia del formulario.
  type: "text" | "email";
  // Todos los campos se renderizan como text: type="email" no expone la
  // selección (selectionStart) en todos los navegadores y el bloque no podría
  // seguir al caret. inputMode mantiene el teclado de email en mobile.
  inputMode?: "email";
  maxLength: number;
  placeholder: string;
  autoComplete?: string;
  multiline?: boolean;
};

const FIELDS: FieldConfig[] = [
  {
    name: "nombre",
    type: "text",
    placeholder: "tu nombre",
    autoComplete: "name",
    maxLength: 80,
  },
  {
    name: "email",
    type: "email",
    inputMode: "email",
    placeholder: "vos@dominio.com",
    autoComplete: "email",
    maxLength: 120,
  },
  {
    name: "asunto",
    type: "text",
    placeholder: "de qué se trata",
    maxLength: 120,
  },
  {
    name: "mensaje",
    type: "text",
    placeholder: "describime tu idea",
    multiline: true,
    maxLength: 300,
  },
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Sitekey pública del proxy de hCaptcha de Web3Forms para el plan free.
// En planes pagos se puede usar una propia desde el dashboard.
const HCAPTCHA_SITEKEY = "50b2fe65-b00b-4b9e-ad62-3ba471098be2";

type TerminalFieldProps = FieldConfig & {
  active: boolean;
  error?: string;
  onFocusField: (name: FieldName) => void;
  onInputField: (name: FieldName) => void;
};

/**
 * Campo de terminal: el input real queda transparente de caret y un bloque
 * celeste se posiciona sobre un espejo de texto con la misma tipografía y
 * ancho. El bloque es decorativo; el campo sigue siendo el input accesible.
 */
function TerminalField({
  name,
  inputMode,
  maxLength,
  placeholder,
  autoComplete,
  multiline,
  active,
  error,
  onFocusField,
  onInputField,
}: TerminalFieldProps) {
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);
  const mirrorRef = useRef<HTMLSpanElement>(null);
  const caretRef = useRef<HTMLSpanElement>(null);
  const errorId = useId();
  const [filled, setFilled] = useState(false);
  const [count, setCount] = useState(0);

  const syncCaret = useCallback(() => {
    const input = inputRef.current;
    const mirror = mirrorRef.current;
    const caret = caretRef.current;
    if (!input || !mirror || !caret) return;

    // Posición real del caret cuando el navegador la expone; si no, el bloque
    // se queda al final del valor.
    let position = input.value.length;
    try {
      const start = input.selectionStart;
      if (document.activeElement === input && start !== null) {
        position = Math.min(start, input.value.length);
      }
    } catch {
      // Algunos tipos de input no exponen selectionStart.
    }
    mirror.textContent = input.value.slice(0, position);
    const marker = document.createElement("span");
    marker.textContent = "\u200b";
    mirror.appendChild(marker);

    const mirrorRect = mirror.getBoundingClientRect();
    const markerRect = marker.getBoundingClientRect();
    caret.style.transform = `translate(${markerRect.left - mirrorRect.left}px, ${markerRect.top - mirrorRect.top}px)`;
  }, []);

  // El caret del navegador está oculto: el bloque debe seguir cada movimiento
  // (flechas, Home/End, clic, arrastre). `selectionchange` cubre los cambios de
  // selección que no llegan como keyup en todos los navegadores.
  useEffect(() => {
    const input = inputRef.current;
    if (!input) return;
    const handleSelectionChange = () => {
      if (document.activeElement === input) syncCaret();
    };
    document.addEventListener("selectionchange", handleSelectionChange);
    return () =>
      document.removeEventListener("selectionchange", handleSelectionChange);
  }, [syncCaret]);

  const grow = (element: HTMLTextAreaElement) => {
    element.style.height = "auto";
    element.style.height = `${element.scrollHeight}px`;
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== "Enter") return;
    event.preventDefault();
    const form = event.currentTarget.form;
    if (!form) return;
    const controls = Array.from(
      form.querySelectorAll<HTMLElement>("input, textarea"),
    ).filter((element) => !element.hasAttribute("aria-hidden"));
    const index = controls.indexOf(event.currentTarget);
    controls[index + 1]?.focus();
  };

  const shared = {
    name,
    placeholder,
    autoComplete,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
    onFocus: () => {
      onFocusField(name);
      syncCaret();
    },
    onKeyUp: () => syncCaret(),
    onClick: () => syncCaret(),
    onSelect: () => syncCaret(),
    onBlur: () => syncCaret(),
  };

  return (
    <label
      className={styles.field}
      data-active={active ? "true" : undefined}
      data-filled={filled ? "true" : undefined}
      data-error={error ? "true" : undefined}
    >
      <span className={styles.label}>{name}</span>
      <span className={styles.control}>
        {multiline ? (
          <textarea
            {...shared}
            ref={inputRef as RefObject<HTMLTextAreaElement>}
            className={styles.input}
            rows={3}
            maxLength={maxLength}
            required
            onInput={(event) => {
              grow(event.currentTarget);
              setFilled(Boolean(event.currentTarget.value));
              setCount(event.currentTarget.value.length);
              onInputField(name);
              syncCaret();
            }}
            onScroll={() => syncCaret()}
          />
        ) : (
          <input
            {...shared}
            ref={inputRef as RefObject<HTMLInputElement>}
            className={styles.input}
            type="text"
            inputMode={inputMode}
            maxLength={maxLength}
            required
            onInput={(event) => {
              setFilled(Boolean(event.currentTarget.value));
              onInputField(name);
              syncCaret();
            }}
            onKeyDown={handleKeyDown}
          />
        )}
        {error ? (
          <span className={styles.errorMark} aria-hidden="true">
            *
          </span>
        ) : null}
        <span ref={caretRef} className={styles.caret} aria-hidden="true" />
        <span
          ref={mirrorRef}
          className={`${styles.mirror}${multiline ? "" : ` ${styles.mirrorSingle}`}`}
          aria-hidden="true"
        />
        {multiline ? (
          <span className={styles.counter} aria-hidden="true">
            {count}/{maxLength}
          </span>
        ) : null}
      </span>
      {error ? (
        <span className={styles.srOnly} id={errorId}>
          {error}
        </span>
      ) : null}
    </label>
  );
}

/**
 * Panel de la terminal de contacto (escena 11). Lo monta ContactChapter dentro
 * de su stage pinneado: acá no hay sección, H2 ni ScrollTrigger propios.
 */
export function ContactTerminalPanel() {
  const [active, setActive] = useState<FieldName>("nombre");
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [sentAt, setSentAt] = useState("");
  const [sentTo, setSentTo] = useState<{ nombre: string; email: string } | null>(
    null,
  );
  const [formKey, setFormKey] = useState(0);
  const [captchaToken, setCaptchaToken] = useState("");
  const captchaRef = useRef<HCaptcha>(null);

  const resetCaptcha = () => {
    captchaRef.current?.resetCaptcha();
    setCaptchaToken("");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const nextErrors: Partial<Record<FieldName, string>> = {};
    FIELDS.forEach((field) => {
      const value = String(data.get(field.name) ?? "").trim();
      if (!value) {
        nextErrors[field.name] = "campo requerido";
      } else if (field.type === "email" && !EMAIL_PATTERN.test(value)) {
        nextErrors[field.name] = "email inválido";
      }
    });
    setErrors(nextErrors);

    const firstError = FIELDS.find((field) => nextErrors[field.name]);
    if (firstError) {
      const control = form.elements.namedItem(firstError.name);
      if (control instanceof HTMLElement) control.focus();
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (!accessKey) {
      setStatus("error");
      return;
    }

    // hCaptcha invisible: sin token, ejecutar abre el popup y el envío sigue
    // solo cuando el usuario lo resuelve.
    let token = captchaToken;
    if (!token) {
      try {
        const result = await captchaRef.current?.execute({ async: true });
        token = result?.response ?? "";
      } catch {
        token = "";
      }
      if (!token) {
        setStatus("error");
        return;
      }
      setCaptchaToken(token);
    }

    data.append("access_key", accessKey);
    data.append("h-captcha-response", token);
    data.append("subject", `Portfolio · ${String(data.get("asunto") ?? "")}`);
    data.append("replyto", String(data.get("email") ?? ""));
    data.append("from_name", String(data.get("nombre") ?? ""));

    setStatus("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const result = (await response.json()) as { success?: boolean };
      if (result.success) {
        setSentAt(
          new Date().toLocaleTimeString("es-AR", {
            hour: "2-digit",
            minute: "2-digit",
          }),
        );
        setSentTo({
          nombre: String(data.get("nombre") ?? "").trim(),
          email: String(data.get("email") ?? "").trim(),
        });
        setStatus("sent");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      // El token es de un solo uso: se descarta haya ido bien o mal.
      resetCaptcha();
    }
  };

  const handleReset = () => {
    setErrors({});
    setStatus("idle");
    setSentAt("");
    setSentTo(null);
    setActive("nombre");
    resetCaptcha();
    setFormKey((key) => key + 1);
  };

  const handleFieldInput = (name: FieldName) => {
    setActive(name);
    setErrors((previous) => {
      if (!previous[name]) return previous;
      const next = { ...previous };
      delete next[name];
      return next;
    });
    // Editar después de enviar vuelve la terminal a modo normal.
    setStatus((previous) =>
      previous === "sent" || previous === "error" ? "idle" : previous,
    );
  };

  const errorNames = FIELDS.filter((field) => errors[field.name]).map(
    (field) => field.name,
  );
  const mode =
    status === "sending"
      ? { label: "SENDING", value: "", error: false }
      : status === "sent"
        ? { label: "SENT", value: sentAt, error: false }
        : errorNames.length
          ? { label: "ERROR", value: errorNames.join(", "), error: true }
          : status === "error"
            ? { label: "ERROR", value: "envío", error: true }
            : { label: "INSERT", value: active, error: false };

  // Si el texto del estado supera su campo, se desplaza tipo banda adentro
  // (medido contra el ancho real disponible) en vez de estirar la terminal.
  const modeRef = useRef<HTMLSpanElement>(null);
  const [modeShift, setModeShift] = useState(0);
  useEffect(() => {
    const measure = () => {
      const el = modeRef.current;
      if (!el) return;
      setModeShift(Math.max(0, el.scrollWidth - el.clientWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [mode.label, mode.value, mode.error]);

  // El correo de la línea de comando hace lo mismo que el modo: si no entra
  // en su campo, se desplaza tipo banda adentro sin partirse en dos líneas.
  const mailRef = useRef<HTMLAnchorElement>(null);
  const mailTextRef = useRef<HTMLSpanElement>(null);
  const [mailShift, setMailShift] = useState(0);
  useEffect(() => {
    const measureMail = () => {
      const box = mailRef.current;
      const text = mailTextRef.current;
      if (!box || !text) return;
      // scrollWidth no aplica a elementos inline: se mide el rango del texto.
      const range = document.createRange();
      range.selectNodeContents(text);
      const textWidth = range.getBoundingClientRect().width;
      const overflow = Math.max(0, Math.round(textWidth) - box.clientWidth);
      // Recorrido extra al final: que se note aunque desborde poco.
      setMailShift(overflow > 0 ? overflow + 24 : 0);
    };
    measureMail();
    // La fuente web puede cargar después de la primera medición y cambiar
    // el ancho real: re-medir al terminar de cargar y ante cambios de ancho.
    document.fonts?.ready.then(measureMail).catch(() => undefined);
    const box = mailRef.current;
    const observer = box ? new ResizeObserver(measureMail) : null;
    observer?.observe(box as HTMLAnchorElement);
    window.addEventListener("resize", measureMail);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", measureMail);
    };
  }, [status]);

  return (
    <div className={styles.terminal} data-terminal data-open="true">
      <div className={styles.chrome}>
        <span className={styles.dots} aria-hidden="true">
          ● ● ●
        </span>
        <span className={styles.chromeTitle}>contacto.sh</span>
      </div>

      <div className={styles.body} data-terminal-content>
        <p className={styles.cmd}>
          {status === "error" ? (
            <>
              <span className={styles.errorTag}>[ERR]</span>
              <span>no se pudo enviar, escribime a</span>
              <a
                ref={mailRef}
                className={styles.mail}
                href={`mailto:${site.email}`}
              >
                <span
                  ref={mailTextRef}
                  className={mailShift > 0 ? styles.mailBand : undefined}
                  style={
                    mailShift > 0
                      ? ({ "--mail-shift": `${mailShift}px` } as CSSProperties)
                      : undefined
                  }
                >
                  {site.email}
                </span>
              </a>
            </>
          ) : (
            <>
              <span className={styles.prompt} aria-hidden="true">
                $
              </span>
              <span className={styles.command}>send</span>
              <span className={styles.flag}>--mail</span>
              <a
                ref={mailRef}
                className={styles.mail}
                href={`mailto:${site.email}`}
              >
                <span
                  ref={mailTextRef}
                  className={mailShift > 0 ? styles.mailBand : undefined}
                  style={
                    mailShift > 0
                      ? ({ "--mail-shift": `${mailShift}px` } as CSSProperties)
                      : undefined
                  }
                >
                  {site.email}
                </span>
              </a>
            </>
          )}
        </p>

        {/* Región viva persistente: anuncia el resultado sin mover el foco. */}
        <p className={styles.srOnly} role="status" aria-live="polite">
          {status === "sent"
            ? `Mensaje enviado a las ${sentAt}. Te respondo a ${sentTo?.email ?? ""}.`
            : status === "error"
              ? "No se pudo enviar el mensaje."
              : ""}
        </p>

        {status === "sent" ? (
          <div className={styles.receipt}>
            <p className={styles.ok}>[ OK ] mail enviado · {sentAt}</p>
            <p className={styles.output}>
              &gt; gracias, {sentTo?.nombre}. te respondo a {sentTo?.email}.
            </p>
          </div>
        ) : (
          <form
            id="contacto-form"
            key={formKey}
            onSubmit={handleSubmit}
            noValidate
          >
            {FIELDS.map((field) => (
                <TerminalField
                  key={field.name}
                  {...field}
                  active={active === field.name}
                  error={errors[field.name]}
                  onFocusField={setActive}
                  onInputField={handleFieldInput}
                />
            ))}
            <input
              type="checkbox"
              name="botcheck"
              className={styles.honeypot}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />
          </form>
        )}
        <HCaptcha
          ref={captchaRef}
          sitekey={HCAPTCHA_SITEKEY}
          size="invisible"
          reCaptchaCompat={false}
          languageOverride="es"
          onVerify={(token) => setCaptchaToken(token)}
          onExpire={() => setCaptchaToken("")}
          onError={() => setCaptchaToken("")}
        />
      </div>

      <div className={styles.statusbar} data-terminal-content>
        <span
          ref={modeRef}
          className={`${styles.mode}${mode.error ? ` ${styles.modeError}` : ""}`}
        >
          <span
            className={modeShift > 0 ? styles.modeBand : undefined}
            style={
              modeShift > 0
                ? ({ "--mode-shift": `${modeShift}px` } as CSSProperties)
                : undefined
            }
          >
            -- {mode.label}
            {mode.value ? (
              <>
                : <b>{mode.value}</b>
              </>
            ) : null}{" "}
            --
          </span>
        </span>
        <button
          className={styles.send}
          type={status === "sent" ? "button" : "submit"}
          form={status === "sent" ? undefined : "contacto-form"}
          onClick={status === "sent" ? handleReset : undefined}
          disabled={status === "sending"}
        >
          {status === "sent" ? (
            <>
              otra vez <span aria-hidden="true">↩</span>
            </>
          ) : status === "sending" ? (
            "enviando…"
          ) : (
            <>
              enviar <span aria-hidden="true">⏎</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export default ContactTerminalPanel;

type WindowTerminalIconProps = {
  className?: string;
  strokeWidth?: number;
};

/**
 * Coolicons `window-terminal-duotone-sharp` (Iconify), separado en tres
 * trazos para poder animar la apertura: barra de título, ventana y prompt.
 */
export function WindowTerminalIcon({
  className,
  strokeWidth = 2,
}: WindowTerminalIconProps) {
  return (
    <svg
      className={className}
      data-terminal-icon
      xmlns="http://www.w3.org/2000/svg"
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        data-terminal-bar
        fill="currentColor"
        fillOpacity=".2"
        d="M3 4h18v4H3Z"
      />
      <path
        data-terminal-window
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={strokeWidth}
        d="M3 8V4h18v16H3zm0 0h18"
      />
      <path
        data-terminal-prompt
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={strokeWidth}
        d="M7 12l2 2l-2 2m6 0h4"
      />
    </svg>
  );
}

export default WindowTerminalIcon;

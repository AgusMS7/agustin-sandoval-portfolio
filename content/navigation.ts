export const sections = [
  {
    id: "proyectos",
    label: "Proyectos",
    href: "#proyectos",
  },
  {
    id: "experiencia",
    label: "Experiencia y formación",
    href: "#experiencia",
  },
  {
    id: "sobre-mi",
    label: "Sobre mí",
    // Sin pin, el ancla cae en la preview (foto + título), la misma parada
    // «preview» de desktop; la sección de lectura conserva id="sobre-mi".
    href: "#sobre-mi-preview",
  },
  {
    id: "contacto",
    label: "Contacto",
    href: "#contacto",
  },
] as const;

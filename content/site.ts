export type ProjectStatus = "live" | "wip" | "closed";

export type Project = {
  index: string;
  title: string;
  status: ProjectStatus;
  statusLabel: string;
  description: string;
  context: string;
  year: string;
  stack: string[];
  href: string;
  external: boolean;
};

export type TimelineItem = {
  year: string;
  title: string;
  description: string;
  meta: string;
};

export type Principle = {
  index: string;
  title: string;
  description: string;
};

export const site = {
  name: "Agustín Sandoval",
  role: "Full-stack",
  email: "agustin.matias.sandoval@gmail.com",
  github: "https://github.com/AgusMS7",
  linkedin: "https://www.linkedin.com/in/agustin-sandoval7/",
  location: "Mendoza, Argentina",
  availability: "Disponible full-time. Remoto o Mendoza, Argentina. Inglés B2.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://agustinsandoval.is-a.dev",
} as const;

export const projects: Project[] = [
  {
    index: "01",
    title: "Groasis",
    status: "wip",
    statusLabel: "En construcción",
    description:
      "Producto propio para negocios de estética: agenda, multi-tenant y datos con RLS.",
    context: "Producto propio",
    year: "2026",
    stack: ["Next.js", "Prisma", "PostgreSQL", "Auth.js"],
    href: "#contacto",
    external: false,
  },
  {
    index: "02",
    title: "Vestoria",
    status: "live",
    statusLabel: "En producción",
    description:
      "Biblioteca digital para una clienta real. Demo pública con datos ficticios y 49 tests.",
    context: "Cliente real",
    year: "2025",
    stack: ["Next.js", "Drive API", "Vercel"],
    href: "https://vestoria-demo.vercel.app",
    external: true,
  },
  {
    index: "03",
    title: "Symphoniac",
    status: "live",
    statusLabel: "Demo en vivo",
    description:
      "Catálogo full-stack: React + Spring Boot, 24 endpoints, 120 tests y Docker.",
    context: "Demo full-stack",
    year: "2025",
    stack: ["React", "Spring Boot", "PostgreSQL", "Docker"],
    href: "https://symphoniac-demo.vercel.app",
    external: true,
  },
  {
    index: "04",
    title: "Sabroso",
    status: "closed",
    statusLabel: "Cerrado",
    description:
      "Gestión de restaurantes en equipo de 3: 25 tablas, multi-sucursal y generación de PDF.",
    context: "Proyecto final",
    year: "2025",
    stack: ["NestJS", "React", "PostgreSQL", "Auth0"],
    href: "https://github.com/AgusMS7/sabroso",
    external: true,
  },
  {
    index: "05",
    title: "RST · Hospital Militar",
    status: "live",
    statusLabel: "En producción",
    description:
      "Pasantía frontend: landing y turnero operativo. Último mes con dos personas a cargo.",
    context: "Pasantía",
    year: "2025–26",
    stack: ["Next.js", "NextAuth", "Redux"],
    href: "https://hospital-militar.fullsalud.com.ar/",
    external: true,
  },
];

export const timeline: TimelineItem[] = [
  {
    year: "2026",
    title: "RST · Frontend",
    description:
      "Landing y turnero para el Hospital Militar. Último mes a cargo de la landing con dos personas.",
    meta: "Next.js · NextAuth · Redux",
  },
  {
    year: "2026",
    title: "Groasis · Producto propio",
    description:
      "Gestión para negocios de estética. 19 modelos, RLS en 13 tablas y 23 archivos de test.",
    meta: "Next.js · Prisma · PostgreSQL",
  },
  {
    year: "2025",
    title: "TUP · UTN Mendoza",
    description:
      "Egreso de la Tecnicatura Universitaria en Programación. Antes, primer año de Ingeniería en Sistemas.",
    meta: "Formación",
  },
  {
    year: "2025",
    title: "Sabroso · Proyecto final",
    description:
      "Gestión de restaurantes en equipo de 3. Modelo de negocio, sucursales, promociones y ajustes de base.",
    meta: "NestJS · React · PostgreSQL",
  },
  {
    year: "2022",
    title: "Bonafide · Atención al público",
    description:
      "Mozo, barista y caja. Cuenta diaria con Maxirest. Seis meses de trato directo con clientes.",
    meta: "Trabajo · Operaciones",
  },
];

export const principles: Principle[] = [
  {
    index: "01",
    title: "Producto primero",
    description:
      "Entiendo el negocio, los roles y el flujo antes de elegir la tecnología. La pantalla es la última consecuencia.",
  },
  {
    index: "02",
    title: "Datos con criterio",
    description:
      "Modelo relaciones, permisos y reglas. Un backend ordenado no es un detalle: es lo que hace que el producto aguante.",
  },
  {
    index: "03",
    title: "De punta a punta",
    description:
      "UI, API, base de datos y deploy. Puedo moverme en toda la capa y hablar el idioma de cada parte.",
  },
];

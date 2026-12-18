import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "./i18n/routing";

const intlMiddleware = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // URLs heredadas sin locale: el español era el único idioma, así que
  // /proyectos/<slug> va siempre a su par /es (308 permanente).
  if (pathname.startsWith("/proyectos/")) {
    request.nextUrl.pathname = `/es${pathname}`;
    return NextResponse.redirect(request.nextUrl, 308);
  }

  // Segmento en español bajo prefijo inglés: normalizar a /en/projects.
  if (pathname.startsWith("/en/proyectos/")) {
    request.nextUrl.pathname = pathname.replace("/en/proyectos/", "/en/projects/");
    return NextResponse.redirect(request.nextUrl, 308);
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: [
    // Omitir archivos internos y con extensión (assets, PDFs del CV, etc.)
    "/((?!_next|_vercel|.*\\..*).*)",
  ],
};

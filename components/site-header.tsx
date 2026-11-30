import { site } from "@/content/site";

export function SiteHeader() {
  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <a className="brand" href="#contenido" aria-label="Agustín Sandoval, ir al inicio">
          <span className="monogram" aria-hidden="true">
            AS
          </span>
          <span className="brand-name">{site.name}</span>
        </a>

        <nav className="nav-links" aria-label="Navegación principal">
          <a href="#sistemas">Sistemas</a>
          <a href="#trayectoria">Trayectoria</a>
          <a href="#sobre-mi">Sobre mí</a>
          <a href="#contacto">Contacto</a>
          <a className="nav-cta" href={`mailto:${site.email}`}>
            Hablemos
          </a>
        </nav>
      </div>
    </header>
  );
}

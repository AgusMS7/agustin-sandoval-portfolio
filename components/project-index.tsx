import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { Icon } from "@/components/icon";
import { projects } from "@/content/site";

export function ProjectIndex() {
  const items = projects.slice(0, 4);

  return (
    <nav className="hero-panel" aria-label="Índice de proyectos">
      <div className="hp-head">
        <span className="mono-label muted">Índice / 04</span>
        <span className="mono-label accent">
          Ver
          <span className="inline-icon">
            <Icon icon={ArrowDown} size={12} />
          </span>
        </span>
      </div>
      <p className="hp-title">
        Proyectos
        <br />
        seleccionados.
      </p>
      <div className="hp-list">
        {items.map((project) => (
          <a
            key={project.index}
            className="hp-row"
            href={`#proyecto-${project.index}`}
          >
            <span className="hp-num">{project.index}</span>
            <span className="hp-name">{project.title}</span>
            <span className={`status ${project.status}`}>
              <i aria-hidden="true" />
              {project.statusLabel}
            </span>
            <span className="hp-arrow inline-icon" aria-hidden="true">
              <Icon icon={ArrowDown} size={16} />
            </span>
          </a>
        ))}
      </div>
      <div className="hp-foot mono-label">
        <span>
          Producto{" "}
          <span className="inline-icon">
            <Icon icon={ArrowRight} size={12} />
          </span>{" "}
          Cliente{" "}
          <span className="inline-icon">
            <Icon icon={ArrowRight} size={12} />
          </span>{" "}
          Demo{" "}
          <span className="inline-icon">
            <Icon icon={ArrowRight} size={12} />
          </span>{" "}
          Equipo
        </span>
        <span className="accent inline-icon">
          <Icon icon={ArrowUpRight} size={14} />
        </span>
      </div>
    </nav>
  );
}

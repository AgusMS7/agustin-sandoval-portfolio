import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Icon } from "@/components/icon";
import type { Project } from "@/content/site";
import { StatusBadge } from "@/components/status-badge";

type ProjectRowProps = {
  project: Project;
};

export function ProjectRow({ project }: ProjectRowProps) {
  return (
    <a
      className="project"
      href={project.href}
      {...(project.external
        ? { target: "_blank", rel: "noreferrer noopener" }
        : {})}
      aria-label={`${project.title} — ${project.statusLabel}`}
    >
      <span className="p-index">{project.index}</span>
      <div className="p-main">
        <div className="p-top">
          <h3>{project.title}</h3>
          <StatusBadge status={project.status} label={project.statusLabel} />
        </div>
        <p>{project.description}</p>
      </div>
      <div className="p-meta">
        <span>{project.context}</span>
        <span>{project.year}</span>
      </div>
      <div className="p-stack">
        {project.stack.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
      <span className="p-arrow" aria-hidden="true">
        <Icon
          icon={project.external ? ArrowUpRight : ArrowRight}
          size={18}
        />
      </span>
    </a>
  );
}

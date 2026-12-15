"use client";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { Icon } from "@/components/icon";
import { useActiveSection } from "@/components/use-active-section";
import { sections } from "@/content/navigation";

export function SectionIndex() {
  const active = useActiveSection();
  const [hovered, setHovered] = useState<string | null>(null);

  const selected = hovered ?? active ?? sections[0].id;
  const current =
    sections.find((section) => section.id === selected) ?? sections[0];

  return (
    <nav className="section-index" aria-label="Índice de secciones">
      <div className="section-index-head">
        <span className="mono-label muted">Índice</span>
        <span className="mono-label accent">04 secciones</span>
      </div>
      <p className="section-index-title">
        Elegí dónde
        <br />
        mirar.
      </p>
      <div className="section-index-list">
        {sections.map((section) => (
          <a
            key={section.id}
            className={`section-index-row${
              current.id === section.id ? " is-selected" : ""
            }`}
            href={section.href}
            aria-current={active === section.id ? "location" : undefined}
            onMouseEnter={() => setHovered(section.id)}
            onMouseLeave={() => setHovered(null)}
            onFocus={() => setHovered(section.id)}
            onBlur={() => setHovered(null)}
          >
            <span className="section-index-num">{section.index}</span>
            <span className="section-index-name">{section.label}</span>
            <span className="section-index-arrow inline-icon" aria-hidden="true">
              <Icon icon={ArrowDown} size={16} />
            </span>
          </a>
        ))}
      </div>
      <div
        className="section-index-preview"
        id="section-index-preview"
        aria-live="polite"
      >
        <span className="mono-label muted">
          {current.index} / {current.label}
        </span>
        <p>{current.detail}</p>
      </div>
      <div className="section-index-foot mono-label">
        <span>Recorrido / 01—04</span>
        <span className="accent inline-icon">
          <Icon icon={ArrowUpRight} size={14} />
        </span>
      </div>
    </nav>
  );
}

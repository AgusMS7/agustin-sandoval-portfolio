import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Icon } from "@/components/icon";

const layers = [
  { index: "01", name: "PRODUCTO", description: "qué resuelve" },
  { index: "02", name: "UI", description: "cómo se usa" },
  { index: "03", name: "API", description: "qué expone" },
  { index: "04", name: "DATOS", description: "qué recuerda" },
  { index: "05", name: "INFRA", description: "dónde vive" },
];

export function Blueprint() {
  return (
    <div className="blueprint">
      <div className="bp-head">
        <span className="mono-label muted">Sistema / 01</span>
        <span className="status live">
          <i aria-hidden="true" />
          Operativo
        </span>
      </div>
      <div className="bp-title">
        Cómo se conecta
        <br />
        una solución
      </div>
      <div className="layers">
        {layers.map((layer) => (
          <div className="layer" key={layer.index}>
            <span className="l-num">{layer.index}</span>
            <span className="l-name">{layer.name}</span>
            <span className="l-desc">{layer.description}</span>
          </div>
        ))}
      </div>
      <div className="bp-foot mono-label">
        <span>
          UI{" "}
          <span className="inline-icon">
            <Icon icon={ArrowRight} size={12} />
          </span>{" "}
          API{" "}
          <span className="inline-icon">
            <Icon icon={ArrowRight} size={12} />
          </span>{" "}
          DATOS{" "}
          <span className="inline-icon">
            <Icon icon={ArrowRight} size={12} />
          </span>{" "}
          INFRA
        </span>
        <span className="accent inline-icon" aria-hidden="true">
          <Icon icon={ArrowUpRight} size={14} />
        </span>
      </div>
    </div>
  );
}

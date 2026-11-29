import type { ProjectStatus } from "@/content/site";

type StatusBadgeProps = {
  status: ProjectStatus;
  label: string;
};

export function StatusBadge({ status, label }: StatusBadgeProps) {
  return (
    <span className={`status ${status}`}>
      <i aria-hidden="true" />
      {label}
    </span>
  );
}

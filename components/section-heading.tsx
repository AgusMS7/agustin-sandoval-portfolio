import type { ReactNode } from "react";

type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description: string;
};

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="section-head">
      <div>
        <div className="mono-label accent section-kicker">
          {index} / {eyebrow}
        </div>
        <h2>{title}</h2>
      </div>
      <p>{description}</p>
    </div>
  );
}

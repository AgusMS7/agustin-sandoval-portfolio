import { Fragment, type ReactNode } from "react";
import type { AboutBlock, AboutLink } from "@/content/site";
import {
  AboutAccordion,
  AboutAccordionItem,
} from "@/components/about-accordion";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { toolIcon } from "@/components/tool-icons";

/* Config compartida de los reveals. `line: 25` activa el contenido al cruzar
   la línea imaginaria al 25% desde abajo del viewport: por encima queda
   formado, por debajo sigue en formación. */
const textReveal = {
  effect: "rise",
  baseOpacity: 0,
  stagger: 0.04,
  duration: 0.8,
  rotation: 4,
  highlight: true,
  line: 25,
} as const;

const unitReveal = {
  split: false,
  effect: "wipe",
  baseOpacity: 0,
  duration: 0.8,
  line: 25,
} as const;

type LinkedTextProps = {
  text: string;
  links?: AboutLink[];
};

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function LinkedText({ text, links = [] }: LinkedTextProps) {
  if (!links.length) return <>{text}</>;

  const matches = [...links]
    .sort((a, b) => b.match.length - a.match.length)
    .map((link) => escapeRegExp(link.match));
  const regex = new RegExp(`(${matches.join("|")})`, "g");

  return (
    <>
      {text.split(regex).map((part, index) => {
        const link = links.find((item) => item.match === part);
        if (!link) return <Fragment key={index}>{part}</Fragment>;

        if (link.target.type === "external") {
          return (
            <a
              className="about-link"
              href={link.target.href}
              key={index}
              rel="noreferrer noopener"
              target="_blank"
            >
              {part}
            </a>
          );
        }

        if (link.target.type === "project") {
          return (
            <a
              className="about-link"
              data-target-project={link.target.index}
              href={`#proyecto-${link.target.index}`}
              key={index}
            >
              {part}
            </a>
          );
        }

        return (
          <a
            className="about-link"
            data-target-hito={link.target.id}
            // Sin pin (mobile/reduced), el href cae justo en el nodo del
            // hito; con pin, el handler global lo lleva a su apertura.
            href={`#hito-${link.target.id}`}
            key={index}
          >
            {part}
          </a>
        );
      })}
    </>
  );
}

type AboutContentProps = {
  blocks: AboutBlock[];
  startIndex?: number;
};

export function AboutContent({
  blocks,
  startIndex = 0,
}: AboutContentProps): ReactNode {
  return (
    <>
      {blocks.map((block, index) => {
        const position = startIndex + index + 1;

        return (
          <article
            className="about-block"
            data-about-block
            id={`about-${block.id}`}
            key={block.id}
          >
            <header className="about-block__head">
              <div className="about-block__row">
                <h3 className="about-block__title">
                  <ScrollReveal {...textReveal}>{block.title}</ScrollReveal>
                </h3>
                <span className="about-block__index" aria-hidden="true">
                  <ScrollReveal {...textReveal}>
                    {String(position).padStart(2, "0")}
                  </ScrollReveal>
                </span>
              </div>
              <ScrollReveal {...unitReveal}>
                <span className="about-block__rule" aria-hidden="true" />
              </ScrollReveal>
            </header>

            {block.intro.map((paragraph, paragraphIndex) => (
              <p className="about-block__intro" key={paragraphIndex}>
                <ScrollReveal {...textReveal}>
                  <LinkedText text={paragraph} links={block.links} />
                </ScrollReveal>
              </p>
            ))}

            {block.closing && (
              <p className="about-block__closing">
                <ScrollReveal {...textReveal}>
                  <LinkedText text={block.closing} links={block.closingLinks} />
                </ScrollReveal>
              </p>
            )}

            {block.questions && (
              <AboutAccordion>
                {block.questions.map((item) => (
                  <ScrollReveal {...unitReveal} key={item.question}>
                    <AboutAccordionItem question={item.question}>
                      <LinkedText text={item.answer} links={item.links} />
                    </AboutAccordionItem>
                  </ScrollReveal>
                ))}
              </AboutAccordion>
            )}

            {block.tools && (
              <div className="about-tools">
                {block.tools.map((group) => (
                  <ScrollReveal {...unitReveal} key={group.title}>
                    <div className="about-tool-group">
                      <p className="about-tool-group__title mono-label">
                        {group.title}
                      </p>
                      <div className="about-tool-row">
                        {group.items.map((item) => (
                          <span className="about-tool-item" key={item}>
                            {toolIcon(item)}
                            <span className="about-tool-item__label">
                              {item}
                            </span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            )}
          </article>
        );
      })}
    </>
  );
}

export default AboutContent;

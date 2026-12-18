import { getTranslations } from "next-intl/server";
import type { AboutBlock } from "@/content/site";
import AboutContent from "@/components/about-content";
import { AboutIndex } from "@/components/about-index";
import styles from "./about-story.module.css";

type AboutStoryProps = {
  blocks: AboutBlock[];
};

/**
 * Bloques de "Sobre mí" en flujo normal. La vista previa (H2 + foto) vive
 * como última escena del stage del hero — ver `aboutIntro` en la home.
 */
export async function AboutStory({ blocks }: AboutStoryProps) {
  const t = await getTranslations("about");
  return (
    <div className={styles.storyWrap}>
      <section className={styles.story} id="sobre-mi" aria-label={t("aria")}>
        <div className="wrap">
          <div className={styles.layout}>
            <AboutIndex
              items={blocks.map((block) => ({
                id: block.id,
                title: block.title,
              }))}
            />

            <div className={styles.content}>
              <div className={styles.blocksList}>
                {blocks.map((block, index) => (
                  <AboutContent
                    key={block.id}
                    blocks={[block]}
                    startIndex={index}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className={styles.storySpacer} aria-hidden="true" />
    </div>
  );
}

export default AboutStory;

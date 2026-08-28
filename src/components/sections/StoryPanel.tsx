import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { STORY } from "@/constants/about";
import { SITE } from "@/constants/site";
import styles from "./StoryPanel.module.css";

/** The About page's opening narrative, set beside a photo of the market. */
export function StoryPanel() {
  return (
    <section className={`section ${styles.section}`}>
      <div className={`container ${styles.inner}`}>
        <Reveal className={styles.figure}>
          <div className={styles.frame}>
            <Image
              src={STORY.image.src}
              alt={STORY.image.alt}
              fill
              sizes="(max-width: 900px) 92vw, 44vw"
              className={styles.image}
            />
          </div>
          <p className={styles.caption}>{STORY.caption}</p>

          <div className={styles.stamp}>
            <span className={styles.stampYear}>{SITE.foundedYear}</span>
            <span className={styles.stampLabel}>Est.</span>
          </div>
        </Reveal>

        <Reveal className={styles.copy} index={1}>
          <p className={styles.eyebrow}>
            <span className={styles.leaf} aria-hidden="true" />
            {STORY.eyebrow}
          </p>
          <h2 className={styles.heading}>{STORY.heading}</h2>

          {STORY.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className={styles.body}>
              {paragraph}
            </p>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

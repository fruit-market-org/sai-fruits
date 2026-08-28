import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MILESTONES } from "@/constants/about";
import styles from "./Timeline.module.css";

/** The dated milestones, on a vine that runs down the page. */
export function Timeline() {
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <SectionHeading
          eyebrow="How we got here"
          heading="Twelve years, five turns."
          body="Each of these changed what we could promise a buyer, which is the only kind of growth worth marking."
          align="split"
        />

        <ol className={styles.list}>
          {MILESTONES.map((milestone, index) => (
            <Reveal as="li" key={milestone.year} index={index} className={styles.item}>
              <div className={styles.marker} aria-hidden="true">
                <span className={styles.dot} />
              </div>
              <p className={styles.year}>{milestone.year}</p>
              <div className={styles.content}>
                <h3 className={styles.title}>{milestone.title}</h3>
                <p className={styles.body}>{milestone.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

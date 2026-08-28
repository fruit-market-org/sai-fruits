import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Value } from "@/types";
import styles from "./ValueGrid.module.css";

interface ValueGridProps {
  eyebrow: string;
  heading: string;
  body?: string;
  values: readonly Value[];
}

/** Numbered reason-to-buy cards, used on the home and About pages. */
export function ValueGrid({ eyebrow, heading, body, values }: ValueGridProps) {
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <SectionHeading eyebrow={eyebrow} heading={heading} body={body} align="split" />

        <ul className={styles.grid}>
          {values.map((value, index) => (
            <Reveal as="li" key={value.title} index={index} className={styles.item}>
              <span className={styles.number} aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className={styles.title}>{value.title}</h3>
              <p className={styles.body}>{value.body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

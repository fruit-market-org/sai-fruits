import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { STEPS } from "@/constants/home";
import styles from "./OrderSteps.module.css";

/** How an order actually happens, as a three-stage stepper. */
export function OrderSteps() {
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <SectionHeading
          eyebrow="How ordering works"
          heading="Three messages, and it is on the truck."
          body="No account to open and no minimum to clear. Most buyers start with one line and grow from there."
          align="split"
        />

        <ol className={styles.grid}>
          {STEPS.map((step, index) => (
            <Reveal as="li" key={step.title} index={index} className={styles.item}>
              <span className={styles.marker} aria-hidden="true">
                {index + 1}
              </span>
              <h3 className={styles.title}>{step.title}</h3>
              <p className={styles.body}>{step.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

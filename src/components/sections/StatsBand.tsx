import { Reveal } from "@/components/ui/Reveal";
import { STATS } from "@/constants/home";
import styles from "./StatsBand.module.css";

/** The four headline figures, in the display serif. */
export function StatsBand() {
  return (
    <section className={`section ${styles.section}`} aria-label="Sai Fruits in numbers">
      <div className="container">
        <ul className={styles.grid}>
          {STATS.map((stat, index) => (
            <Reveal as="li" key={stat.label} index={index} className={styles.item}>
              <p className={styles.value}>
                {stat.value}
                {stat.unit ? <span className={styles.unit}>{stat.unit}</span> : null}
              </p>
              <p className={styles.label}>{stat.label}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

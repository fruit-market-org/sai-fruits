import Image from "next/image";
import { ArrowIcon, ExternalButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { VISITING } from "@/constants/contact";
import { IMAGES } from "@/constants/images";
import { SITE } from "@/constants/site";
import styles from "./VisitPanel.module.css";

/** Directions to the shop, with a photograph of the market it sits in. */
export function VisitPanel() {
  return (
    <section className={`section ${styles.section}`}>
      <div className={`container ${styles.inner}`}>
        <Reveal className={styles.copy}>
          <p className={styles.eyebrow}>
            <span className={styles.leaf} aria-hidden="true" />
            {VISITING.eyebrow}
          </p>
          <h2 className={styles.heading}>{VISITING.heading}</h2>
          <p className={styles.body}>{VISITING.body}</p>

          <address className={styles.address}>
            {SITE.address.lines.map((line) => (
              <span key={line} className={styles.addressLine}>
                {line}
              </span>
            ))}
          </address>

          <p className={styles.hours}>{SITE.marketHours}</p>

          <div className={styles.action}>
            <ExternalButtonLink href={SITE.mapsUrl} variant="outline" size="lg">
              {VISITING.cta}
              <ArrowIcon />
            </ExternalButtonLink>
          </div>
        </Reveal>

        <Reveal className={styles.figure} index={1}>
          <Image
            src={IMAGES.manekChowk.src}
            alt={IMAGES.manekChowk.alt}
            fill
            sizes="(max-width: 900px) 92vw, 46vw"
            className={styles.image}
          />
        </Reveal>
      </div>
    </section>
  );
}

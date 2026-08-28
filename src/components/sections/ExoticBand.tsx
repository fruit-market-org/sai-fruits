import Image from "next/image";
import {
  ArrowIcon,
  ButtonLink,
  ExternalButtonLink,
  WhatsAppIcon,
} from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { EXOTIC_FRUITS } from "@/constants/fruits";
import { EXOTIC_BAND } from "@/constants/home";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import styles from "./ExoticBand.module.css";

const EXOTIC_ENQUIRY = buildWhatsAppLink(
  "Hello Sai Fruits, I would like to ask about your exotic lines — ",
);

/** The deep-green band selling the imported and speciality counter. */
export function ExoticBand() {
  return (
    <section className={`section ${styles.section}`}>
      <div className={`container ${styles.inner}`}>
        <Reveal className={styles.copy}>
          <p className={styles.eyebrow}>
            <span className={styles.leaf} aria-hidden="true" />
            {EXOTIC_BAND.eyebrow}
          </p>
          <h2 className={styles.heading}>{EXOTIC_BAND.heading}</h2>
          <p className={styles.body}>{EXOTIC_BAND.body}</p>

          <ul className={styles.points}>
            {EXOTIC_BAND.points.map((point) => (
              <li key={point} className={styles.point}>
                {point}
              </li>
            ))}
          </ul>

          <div className={styles.actions}>
            <ExternalButtonLink href={EXOTIC_ENQUIRY} variant="whatsapp" size="lg">
              <WhatsAppIcon />
              {EXOTIC_BAND.cta}
            </ExternalButtonLink>
            <ButtonLink href="/fruits" variant="onDeep" size="lg">
              See the range
              <ArrowIcon />
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal className={styles.cluster}>
          <ul className={styles.orbs}>
            {EXOTIC_FRUITS.map((fruit, index) => (
              <li key={fruit.slug} className={styles.orb} data-orb={index + 1}>
                <Image
                  src={fruit.image.src}
                  alt={fruit.image.alt}
                  fill
                  sizes="(max-width: 900px) 28vw, 180px"
                />
                <span className={styles.orbLabel}>{fruit.name}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

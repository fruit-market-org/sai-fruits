import { ExternalButtonLink, WhatsAppIcon } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { CARD_LEGEND, REQUEST_BAND } from "@/constants/fruits-page";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import styles from "./RequestBand.module.css";

const REQUEST_LINK = buildWhatsAppLink(
  "Hello Sai Fruits, I am looking for a line I did not see on your site — ",
);

/** Closes the catalogue: how to read the cards, and how to ask for the rest. */
export function RequestBand() {
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <Reveal className={styles.panel}>
          <div>
            <p className={styles.eyebrow}>{REQUEST_BAND.eyebrow}</p>
            <h2 className={styles.heading}>{REQUEST_BAND.heading}</h2>
            <p className={styles.body}>{REQUEST_BAND.body}</p>

            <div className={styles.action}>
              <ExternalButtonLink href={REQUEST_LINK} variant="whatsapp" size="lg">
                <WhatsAppIcon />
                {REQUEST_BAND.cta}
              </ExternalButtonLink>
            </div>
          </div>

          <div className={styles.legend}>
            <h3 className={styles.legendTitle}>Reading the cards</h3>
            <ul className={styles.legendList}>
              {CARD_LEGEND.map((note) => (
                <li key={note} className={styles.legendItem}>
                  {note}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

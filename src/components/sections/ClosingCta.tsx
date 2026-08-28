import { ExternalButtonLink, WhatsAppIcon } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { CLOSING_CTA } from "@/constants/home";
import { SITE } from "@/constants/site";
import { WHATSAPP_LINK } from "@/lib/whatsapp";
import styles from "./ClosingCta.module.css";

/** The call to action that closes every page. */
export function ClosingCta() {
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <Reveal className={styles.panel}>
          <div className={styles.copy}>
            <p className={styles.eyebrow}>
              <span className={styles.leaf} aria-hidden="true" />
              {CLOSING_CTA.eyebrow}
            </p>
            <h2 className={styles.heading}>{CLOSING_CTA.heading}</h2>
            <p className={styles.body}>{CLOSING_CTA.body}</p>

            <div className={styles.actions}>
              <ExternalButtonLink href={WHATSAPP_LINK} variant="whatsapp" size="lg">
                <WhatsAppIcon />
                {CLOSING_CTA.primaryCta}
              </ExternalButtonLink>
              <ExternalButtonLink href={SITE.mapsUrl} variant="outline" size="lg">
                {CLOSING_CTA.secondaryCta}
              </ExternalButtonLink>
            </div>
          </div>

          <dl className={styles.card}>
            <div className={styles.row}>
              <dt className={styles.label}>WhatsApp</dt>
              <dd className={styles.value}>{SITE.whatsappDisplay}</dd>
            </div>
            <div className={styles.row}>
              <dt className={styles.label}>Shop</dt>
              <dd className={styles.value}>
                {SITE.address.lines.map((line) => (
                  <span key={line} className={styles.line}>
                    {line}
                  </span>
                ))}
              </dd>
            </div>
            <div className={styles.row}>
              <dt className={styles.label}>Hours</dt>
              <dd className={styles.value}>{SITE.marketHours}</dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

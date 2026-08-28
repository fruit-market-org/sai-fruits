import { ArrowIcon, ButtonLink, ExternalButtonLink, WhatsAppIcon } from "@/components/ui/Button";
import { WHATSAPP_LINK } from "@/lib/whatsapp";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <section className={styles.section}>
      <div className={`container-narrow ${styles.inner}`}>
        <p className={styles.code}>404</p>
        <h1 className={styles.heading}>That one is off the shelf.</h1>
        <p className={styles.body}>
          The page you were after is not here. Head back to the front of the shop, or
          message us and we will point you at what you need.
        </p>

        <div className={styles.actions}>
          <ButtonLink href="/" variant="primary" size="lg">
            Back to the home page
            <ArrowIcon />
          </ButtonLink>
          <ExternalButtonLink href={WHATSAPP_LINK} variant="outline" size="lg">
            <WhatsAppIcon />
            Message us
          </ExternalButtonLink>
        </div>
      </div>
    </section>
  );
}

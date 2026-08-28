import { ExternalButtonLink, WhatsAppIcon } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { CONTACT_DETAILS, WHATSAPP_PANEL } from "@/constants/contact";
import { SITE } from "@/constants/site";
import { WHATSAPP_LINK } from "@/lib/whatsapp";
import styles from "./ContactPanel.module.css";

/**
 * The contact page's working half: one WhatsApp call to action, and the shop's
 * details beside it. There is deliberately no form — enquiries move faster in
 * a chat the buyer already has open.
 */
export function ContactPanel() {
  return (
    <section className={`section ${styles.section}`}>
      <div className={`container ${styles.inner}`}>
        <Reveal className={styles.primary}>
          <p className={styles.eyebrow}>
            <span className={styles.leaf} aria-hidden="true" />
            {WHATSAPP_PANEL.eyebrow}
          </p>
          <h2 className={styles.heading}>{WHATSAPP_PANEL.heading}</h2>
          <p className={styles.body}>{WHATSAPP_PANEL.body}</p>

          <p className={styles.number}>{SITE.whatsappDisplay}</p>

          <ExternalButtonLink
            href={WHATSAPP_LINK}
            variant="whatsapp"
            size="lg"
            className={styles.cta}
          >
            <WhatsAppIcon />
            {WHATSAPP_PANEL.cta}
          </ExternalButtonLink>
          <p className={styles.note}>{WHATSAPP_PANEL.note}</p>

          <div className={styles.prompts}>
            <p className={styles.promptsTitle}>What buyers usually send</p>
            <ul className={styles.promptList}>
              {WHATSAPP_PANEL.prompts.map((prompt) => (
                <li key={prompt} className={styles.prompt}>
                  {prompt}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal index={1}>
          <dl className={styles.details}>
            {CONTACT_DETAILS.map((detail) => (
              <div key={detail.label} className={styles.row}>
                <dt className={styles.label}>{detail.label}</dt>
                <dd className={styles.value}>
                  {detail.href ? (
                    <a
                      href={detail.href}
                      className={styles.link}
                      {...(detail.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                    >
                      {detail.lines.map((line) => (
                        <span key={line} className={styles.line}>
                          {line}
                        </span>
                      ))}
                    </a>
                  ) : (
                    detail.lines.map((line) => (
                      <span key={line} className={styles.line}>
                        {line}
                      </span>
                    ))
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

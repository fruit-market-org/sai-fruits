import { ExternalButtonLink, WhatsAppIcon } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PEOPLE } from "@/constants/about";
import { WHATSAPP_LINK } from "@/lib/whatsapp";
import styles from "./People.module.css";

/** The two people behind the shop. */
export function People() {
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <SectionHeading
          eyebrow={PEOPLE.eyebrow}
          heading={PEOPLE.heading}
          body="No sales desk between you and the people who buy the fruit. You get one of these two."
          align="split"
          actions={
            <ExternalButtonLink href={WHATSAPP_LINK} variant="whatsapp" size="md">
              <WhatsAppIcon />
              Start a conversation
            </ExternalButtonLink>
          }
        />

        <ul className={styles.grid}>
          {PEOPLE.members.map((member, index) => (
            <Reveal as="li" key={member.name} index={index} className={styles.card}>
              <span className={styles.initial} aria-hidden="true">
                {member.initial}
              </span>
              <div>
                <h3 className={styles.name}>{member.name}</h3>
                <p className={styles.role}>{member.role}</p>
                <p className={styles.body}>{member.body}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

import Link from "next/link";
import { Brand } from "@/components/layout/Brand";
import { NAV_ITEMS } from "@/constants/navigation";
import { SITE } from "@/constants/site";
import { WHATSAPP_LINK } from "@/lib/whatsapp";
import styles from "./Footer.module.css";

/** Site footer: brand, navigation, contact points and the small print. */
export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.about}>
          <Brand tone="deep" size="lg" />
          <p className={styles.blurb}>
            Fresh fruit merchants at the Manek Chowk fruit market, {SITE.city}, since{" "}
            {SITE.foundedYear}. Graded by hand, moved the day it lands.
          </p>
          <ul className={styles.creed}>
            {SITE.creed.map((word) => (
              <li key={word} className={styles.creedItem}>
                {word}
              </li>
            ))}
          </ul>
        </div>

        <nav className={styles.column} aria-label="Footer">
          <h2 className={styles.columnTitle}>Pages</h2>
          <ul className={styles.list}>
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={styles.link}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.column}>
          <h2 className={styles.columnTitle}>Reach us</h2>
          <ul className={styles.list}>
            <li>
              <a
                href={WHATSAPP_LINK}
                className={styles.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp {SITE.whatsappDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className={styles.link}>
                {SITE.email}
              </a>
            </li>
            <li className={styles.plain}>{SITE.marketHours}</li>
          </ul>
        </div>

        <div className={styles.column}>
          <h2 className={styles.columnTitle}>Find us</h2>
          <address className={styles.address}>
            <a
              href={SITE.mapsUrl}
              className={styles.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              {SITE.address.lines.map((line) => (
                <span key={line} className={styles.addressLine}>
                  {line}
                </span>
              ))}
            </a>
          </address>
          <p className={styles.plain}>
            {SITE.owner} · Owner
            <br />
            {SITE.partner} · Enquiries
          </p>
        </div>
      </div>

      <div className={`container ${styles.base}`}>
        <p>
          © {SITE.copyrightYear} {SITE.name}. All rights reserved.
        </p>
        <p className={styles.credit}>{SITE.photoCredit}</p>
      </div>
    </footer>
  );
}

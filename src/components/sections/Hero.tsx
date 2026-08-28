import Image from "next/image";
import {
  ArrowIcon,
  ButtonLink,
  ExternalButtonLink,
  WhatsAppIcon,
} from "@/components/ui/Button";
import { HERO } from "@/constants/home";
import { SITE } from "@/constants/site";
import { WHATSAPP_LINK } from "@/lib/whatsapp";
import styles from "./Hero.module.css";

/** Characters of the rotating seal, laid out around a circle. */
const SEAL_CHARS = [...HERO.sealText];
const SEAL_STEP = 360 / SEAL_CHARS.length;

/** Home-page opener: the positioning line, the calls to action and the arch. */
export function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.bloom} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>
            <span className={styles.pulse} aria-hidden="true" />
            {HERO.eyebrow}
          </p>

          <h1 className={styles.heading}>{HERO.heading}</h1>
          <p className={styles.body}>{HERO.body}</p>

          <div className={styles.actions}>
            <ExternalButtonLink href={WHATSAPP_LINK} variant="whatsapp" size="lg">
              <WhatsAppIcon />
              {HERO.primaryCta}
            </ExternalButtonLink>
            <ButtonLink href="/fruits" variant="outline" size="lg">
              {HERO.secondaryCta}
              <ArrowIcon />
            </ButtonLink>
          </div>

          <dl className={styles.facts}>
            <div className={styles.fact}>
              <dt className={styles.factLabel}>Trading since</dt>
              <dd className={styles.factValue}>{SITE.foundedYear}</dd>
            </div>
            <div className={styles.fact}>
              <dt className={styles.factLabel}>Shop</dt>
              <dd className={styles.factValue}>15–16, Manek Chowk</dd>
            </div>
            <div className={styles.fact}>
              <dt className={styles.factLabel}>Open</dt>
              <dd className={styles.factValue}>7 days a week</dd>
            </div>
          </dl>
        </div>

        <div className={styles.stage}>
          <div className={styles.arch}>
            <Image
              src={HERO.portrait.src}
              alt={HERO.portrait.alt}
              width={HERO.portrait.width}
              height={HERO.portrait.height}
              sizes="(max-width: 980px) 90vw, 46vw"
              className={styles.archImage}
              priority
            />
          </div>

          <ul className={styles.orbs} aria-hidden="true">
            {HERO.orbs.map((orb, index) => (
              <li key={orb.src} className={styles.orb} data-orb={index + 1}>
                <Image
                  src={orb.src}
                  alt=""
                  fill
                  sizes="(max-width: 980px) 22vw, 140px"
                />
              </li>
            ))}
          </ul>

          <div className={styles.seal} aria-hidden="true">
            <div className={styles.sealRing}>
              {SEAL_CHARS.map((char, index) => (
                <span
                  key={`${char}-${index}`}
                  className={styles.sealChar}
                  style={{ rotate: `${index * SEAL_STEP}deg` }}
                >
                  {char}
                </span>
              ))}
            </div>
            <span className={styles.sealCore} />
          </div>
        </div>
      </div>
    </section>
  );
}

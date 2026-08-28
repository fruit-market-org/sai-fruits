import Image from "next/image";
import type { ImageAsset } from "@/types";
import styles from "./PageHero.module.css";

interface PageHeroProps {
  eyebrow: string;
  heading: string;
  body: string;
  /** Optional strip of photographs that sits under the copy. */
  strip?: readonly ImageAsset[];
}

/** The opener shared by every page other than the home page. */
export function PageHero({ eyebrow, heading, body, strip }: PageHeroProps) {
  return (
    <header className={styles.hero}>
      <div className={styles.glow} aria-hidden="true" />

      <div className="container">
        <div className={styles.copy}>
          <p className={styles.eyebrow}>
            <span className={styles.leaf} aria-hidden="true" />
            {eyebrow}
          </p>
          <h1 className={styles.heading}>{heading}</h1>
          <p className={styles.body}>{body}</p>
        </div>

        {strip?.length ? (
          <ul className={styles.strip}>
            {strip.map((image, index) => (
              <li key={image.src} className={styles.stripItem}>
                <Image
                  src={image.src}
                  alt=""
                  fill
                  sizes="(max-width: 700px) 42vw, 22vw"
                  priority={index === 0}
                />
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </header>
  );
}

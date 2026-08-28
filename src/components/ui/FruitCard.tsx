import Image from "next/image";
import { cn } from "@/lib/cn";
import type { Fruit } from "@/types";
import styles from "./FruitCard.module.css";

interface FruitCardProps {
  fruit: Fruit;
  /** `compact` drops the variety chips — used in the home-page preview. */
  variant?: "full" | "compact";
  /** Square crops read better for the exotic lines. */
  shape?: "arch" | "round";
  priority?: boolean;
  sizes?: string;
}

/** One fruit in the catalogue: photograph, season, note and varieties. */
export function FruitCard({
  fruit,
  variant = "full",
  shape = "arch",
  priority = false,
  sizes = "(max-width: 640px) 88vw, (max-width: 1024px) 44vw, 30vw",
}: FruitCardProps) {
  return (
    <article className={cn(styles.card, styles[shape])}>
      <div className={styles.frame}>
        <Image
          src={fruit.image.src}
          alt={fruit.image.alt}
          fill
          sizes={sizes}
          className={styles.image}
          priority={priority}
        />
        <p className={styles.season}>{fruit.season}</p>
      </div>

      <div className={styles.body}>
        <h3 className={styles.name}>
          {fruit.name}
          {fruit.localName ? (
            <span className={styles.localName}>{fruit.localName}</span>
          ) : null}
        </h3>

        <p className={styles.note}>{fruit.note}</p>

        {variant === "full" ? (
          <ul className={styles.varieties}>
            {fruit.varieties.map((variety) => (
              <li key={variety} className={styles.variety}>
                {variety}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
}

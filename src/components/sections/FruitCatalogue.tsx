import { FruitCard } from "@/components/ui/FruitCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";
import type { Fruit } from "@/types";
import styles from "./FruitCatalogue.module.css";

interface FruitCatalogueProps {
  eyebrow: string;
  heading: string;
  body: string;
  fruits: readonly Fruit[];
  /** Exotic lines read better as squares than as arches. */
  shape?: "arch" | "round";
  /** Alternating band colour keeps the two catalogues apart. */
  tone?: "paper" | "alt";
}

/** A titled grid of fruit cards — used twice on the catalogue page. */
export function FruitCatalogue({
  eyebrow,
  heading,
  body,
  fruits,
  shape = "arch",
  tone = "paper",
}: FruitCatalogueProps) {
  return (
    <section className={cn("section", styles.section, tone === "alt" && styles.alt)}>
      <div className="container">
        <SectionHeading eyebrow={eyebrow} heading={heading} body={body} align="split" />

        <ul className={styles.grid}>
          {fruits.map((fruit, index) => (
            <Reveal as="li" key={fruit.slug} index={index}>
              <FruitCard
                fruit={fruit}
                shape={shape}
                priority={index < 3}
                sizes="(max-width: 640px) 88vw, (max-width: 1024px) 44vw, 30vw"
              />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
